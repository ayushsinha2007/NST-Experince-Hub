import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Palette,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import {
  ActivityResultScreen,
  ActivityShell,
} from '../../components/ActivityShell';
import { ACTIVITY_MAP } from '../../data/activities';
import {
  AI_CREATOR_ITEMS,
  CREATOR_CATEGORIES,
  type AICreatorPrompt,
  type CreatorCategory,
} from '../../data/aiCreatorData';
import {
  generateStudioArtwork,
  type ImageGenerationResult,
} from '../../services/imageGenerationService';

interface AICreatorActivityProps {
  onHome: () => void;
  onRestartTracked: () => void;
}

export function AICreatorActivity({
  onHome,
  onRestartTracked,
}: AICreatorActivityProps) {
  const meta = ACTIVITY_MAP['ai-creator'];

  const [phase, setPhase] = useState<'studio' | 'result'>('studio');
  const [activeCategory, setActiveCategory] = useState<CreatorCategory>('Future World');
  const [selectedPromptId, setSelectedPromptId] = useState<string>(AI_CREATOR_ITEMS[0].id);
  const [exploredIds, setExploredIds] = useState<string[]>([AI_CREATOR_ITEMS[0].id]);
  const [artworkResult, setArtworkResult] = useState<ImageGenerationResult | null>(null);
  const [imageError, setImageError] = useState(false);

  const categoryPrompts = useMemo(
    () => AI_CREATOR_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const selectedPrompt: AICreatorPrompt = useMemo(
    () =>
      AI_CREATOR_ITEMS.find((item) => item.id === selectedPromptId) ??
      categoryPrompts[0] ??
      AI_CREATOR_ITEMS[0],
    [selectedPromptId, categoryPrompts]
  );

  useEffect(() => {
    let cancelled = false;
    setImageError(false);

    generateStudioArtwork(selectedPrompt).then((res) => {
      if (!cancelled) {
        setArtworkResult(res);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [selectedPrompt]);

  const selectPrompt = (item: AICreatorPrompt) => {
    setActiveCategory(item.category);
    setSelectedPromptId(item.id);
    setExploredIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
  };

  const handleCategoryChange = (category: CreatorCategory) => {
    setActiveCategory(category);
    const firstInCategory = AI_CREATOR_ITEMS.find((item) => item.category === category);
    if (firstInCategory) {
      selectPrompt(firstInCategory);
    }
  };

  const handleSurpriseMe = () => {
    const others = AI_CREATOR_ITEMS.filter((item) => item.id !== selectedPrompt.id);
    const pick = others[Math.floor(Math.random() * others.length)] ?? AI_CREATOR_ITEMS[0];
    selectPrompt(pick);
  };

  const handleBrowseStep = (delta: -1 | 1) => {
    const currentIdx = AI_CREATOR_ITEMS.findIndex((item) => item.id === selectedPrompt.id);
    const nextIdx =
      (currentIdx + delta + AI_CREATOR_ITEMS.length) % AI_CREATOR_ITEMS.length;
    selectPrompt(AI_CREATOR_ITEMS[nextIdx]);
  };

  const handleRestart = () => {
    onRestartTracked();
    setPhase('studio');
    setActiveCategory('Future World');
    setSelectedPromptId(AI_CREATOR_ITEMS[0].id);
    setExploredIds([AI_CREATOR_ITEMS[0].id]);
    setImageError(false);
  };

  return (
    <ActivityShell
      meta={meta}
      progressCurrent={phase === 'result' ? AI_CREATOR_ITEMS.length : exploredIds.length}
      progressTotal={AI_CREATOR_ITEMS.length}
      progressLabel={
        phase === 'studio'
          ? `Explored ${exploredIds.length} of ${AI_CREATOR_ITEMS.length} concepts`
          : 'Studio Complete'
      }
      scoreLabel={`Themes: ${CREATOR_CATEGORIES.length}`}
      onHome={onHome}
      onRestart={handleRestart}
    >
      {phase === 'studio' ? (
        <div className="space-y-6">
          {/* Instructions Banner */}
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-peach/35 bg-peach-soft/65 p-4 sm:flex-row sm:items-center sm:p-5">
            <div className="flex items-start gap-3">
              <Palette className="mt-0.5 h-5 w-5 shrink-0 text-peach-deep" aria-hidden="true" />
              <div>
                <h2 className="font-display text-sm font-bold text-navy sm:text-base">
                  Choose a theme & prompt to reveal studio artwork
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-navy-soft sm:text-sm">
                  See how descriptive words—subject, lighting, mood, and material—guide
                  creative AI generation. Works 100% offline with curated studio pieces.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSurpriseMe}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-peach px-4 py-2 text-sm font-bold text-paper shadow-2xs transition-transform active:scale-[0.98]"
            >
              <Shuffle className="h-4 w-4" aria-hidden="true" />
              <span>Surprise Me</span>
            </button>
          </div>

          {/* 6 Category Tabs */}
          <div>
            <p className="mb-2 text-xs font-bold tracking-wide text-muted-ink uppercase">
              1. Pick a Category
            </p>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Artwork categories">
              {CREATOR_CATEGORIES.map((category) => {
                const isSelected = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleCategoryChange(category)}
                    className={`min-h-[44px] rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                      isSelected
                        ? 'border-navy bg-navy text-ivory shadow-2xs'
                        : 'border-border-warm bg-ivory text-navy hover:bg-ivory-warm'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prompt Cards in Active Category */}
          <div>
            <p className="mb-2 text-xs font-bold tracking-wide text-muted-ink uppercase">
              2. Select a Creative Prompt
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {categoryPrompts.map((item) => {
                const isSelected = item.id === selectedPrompt.id;
                const isSeen = exploredIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectPrompt(item)}
                    className={`flex min-h-[64px] flex-col justify-between rounded-2xl border p-3.5 text-left transition-all ${
                      isSelected
                        ? 'border-peach bg-peach-soft ring-2 ring-peach/35'
                        : 'border-border-warm bg-ivory hover:border-peach/60 hover:bg-peach-soft/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-navy">
                        {item.title}
                      </span>
                      {isSeen && (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-sage-deep"
                          aria-label="Viewed"
                        />
                      )}
                    </div>
                    <span className="mt-1 text-[11px] font-medium text-muted-ink">
                      {item.styleTag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Visual Preview Stage */}
          <div className="overflow-hidden rounded-3xl border border-border-warm bg-ivory">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-warm lg:col-span-7">
                <img
                  src={
                    imageError
                      ? selectedPrompt.fallbackSvgPath
                      : artworkResult?.imageUrl ?? selectedPrompt.imagePath
                  }
                  alt={selectedPrompt.title}
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-peach-soft px-3 py-1 text-xs font-bold text-peach-deep">
                      {selectedPrompt.category}
                    </span>
                    <span className="rounded-full border border-border-warm bg-paper px-3 py-1 text-xs font-semibold text-navy-soft">
                      {selectedPrompt.styleTag}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-navy">
                      {selectedPrompt.title}
                    </h3>
                    <p className="mt-2 rounded-2xl border border-border-warm bg-paper p-3.5 text-sm leading-relaxed text-navy-soft">
                      <span className="font-display text-xs font-bold tracking-wide text-muted-ink uppercase">
                        Prompt:{' '}
                      </span>
                      “{selectedPrompt.promptText}”
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-ink">
                    {selectedPrompt.description}
                  </p>
                </div>

                {/* Browse Controls */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border-warm pt-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleBrowseStep(-1)}
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-border-warm bg-paper px-3.5 py-2 text-xs font-bold text-navy hover:bg-ivory-warm"
                      aria-label="Previous creation"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBrowseStep(1)}
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-border-warm bg-paper px-3.5 py-2 text-xs font-bold text-navy hover:bg-ivory-warm"
                      aria-label="Next creation"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPhase('result')}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-navy px-4 py-2 text-xs font-bold text-ivory hover:opacity-90"
                  >
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    <span>Finish Tour</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-ink">
            <Sparkles className="h-3.5 w-3.5 text-peach" aria-hidden="true" />
            <span>
              {artworkResult?.providerNote ?? 'Offline pre-generated studio collection active'}
            </span>
          </div>
        </div>
      ) : (
        <ActivityResultScreen
          meta={meta}
          score={exploredIds.length}
          total={AI_CREATOR_ITEMS.length}
          headline="Creative Studio Explorer!"
          summary={`You explored ${exploredIds.length} of ${AI_CREATOR_ITEMS.length} visual prompts across six imaginative themes.`}
          takeaway="AI image tools work best as creative sketchpads—clear descriptions of mood, lighting, and craft materials turn broad ideas into thoughtful visual concepts."
          onRestart={handleRestart}
          onHome={onHome}
        />
      )}
    </ActivityShell>
  );
}
