import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Brain,
  Clock,
  Eye,
  Grid,
  Hash,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  ActivityResultScreen,
  ActivityShell,
  AnswerFeedbackBanner,
} from '../../components/ActivityShell';
import { ACTIVITY_MAP } from '../../data/activities';
import {
  LOGIC_QUESTIONS,
  MEMORY_OBJECTS,
  NUMBER_PATTERN_QUESTIONS,
  OBSERVATION_CHALLENGES,
  type MemoryObject,
  type ObservationChallenge,
} from '../../data/brainTestData';
import { shuffleArray } from '../../utils/shuffle';
import { ObservationVisual } from './ObservationVisual';

type BrainMode = 'mix' | 'memory' | 'numbers' | 'logic' | 'observation';

interface BrainTestActivityProps {
  onHome: () => void;
  onRestartTracked: () => void;
}

type BrainStep =
  | {
      kind: 'memory';
      id: string;
      shownObjects: MemoryObject[];
      targetObject: MemoryObject;
      options: MemoryObject[];
      correctIndex: number;
      askMissing: boolean;
      explanation: string;
    }
  | {
      kind: 'numbers';
      id: string;
      sequence: string;
      options: [string, string, string, string];
      correctIndex: number;
      explanation: string;
    }
  | {
      kind: 'logic';
      id: string;
      prompt: string;
      options: [string, string, string, string];
      correctIndex: number;
      explanation: string;
    }
  | {
      kind: 'observation';
      id: string;
      challenge: ObservationChallenge;
    };

function buildMemoryRound(roundIdx: number): BrainStep {
  const pool = shuffleArray(MEMORY_OBJECTS);
  const shown = pool.slice(0, 5);
  const notShown = pool.slice(5);
  const askMissing = roundIdx % 2 === 0;

  if (askMissing) {
    // Question: "Which ONE of these objects was NOT on the tray?"
    const intruder = notShown[0];
    const decoys = shuffleArray(shown).slice(0, 3);
    const options = shuffleArray([intruder, ...decoys]);
    return {
      kind: 'memory',
      id: `mem-${roundIdx}`,
      shownObjects: shown,
      targetObject: intruder,
      options,
      correctIndex: options.findIndex((o) => o.id === intruder.id),
      askMissing: true,
      explanation: `${intruder.label} was not on the study tray—the other three items were!`,
    };
  }

  // Question: "Which ONE of these objects WAS on the tray?"
  const remembered = shown[0];
  const decoys = shuffleArray(notShown).slice(0, 3);
  const options = shuffleArray([remembered, ...decoys]);
  return {
    kind: 'memory',
    id: `mem-${roundIdx}`,
    shownObjects: shown,
    targetObject: remembered,
    options,
    correctIndex: options.findIndex((o) => o.id === remembered.id),
    askMissing: false,
    explanation: `${remembered.label} was on the tray—the other three were new decoys!`,
  };
}

const MODE_CARDS: Array<{
  id: BrainMode;
  title: string;
  subtitle: string;
  countLabel: string;
}> = [
  {
    id: 'mix',
    title: 'Full Studio Mix',
    subtitle: '2 Memory · 2 Numbers · 2 Logic · 2 Observation',
    countLabel: '8 Rounds',
  },
  {
    id: 'memory',
    title: 'Memory Tray',
    subtitle: 'Study objects before the countdown ends',
    countLabel: '4 Rounds',
  },
  {
    id: 'numbers',
    title: 'Number Patterns',
    subtitle: 'Spot the mathematical rule in sequences',
    countLabel: '6 Questions',
  },
  {
    id: 'logic',
    title: 'Logical Reasoning',
    subtitle: 'Everyday riddles and crisp deduction',
    countLabel: '6 Questions',
  },
  {
    id: 'observation',
    title: 'Visual Observation',
    subtitle: 'Count shapes, compare angles & details',
    countLabel: '6 Challenges',
  },
];

const MEMORY_STUDY_SECONDS = 6;

