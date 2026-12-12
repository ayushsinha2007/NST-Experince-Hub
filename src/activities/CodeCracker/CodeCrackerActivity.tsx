import { useMemo, useState } from 'react';
import { ArrowRight, Code2, Play } from 'lucide-react';
import {
  ActivityResultScreen,
  ActivityShell,
  AnswerFeedbackBanner,
} from '../../components/ActivityShell';
import { ACTIVITY_MAP } from '../../data/activities';
import {
  CODE_CRACKER_QUESTIONS,
  type CodeDifficulty,
  type CodeQuestion,
} from '../../data/codeCrackerData';
import { shuffleArray } from '../../utils/shuffle';
import { PythonCodeBlock } from './PythonCodeBlock';

type Mode = 'all' | CodeDifficulty;

interface CodeCrackerActivityProps {
  onHome: () => void;
  onRestartTracked: () => void;
}

const MODE_OPTIONS: Array<{ id: Mode; label: string; subtitle: string }> = [
  { id: 'all', label: 'Balanced Mix (10 Questions)', subtitle: 'Easy, medium & hard snippets' },
  { id: 'easy', label: 'Easy Level (8 Questions)', subtitle: 'Variables, arithmetic & basics' },
  { id: 'medium', label: 'Medium Level (8 Questions)', subtitle: 'Slicing, loops & lists' },
  { id: 'hard', label: 'Hard Level (8 Questions)', subtitle: 'Edge cases & references' },
];

const DIFFICULTY_BADGE: Record<CodeDifficulty, string> = {
  easy: 'bg-sage-soft text-sage-deep',
  medium: 'bg-powder-soft text-powder-deep',
  hard: 'bg-peach-soft text-peach-deep',
};

