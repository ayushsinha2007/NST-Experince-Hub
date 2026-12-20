import type { ReactNode } from 'react';
import { ArrowLeft, CheckCircle2, Home, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import type { ActivityMeta } from '../types/hub';

interface ActivityShellProps {
  meta: ActivityMeta;
  title?: string;
  subtitle?: string;
  progressCurrent?: number;
  progressTotal?: number;
  progressLabel?: string;
  scoreLabel?: string;
  onHome: () => void;
  onRestart: () => void;
  children: ReactNode;
}

export function ActivityShell({
  meta,
  title,
  subtitle,
  progressCurrent,
  progressTotal,
  progressLabel,
  scoreLabel,
  onHome,
  onRestart,
  children,
}: ActivityShellProps) {
  const showProgress =
    typeof progressCurrent === 'number' &&
    typeof progressTotal === 'number' &&
    progressTotal > 0;
  const pct = showProgress
    ? Math.min(100, Math.max(0, Math.round((progressCurrent / progressTotal) * 100)))
    : 0;

  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-4 sm:px-6 sm:py-6">
      {/* Consistent Top Utility Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onHome}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border-warm bg-paper px-3.5 py-2 text-sm font-semibold text-navy shadow-2xs transition-colors hover:bg-ivory-warm"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Dashboard</span>
        </button>

        <div className="flex items-center gap-2">
          {scoreLabel && (
            <span
              className={`inline-flex min-h-[44px] items-center rounded-xl border px-3.5 py-2 text-sm font-semibold ${meta.accentSoft} ${meta.accentText} ${meta.accentBorder}`}
            >
              {scoreLabel}
            </span>
          )}
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border-warm bg-paper px-3.5 py-2 text-sm font-semibold text-navy shadow-2xs transition-colors hover:bg-ivory-warm"
            aria-label={`Restart ${meta.title}`}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Restart</span>
          </button>
        </div>
      </div>

      {/* Main Studio Card */}
      <div className="rounded-3xl border border-border-warm bg-paper p-4 shadow-sm sm:p-7">
        {/* Activity Header + Progress */}
        <div className="mb-6 border-b border-border-warm pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${meta.accentSoft} ${meta.accentText}`}
            >
              {meta.badgeText}
            </span>
            {progressLabel && (
              <span className="text-xs font-semibold text-muted-ink sm:text-sm">
                {progressLabel}
              </span>
            )}
          </div>

          <h1 className="mt-2.5 font-display text-2xl font-bold text-navy sm:text-3xl">
            {title ?? meta.title}
          </h1>
          {(subtitle ?? meta.tagline) && (
            <p className="mt-1 text-sm text-slate-ink sm:text-base">
              {subtitle ?? meta.tagline}
            </p>
          )}

          {showProgress && (
            <div className="mt-4" aria-label="Activity progress">
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-ivory-warm">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${meta.accentBg}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {children}
      </div>
    </section>
  );
}

interface AnswerFeedbackBannerProps {
  isCorrect: boolean;
  title?: string;
  explanation: string;
  extraNote?: string;
}

/**
 * Accessible feedback block: always uses icon + text label + border contrast (never colour-only).
 */
export function AnswerFeedbackBanner({
  isCorrect,
  title,
  explanation,
  extraNote,
}: AnswerFeedbackBannerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`rounded-2xl border p-4 sm:p-5 ${
        isCorrect
          ? 'border-sage/40 bg-sage-soft text-navy'
          : 'border-peach/50 bg-peach-soft text-navy'
      }`}
    >
      <div className="flex items-start gap-3">
        {isCorrect ? (
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sage-deep" aria-hidden="true" />
        ) : (
          <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-peach-deep" aria-hidden="true" />
        )}
        <div className="space-y-1.5">
          <p className="font-display text-sm font-bold sm:text-base">
            {title ?? (isCorrect ? 'Spot on! Correct answer' : 'Not quite — good try')}
          </p>
          <p className="text-sm leading-relaxed text-navy-soft">{explanation}</p>
          {extraNote && (
            <p className="border-t border-border-warm/80 pt-2 text-xs leading-relaxed text-slate-ink">
              {extraNote}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

interface ActivityResultScreenProps {
  meta: ActivityMeta;
  score: number;
  total: number;
  headline: string;
  summary: string;
  takeaway?: string;
  onRestart: () => void;
  onHome: () => void;
}

export function ActivityResultScreen({
  meta,
  score,
  total,
  headline,
  summary,
  takeaway,
  onRestart,
  onHome,
}: ActivityResultScreenProps) {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 100;

  return (
    <div className="py-4 text-center sm:py-6">
      <div
        className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl ${meta.accentSoft} ${meta.accentText}`}
      >
        <Sparkles className="h-8 w-8" aria-hidden="true" />
      </div>

      <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">{headline}</h2>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-ink sm:text-base">
        {summary}
      </p>

      {total > 0 && (
        <div className="mx-auto mt-6 inline-flex items-baseline gap-2 rounded-2xl border border-border-warm bg-ivory px-6 py-4">
          <span className="font-display text-3xl font-extrabold text-navy sm:text-4xl">
            {score}
          </span>
          <span className="text-lg font-semibold text-muted-ink">/ {total}</span>
          <span className="ml-2 rounded-full bg-paper px-3 py-1 text-xs font-bold text-navy shadow-2xs">
            {percentage}%
          </span>
        </div>
      )}

      {takeaway && (
        <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-border-warm bg-ivory/80 p-4 text-left text-sm leading-relaxed text-navy-soft">
          <p className="font-display text-xs font-bold tracking-wide text-muted-ink uppercase">
            Key Takeaway
          </p>
          <p className="mt-1">{takeaway}</p>
        </div>
      )}

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onRestart}
          className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold text-paper shadow-sm transition-transform active:scale-[0.99] sm:w-auto ${meta.accentBg}`}
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Play Again</span>
        </button>

        <button
          type="button"
          onClick={onHome}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border border-border-warm bg-paper px-6 py-3 text-sm font-bold text-navy transition-colors hover:bg-ivory-warm sm:w-auto"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Return to Dashboard</span>
        </button>
      </div>
    </div>
  );
}