export function BrainTestActivity({
  onHome,
  onRestartTracked,
}: BrainTestActivityProps) {
  const meta = ACTIVITY_MAP['brain-test'];

  const [mode, setMode] = useState<BrainMode>('mix');
  const [phase, setPhase] = useState<'intro' | 'playing' | 'result'>('intro');
  const [runSeed, setRunSeed] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [memorySecondsLeft, setMemorySecondsLeft] = useState(MEMORY_STUDY_SECONDS);
  const [memoryReadyToAnswer, setMemoryReadyToAnswer] = useState(false);

  const steps: BrainStep[] = useMemo(() => {
    if (mode === 'memory') {
      return [0, 1, 2, 3].map((idx) => buildMemoryRound(idx));
    }
    if (mode === 'numbers') {
      return shuffleArray(NUMBER_PATTERN_QUESTIONS)
        .slice(0, 6)
        .map((q) => ({ kind: 'numbers', ...q }));
    }
    if (mode === 'logic') {
      return shuffleArray(LOGIC_QUESTIONS)
        .slice(0, 6)
        .map((q) => ({ kind: 'logic', ...q }));
    }
    if (mode === 'observation') {
      return shuffleArray(OBSERVATION_CHALLENGES)
        .slice(0, 6)
        .map((c) => ({ kind: 'observation', id: c.id, challenge: c }));
    }
    // Mix mode: 2 of each
    const mem = [0, 1].map((idx) => buildMemoryRound(idx));
    const nums = shuffleArray(NUMBER_PATTERN_QUESTIONS)
      .slice(0, 2)
      .map((q) => ({ kind: 'numbers' as const, ...q }));
    const log = shuffleArray(LOGIC_QUESTIONS)
      .slice(0, 2)
      .map((q) => ({ kind: 'logic' as const, ...q }));
    const obs = shuffleArray(OBSERVATION_CHALLENGES)
      .slice(0, 2)
      .map((c) => ({ kind: 'observation' as const, id: c.id, challenge: c }));
    return [...mem, ...nums, ...log, ...obs];
  }, [mode, runSeed]);

  const currentStep = steps[stepIndex];
  const isAnswered = selectedOption !== null;

  // Cleanly manage countdown timer for memory study phase; always cleans up on exit/restart/end!
  useEffect(() => {
    if (phase !== 'playing' || !currentStep || currentStep.kind !== 'memory' || memoryReadyToAnswer) {
      return;
    }

    if (memorySecondsLeft <= 0) {
      setMemoryReadyToAnswer(true);
      return;
    }

    const timerId = window.setTimeout(() => {
      setMemorySecondsLeft((s) => s - 1);
    }, 1000);

    return () => window.clearTimeout(timerId);
  }, [phase, currentStep, memoryReadyToAnswer, memorySecondsLeft]);

  const startActivity = (chosenMode: BrainMode) => {
    setMode(chosenMode);
    setRunSeed((s) => s + 1);
    setStepIndex(0);
    setSelectedOption(null);
    setScore(0);
    setMemorySecondsLeft(MEMORY_STUDY_SECONDS);
    setMemoryReadyToAnswer(false);
    setPhase('playing');
  };

  const handleRestart = () => {
    onRestartTracked();
    setRunSeed((s) => s + 1);
    setStepIndex(0);
    setSelectedOption(null);
    setScore(0);
    setMemorySecondsLeft(MEMORY_STUDY_SECONDS);
    setMemoryReadyToAnswer(false);
    setPhase('intro');
  };

  const getCorrectIndex = (step: BrainStep): number => {
    if (step.kind === 'observation') return step.challenge.correctIndex;
    return step.correctIndex;
  };

  const handleSelectOption = (idx: number) => {
    if (isAnswered || !currentStep) return;
    setSelectedOption(idx);
    if (idx === getCorrectIndex(currentStep)) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (stepIndex + 1 >= steps.length) {
      setPhase('result');
    } else {
      setStepIndex((prev) => prev + 1);
      setSelectedOption(null);
      setMemorySecondsLeft(MEMORY_STUDY_SECONDS);
      setMemoryReadyToAnswer(false);
    }
  };

  const getKindBadge = (step: BrainStep) => {
    switch (step.kind) {
      case 'memory':
        return { label: 'Memory Challenge', icon: Sparkles };
      case 'numbers':
        return { label: 'Number Pattern', icon: Hash };
      case 'logic':
        return { label: 'Logical Reasoning', icon: Brain };
      case 'observation':
        return { label: 'Visual Observation', icon: Eye };
    }
  };

  return (
    <ActivityShell
      meta={meta}
      progressCurrent={
        phase === 'playing'
          ? stepIndex + (isAnswered ? 1 : 0)
          : phase === 'result'
            ? steps.length
            : 0
      }
      progressTotal={phase === 'intro' ? 0 : steps.length}
      progressLabel={
        phase === 'playing'
          ? `Challenge ${stepIndex + 1} of ${steps.length}`
          : phase === 'result'
            ? 'Completed'
            : undefined
      }
      scoreLabel={phase !== 'intro' ? `Score: ${score}` : undefined}
      onHome={onHome}
      onRestart={handleRestart}
    >
      {phase === 'intro' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-lavender/35 bg-lavender-soft/70 p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <Brain className="mt-0.5 h-5 w-5 shrink-0 text-lavender-deep" aria-hidden="true" />
              <div>
                <h2 className="font-display text-base font-bold text-navy sm:text-lg">
                  Train four everyday thinking skills
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-navy-soft">
                  Try our balanced mix of memory, number sequences, logic puzzles, and visual
                  observation—or focus on your favourite category. Designed for parents and
                  students to enjoy together.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {MODE_CARDS.map((card, i) => (
              <button
                key={card.id}
                type="button"
                onClick={() => startActivity(card.id)}
                className={`flex min-h-[72px] items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-colors ${
                  i === 0
                    ? 'border-lavender bg-lavender-soft/80 hover:bg-lavender-soft sm:col-span-2'
                    : 'border-border-warm bg-ivory hover:border-lavender hover:bg-lavender-soft/45'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-sm font-bold text-navy sm:text-base">
                      {card.title}
                    </span>
                    <span className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] font-bold text-lavender-deep">
                      {card.countLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-ink">{card.subtitle}</p>
                </div>
                <Play className="h-4 w-4 shrink-0 text-lavender-deep" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      )}

      {phase === 'playing' && currentStep && (
        <div className="space-y-5">
          {/* Category Badge */}
          {(() => {
            const badge = getKindBadge(currentStep);
            const Icon = badge.icon;
            return (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender-soft px-3 py-1 text-xs font-bold text-lavender-deep">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{badge.label}</span>
                </span>
                {currentStep.kind === 'memory' && !memoryReadyToAnswer && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-peach-soft px-3 py-1 text-xs font-bold text-peach-deep">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Memorize: {memorySecondsLeft}s</span>
                  </span>
                )}
              </div>
            );
          })()}

          {/* MEMORY ROUND */}
          {currentStep.kind === 'memory' && !memoryReadyToAnswer && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-border-warm bg-ivory p-4 text-center sm:p-6">
                <p className="font-display text-base font-bold text-navy sm:text-lg">
                  Remember these 5 objects before the tray hides!
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {currentStep.shownObjects.map((obj) => (
                    <div
                      key={obj.id}
                      className="flex flex-col items-center justify-center rounded-2xl border border-border-warm bg-paper p-3.5 shadow-2xs"
                    >
                      <span className="text-3xl sm:text-4xl" aria-hidden="true">
                        {obj.emoji}
                      </span>
                      <span className="mt-2 text-xs font-bold text-navy sm:text-sm">
                        {obj.label}
                      </span>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setMemoryReadyToAnswer(true)}
                  className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-lavender px-5 py-2 text-sm font-bold text-paper shadow-2xs"
                >
                  <Grid className="h-4 w-4" aria-hidden="true" />
                  <span>I’m Ready Now</span>
                </button>
              </div>
            </div>
          )}

          {currentStep.kind === 'memory' && memoryReadyToAnswer && (
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-navy sm:text-xl">
                {currentStep.askMissing
                  ? 'Which object was NOT on the tray?'
                  : 'Which object WAS on the tray?'}
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {currentStep.options.map((obj, idx) => {
                  const isChosen = selectedOption === idx;
                  const isRight = idx === currentStep.correctIndex;
                  let style =
                    'border-border-warm bg-ivory text-navy hover:border-lavender hover:bg-lavender-soft/45';
                  if (isAnswered) {
                    if (isRight) style = 'border-sage bg-sage-soft text-navy ring-2 ring-sage/40';
                    else if (isChosen)
                      style = 'border-peach bg-peach-soft text-navy ring-2 ring-peach/40';
                    else style = 'border-border-warm bg-ivory/60 text-muted-ink opacity-70';
                  }

                  return (
                    <button
                      key={obj.id}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`flex min-h-[84px] flex-col items-center justify-center gap-1.5 rounded-2xl border p-4 transition-all ${style}`}
                    >
                      <span className="text-3xl" aria-hidden="true">
                        {obj.emoji}
                      </span>
                      <span className="font-display text-sm font-bold">{obj.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* NUMBER PATTERN ROUND */}
          {currentStep.kind === 'numbers' && (
            <div className="space-y-5">
              <h2 className="font-display text-lg font-bold text-navy sm:text-xl">
                Which number replaces the question mark?
              </h2>
              <div className="rounded-2xl border border-lavender/30 bg-lavender-soft/50 p-5 text-center sm:p-7">
                <p className="font-mono text-xl font-bold tracking-wide text-navy sm:text-3xl">
                  {currentStep.sequence}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {currentStep.options.map((opt, idx) => (
                  <OptionButton
                    key={opt}
                    label={opt}
                    index={idx}
                    selectedOption={selectedOption}
                    correctIndex={currentStep.correctIndex}
                    onSelect={() => handleSelectOption(idx)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* LOGIC ROUND */}
          {currentStep.kind === 'logic' && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-border-warm bg-ivory p-4 sm:p-6">
                <p className="font-display text-base font-bold leading-relaxed text-navy sm:text-lg">
                  {currentStep.prompt}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {currentStep.options.map((opt, idx) => (
                  <OptionButton
                    key={opt}
                    label={opt}
                    index={idx}
                    selectedOption={selectedOption}
                    correctIndex={currentStep.correctIndex}
                    onSelect={() => handleSelectOption(idx)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* OBSERVATION ROUND */}
          {currentStep.kind === 'observation' && (
            <div className="space-y-5">
              <h2 className="font-display text-base font-bold leading-relaxed text-navy sm:text-lg">
                {currentStep.challenge.prompt}
              </h2>
              <div className="flex justify-center rounded-2xl border border-border-warm bg-ivory/70 p-4 sm:p-5">
                <ObservationVisual challenge={currentStep.challenge} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {currentStep.challenge.options.map((opt, idx) => (
                  <OptionButton
                    key={opt}
                    label={opt}
                    index={idx}
                    selectedOption={selectedOption}
                    correctIndex={currentStep.challenge.correctIndex}
                    onSelect={() => handleSelectOption(idx)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* FEEDBACK & NEXT */}
          {isAnswered && (
            <div className="space-y-4">
              <AnswerFeedbackBanner
                isCorrect={selectedOption === getCorrectIndex(currentStep)}
                explanation={
                  currentStep.kind === 'observation'
                    ? currentStep.challenge.explanation
                    : currentStep.explanation
                }
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-lavender px-6 py-3 text-sm font-bold text-paper shadow-xs transition-transform active:scale-[0.99] sm:w-auto"
                >
                  <span>
                    {stepIndex + 1 >= steps.length ? 'View Final Score' : 'Next Challenge'}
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
          score={score}
          total={steps.length}
          headline={
            score >= Math.ceil(steps.length * 0.75)
              ? 'Remarkable Mind!'
              : 'Great Focus & Curiosity!'
          }
          summary={`You solved ${score} out of ${steps.length} Brain Test challenges.`}
          takeaway="Pattern recognition, working memory, and careful observation are the same building blocks behind mathematics, design, and computer science."
          onRestart={() => startActivity(mode)}
          onHome={onHome}
        />
      )}
    </ActivityShell>
  );
}

function OptionButton({
  label,
  index,
  selectedOption,
  correctIndex,
  onSelect,
}: {
  label: string;
  index: number;
  selectedOption: number | null;
  correctIndex: number;
  onSelect: () => void;
}) {
  const isAnswered = selectedOption !== null;
  const isChosen = selectedOption === index;
  const isRight = index === correctIndex;

  let style =
    'border-border-warm bg-ivory text-navy hover:border-lavender hover:bg-lavender-soft/45';
  if (isAnswered) {
    if (isRight) {
      style = 'border-sage bg-sage-soft text-navy ring-2 ring-sage/40';
    } else if (isChosen) {
      style = 'border-peach bg-peach-soft text-navy ring-2 ring-peach/40';
    } else {
      style = 'border-border-warm bg-ivory/60 text-muted-ink opacity-75';
    }
  }

  return (
    <button
      type="button"
      disabled={isAnswered}
      onClick={onSelect}
      className={`flex min-h-[52px] items-center justify-between gap-2.5 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-all sm:text-base ${style}`}
    >
      <span className="flex items-center gap-2.5">
        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-border-strong bg-paper text-xs font-bold text-navy">
          {String.fromCharCode(65 + index)}
        </span>
        <span>{label}</span>
      </span>
      {isAnswered && isRight && (
        <span className="shrink-0 text-xs font-bold text-sage-deep">Correct</span>
      )}
      {isAnswered && isChosen && !isRight && (
        <span className="shrink-0 text-xs font-bold text-peach-deep">Picked</span>
      )}
    </button>
  );
}