export function CodeCrackerActivity({
  onHome,
  onRestartTracked,
}: CodeCrackerActivityProps) {
  const meta = ACTIVITY_MAP['code-cracker'];

  const [mode, setMode] = useState<Mode>('all');
  const [phase, setPhase] = useState<'intro' | 'playing' | 'result'>('intro');
  const [runSeed, setRunSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const questions: CodeQuestion[] = useMemo(() => {
    if (mode === 'all') {
      const easy = shuffleArray(CODE_CRACKER_QUESTIONS.filter((q) => q.difficulty === 'easy')).slice(0, 4);
      const med = shuffleArray(CODE_CRACKER_QUESTIONS.filter((q) => q.difficulty === 'medium')).slice(0, 3);
      const hard = shuffleArray(CODE_CRACKER_QUESTIONS.filter((q) => q.difficulty === 'hard')).slice(0, 3);
      return [...easy, ...med, ...hard];
    }
    return shuffleArray(CODE_CRACKER_QUESTIONS.filter((q) => q.difficulty === mode));
  }, [mode, runSeed]);

  const currentQuestion = questions[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect =
    isAnswered && currentQuestion ? selectedOption === currentQuestion.correctIndex : false;

  const startActivity = (chosenMode?: Mode) => {
    if (chosenMode) setMode(chosenMode);
    setRunSeed((s) => s + 1);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setPhase('playing');
  };

  const handleRestart = () => {
    onRestartTracked();
    setRunSeed((s) => s + 1);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setPhase('intro');
  };

  const handleSelectOption = (idx: number) => {
    if (isAnswered || !currentQuestion) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setPhase('result');
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  return (
    <ActivityShell
      meta={meta}
      progressCurrent={
        phase === 'playing'
          ? currentIndex + (isAnswered ? 1 : 0)
          : phase === 'result'
            ? questions.length
            : 0
      }
      progressTotal={phase === 'intro' ? 0 : questions.length}
      progressLabel={
        phase === 'playing'
          ? `Snippet ${currentIndex + 1} of ${questions.length}`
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
          <div className="rounded-2xl border border-sage/30 bg-sage-soft/60 p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <Code2 className="mt-0.5 h-5 w-5 shrink-0 text-sage-deep" aria-hidden="true" />
              <div>
                <h2 className="font-display text-base font-bold text-navy sm:text-lg">
                  How Code Cracker works
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-navy-soft">
                  Read each short Python program line by line, trace what the variables hold,
                  and predict what <code className="rounded bg-paper px-1.5 py-0.5 font-mono text-xs">print()</code>{' '}
                  will output. No coding background is required—every answer comes with a friendly breakdown.
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-3 font-display text-sm font-bold text-navy">
              Choose your challenge level:
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {MODE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => startActivity(opt.id)}
                  className="flex min-h-[64px] items-center justify-between gap-3 rounded-2xl border border-border-warm bg-ivory p-4 text-left transition-colors hover:border-sage hover:bg-sage-soft/50"
                >
                  <div>
                    <p className="font-display text-sm font-bold text-navy sm:text-base">
                      {opt.label}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-ink">{opt.subtitle}</p>
                  </div>
                  <Play className="h-4 w-4 shrink-0 text-sage-deep" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {phase === 'playing' && currentQuestion && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${DIFFICULTY_BADGE[currentQuestion.difficulty]}`}
              >
                {currentQuestion.difficulty}
              </span>
              <span className="rounded-full border border-border-warm bg-ivory px-3 py-1 text-xs font-semibold text-navy-soft">
                Topic: {currentQuestion.topic}
              </span>
            </div>
            <span className="text-xs font-medium text-muted-ink">
              What does this print?
            </span>
          </div>

          <PythonCodeBlock code={currentQuestion.code} />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="group" aria-label="Output choices">
            {currentQuestion.options.map((option, idx) => {
              const isChosen = selectedOption === idx;
              const isRightOption = idx === currentQuestion.correctIndex;

              let btnStyle =
                'border-border-warm bg-ivory text-navy hover:border-sage hover:bg-sage-soft/40';
              if (isAnswered) {
                if (isRightOption) {
                  btnStyle = 'border-sage bg-sage-soft text-navy ring-2 ring-sage/40';
                } else if (isChosen) {
                  btnStyle = 'border-peach bg-peach-soft text-navy ring-2 ring-peach/40';
                } else {
                  btnStyle = 'border-border-warm bg-ivory/60 text-muted-ink opacity-75';
                }
              }

              return (
                <button
                  key={`${currentQuestion.id}-${idx}`}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex min-h-[54px] items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left font-mono text-sm font-semibold transition-all sm:text-base ${btnStyle}`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-border-strong bg-paper font-sans text-xs font-bold text-navy">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="break-all">{option}</span>
                  </span>
                  {isAnswered && isRightOption && (
                    <span className="font-sans text-xs font-bold text-sage-deep">Correct</span>
                  )}
                  {isAnswered && isChosen && !isRightOption && (
                    <span className="font-sans text-xs font-bold text-peach-deep">Your pick</span>
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="space-y-4">
              <AnswerFeedbackBanner
                isCorrect={isCorrect}
                explanation={currentQuestion.explanation}
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-sage px-6 py-3 text-sm font-bold text-paper shadow-xs transition-transform active:scale-[0.99] sm:w-auto"
                >
                  <span>
                    {currentIndex + 1 >= questions.length
                      ? 'See Final Score'
                      : 'Next Snippet'}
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
          total={questions.length}
          headline={
            score >= Math.ceil(questions.length * 0.8)
              ? 'Sharp Code Tracer!'
              : score >= Math.ceil(questions.length * 0.5)
                ? 'Great Logical Thinking!'
                : 'Curious Explorer!'
          }
          summary={`You predicted ${score} out of ${questions.length} Python program outputs accurately.`}
          takeaway="Computers follow instructions literally—step by step, top to bottom. Tracing code by hand is one of the best habits every software engineer learns first."
          onRestart={() => startActivity(mode)}
          onHome={onHome}
        />
      )}
    </ActivityShell>
  );
}
