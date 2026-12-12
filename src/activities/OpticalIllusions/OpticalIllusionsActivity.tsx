import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Eye,
  HelpCircle,
  Lightbulb,
  Play,
  Sliders,
} from 'lucide-react';
import {
  ActivityResultScreen,
  ActivityShell,
} from '../../components/ActivityShell';
import { ACTIVITY_MAP } from '../../data/activities';
import {
  OPTICAL_ILLUSIONS,
  type IllusionCategory,
} from '../../data/opticalIllusionsData';
import { IllusionCanvas } from './IllusionCanvas';

interface OpticalIllusionsActivityProps {
  onHome: () => void;
  onRestartTracked: () => void;
}

const CATEGORIES: Array<'All' | IllusionCategory> = [
  'All',
  'Ambiguous Images',
  'Geometric Illusions',
  'Impossible Shapes',
  'Motion Illusions',
  'Figure-Ground Illusions',
  'Perspective Illusions',
];

export function OpticalIllusionsActivity({
  onHome,
  onRestartTracked,
}: OpticalIllusionsActivityProps) {
  const meta = ACTIVITY_MAP['optical-illusions'];

  const [selectedCategory, setSelectedCategory] = useState<'All' | IllusionCategory>('All');
  const [phase, setPhase] = useState<'intro' | 'exploring' | 'result'>('intro');
  const [index, setIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showHelper, setShowHelper] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [exploredCount, setExploredCount] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const items = useMemo(() => {
    if (selectedCategory === 'All') return OPTICAL_ILLUSIONS;
    return OPTICAL_ILLUSIONS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const current = items[index];

  const startExploring = (category: 'All' | IllusionCategory = 'All') => {
    setSelectedCategory(category);
    setIndex(0);
    setShowHint(false);
    setShowHelper(false);
    setShowExplanation(false);
    setExploredCount(0);
    setPhase('exploring');
  };

  const handleRestart = () => {
    onRestartTracked();
    setIndex(0);
    setShowHint(false);
    setShowHelper(false);
    setShowExplanation(false);
    setExploredCount(0);
    setPhase('intro');
  };

  const handleReveal = () => {
    if (!showExplanation) {
      setShowExplanation(true);
      setExploredCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= items.length) {
      setPhase('result');
    } else {
      setIndex((prev) => prev + 1);
      setShowHint(false);
      setShowHelper(false);
      setShowExplanation(false);
    }
  };

  return (
    <ActivityShell
      meta={meta}
      progressCurrent={
        phase === 'exploring'
          ? index + (showExplanation ? 1 : 0)
          : phase === 'result'
            ? items.length
            : 0
      }
      progressTotal={phase === 'intro' ? 0 : items.length}
      progressLabel={
        phase === 'exploring'
          ? `Illusion ${index + 1} of ${items.length}`
          : phase === 'result'
            ? 'Completed'
            : undefined
      }
      scoreLabel={
        phase !== 'intro' ? `Explored: ${exploredCount}/${items.length}` : undefined
      }
      onHome={onHome}
      onRestart={handleRestart}
    >
      {phase === 'intro' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-powder/35 bg-powder-soft/70 p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <Eye className="mt-0.5 h-5 w-5 shrink-0 text-powder-deep" aria-hidden="true" />
              <div>
                <h2 className="font-display text-base font-bold text-navy sm:text-lg">
                  How your eyes and brain team up
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-navy-soft">
                  Our eyes receive flat light, and our brains rapidly guess 3D depth, size, and
                  edges. Explore calm, classic optical illusions—try observing first, test the
                  interactive visual guides, then reveal the science behind each one.
                </p>
                {prefersReducedMotion && (
                  <p className="mt-2 text-xs font-semibold text-powder-deep">
                    Reduced-motion preference detected: gentler contrast styling is enabled automatically.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div>
            <p className="mb-3 font-display text-sm font-bold text-navy">
              Start the full tour or pick a theme:
            </p>
            <div className="flex flex-wrap gap-2.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => startExploring(cat)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-semibold transition-colors ${
                    cat === 'All'
                      ? 'border-powder bg-powder text-paper shadow-2xs hover:opacity-95'
                      : 'border-border-warm bg-ivory text-navy hover:border-powder hover:bg-powder-soft/60'
                  }`}
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{cat === 'All' ? `Explore All ${OPTICAL_ILLUSIONS.length} Illusions` : cat}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {phase === 'exploring' && current && (
        <div className="space-y-5">
          {/* Category + Title */}
          <div>
            <span className="inline-flex rounded-full bg-powder-soft px-3 py-1 text-xs font-bold text-powder-deep">
              {current.category}
            </span>
            <h2 className="mt-2 font-display text-xl font-bold text-navy sm:text-2xl">
              {current.title}
            </h2>
            <p className="mt-1 text-sm font-semibold text-navy-soft sm:text-base">
              {current.promptQuestion}
            </p>
          </div>

          {/* Main Visual Stage */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-border-warm bg-ivory/70 p-4 sm:p-6">
            <IllusionCanvas
              illusionId={current.id}
              showHelper={showHelper}
              prefersReducedMotion={prefersReducedMotion}
            />
            <p className="mt-3 max-w-lg text-center text-xs leading-relaxed text-slate-ink sm:text-sm">
              {current.observationInstruction}
            </p>
          </div>

          {/* Interactive Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              aria-expanded={showHint}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border-warm bg-ivory px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-ivory-warm"
            >
              <HelpCircle className="h-4 w-4 text-powder-deep" aria-hidden="true" />
              <span>{showHint ? 'Hide Hint' : 'Optional Hint'}</span>
            </button>

            {current.interactiveToggleLabel && (
              <button
                type="button"
                onClick={() => setShowHelper((prev) => !prev)}
                aria-pressed={showHelper}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                  showHelper
                    ? 'border-powder bg-powder-soft text-powder-deep'
                    : 'border-border-warm bg-ivory text-navy hover:bg-ivory-warm'
                }`}
              >
                <Sliders className="h-4 w-4" aria-hidden="true" />
                <span>{current.interactiveToggleLabel}</span>
              </button>
            )}

            {!showExplanation && (
              <button
                type="button"
                onClick={handleReveal}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-powder px-5 py-2 text-sm font-bold text-paper shadow-2xs transition-transform active:scale-[0.99] sm:ml-auto"
              >
                <Lightbulb className="h-4 w-4" aria-hidden="true" />
                <span>Reveal Explanation</span>
              </button>
            )}
          </div>

          {/* Optional Hint Box */}
          {showHint && (
            <div className="rounded-2xl border border-powder/35 bg-powder-soft/50 p-4 text-sm text-navy-soft">
              <span className="font-display font-bold text-navy">Hint: </span>
              {current.hint}
            </div>
          )}

          {/* Explanation Reveal */}
          {showExplanation && (
            <div className="space-y-4">
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-sage/35 bg-sage-soft/60 p-4 sm:p-5"
              >
                <div className="flex items-start gap-3">
                  <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-sage-deep" aria-hidden="true" />
                  <div>
                    <p className="font-display text-sm font-bold text-navy sm:text-base">
                      Why this happens
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-navy-soft">
                      {current.explanation}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-powder px-6 py-3 text-sm font-bold text-paper shadow-xs transition-transform active:scale-[0.99] sm:w-auto"
                >
                  <span>
                    {index + 1 >= items.length ? 'Finish Perception Lab' : 'Next Illusion'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {phase === 'result' && (
        <ActivityResultScreen
          meta={meta}
          score={exploredCount}
          total={items.length}
          headline="Perception Explorer!"
          summary={`You explored ${exploredCount} of ${items.length} optical illusions and saw how context shapes vision.`}
          takeaway="Seeing is an active guess by your brain—the same skill computer vision engineers teach AI systems when interpreting depth, edges, and perspective."
          onRestart={() => startExploring(selectedCategory)}
          onHome={onHome}
        />
      )}
    </ActivityShell>
  );
}
