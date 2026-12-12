import { useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Home,
  Maximize2,
  Minimize2,
  Play,
  RefreshCw,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { ACTIVITIES } from '../data/activities';
import type { ActivityId, UsageCounts } from '../types/hub';

interface VolunteerPanelProps {
  isOpen: boolean;
  onClose: () => void;
  activeActivity: ActivityId | null;
  usageCounts: UsageCounts;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onGoHome: () => void;
  onLaunchActivity: (id: ActivityId) => void;
  onRestartCurrentActivity: () => void;
  onResetCurrentSession: () => void;
  onResetAllData: () => void;
}

export function VolunteerPanel({
  isOpen,
  onClose,
  activeActivity,
  usageCounts,
  isFullscreen,
  onToggleFullscreen,
  onGoHome,
  onLaunchActivity,
  onRestartCurrentActivity,
  onResetCurrentSession,
  onResetAllData,
}: VolunteerPanelProps) {
  const [confirmAction, setConfirmAction] = useState<'session' | 'all-data' | null>(null);

  if (!isOpen) return null;

  const totalRuns = Object.values(usageCounts).reduce((sum, count) => sum + count, 0);

  const handleConfirm = () => {
    if (confirmAction === 'session') {
      onResetCurrentSession();
      setConfirmAction(null);
      onClose();
    } else if (confirmAction === 'all-data') {
      onResetAllData();
      setConfirmAction(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="volunteer-panel-title"
    >
      <div className="max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-3xl border border-border-warm bg-paper p-5 shadow-xl sm:p-7">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border-warm pb-4">
          <div>
            <p className="text-xs font-bold tracking-wider text-muted-ink uppercase">
              Event Operations
            </p>
            <h2
              id="volunteer-panel-title"
              className="mt-0.5 font-display text-xl font-bold text-navy sm:text-2xl"
            >
              Volunteer Control Panel
            </h2>
            <p className="mt-1 text-xs text-slate-ink">
              Anonymous station tools for NST volunteers. No visitor data is stored.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmAction(null);
              onClose();
            }}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-border-warm bg-ivory text-navy transition-colors hover:bg-ivory-warm"
            aria-label="Close Volunteer Control Panel"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Confirmation Dialog Overlay Inside Panel */}
        {confirmAction && (
          <div
            role="alertdialog"
            aria-labelledby="confirm-reset-title"
            className="mt-5 rounded-2xl border border-peach/50 bg-peach-soft p-4 sm:p-5"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-peach-deep" aria-hidden="true" />
              <div className="flex-1">
                <h3 id="confirm-reset-title" className="font-display text-base font-bold text-navy">
                  {confirmAction === 'all-data'
                    ? 'Reset all session data & counts?'
                    : 'Reset current visitor session?'}
                </h3>
                <p className="mt-1 text-sm text-navy-soft">
                  {confirmAction === 'all-data'
                    ? 'This will clear the current activity state and reset all anonymous activity usage counts back to zero.'
                    : 'This will clear the current visitor’s progress and return cleanly to the dashboard for the next visitor.'}
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleConfirm}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-navy px-4 py-2 text-sm font-semibold text-ivory transition-opacity hover:opacity-90"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmAction(null)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-border-warm bg-paper px-4 py-2 text-sm font-semibold text-navy hover:bg-ivory-warm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Session Actions */}
        <div className="mt-5 space-y-2.5">
          <h3 className="font-display text-sm font-bold text-navy">Quick Station Controls</h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                onGoHome();
                onClose();
              }}
              className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-border-warm bg-ivory px-3.5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-ivory-warm"
            >
              <Home className="h-4 w-4 text-sky" aria-hidden="true" />
              <span>Return to Homepage</span>
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-border-warm bg-ivory px-3.5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-ivory-warm"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4 text-powder-deep" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-4 w-4 text-powder-deep" aria-hidden="true" />
              )}
              <span>{isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}</span>
            </button>

            <button
              type="button"
              disabled={!activeActivity}
              onClick={() => {
                onRestartCurrentActivity();
                onClose();
              }}
              className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-border-warm bg-ivory px-3.5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-ivory-warm disabled:cursor-not-allowed disabled:opacity-45"
            >
              <RotateCcw className="h-4 w-4 text-sage-deep" aria-hidden="true" />
              <span>Restart Current Activity</span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmAction('session')}
              className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-border-warm bg-ivory px-3.5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-ivory-warm"
            >
              <RefreshCw className="h-4 w-4 text-lavender-deep" aria-hidden="true" />
              <span>Reset Current Session</span>
            </button>
          </div>
        </div>

        {/* Launch an Activity + Anonymous Usage Counts */}
        <div className="mt-6">
          <div className="mb-2.5 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-sm font-bold text-navy">
              <BarChart3 className="h-4 w-4 text-muted-ink" aria-hidden="true" />
              <span>Launch Activity & Anonymous Counts</span>
            </h3>
            <span className="rounded-full bg-ivory-warm px-2.5 py-1 text-xs font-semibold text-navy">
              Total starts: {totalRuns}
            </span>
          </div>

          <div className="divide-y divide-border-warm rounded-2xl border border-border-warm bg-ivory/60">
            {ACTIVITIES.map((activity) => (
              <div
                key={activity.id}
                className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-block h-2.5 w-2.5 rounded-full ${activity.accentBg}`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-navy">{activity.title}</p>
                    <p className="text-xs text-muted-ink">
                      Starts on this device: {usageCounts[activity.id] ?? 0}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onLaunchActivity(activity.id);
                    onClose();
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-border-warm bg-paper px-3 py-1.5 text-xs font-semibold text-navy transition-colors hover:bg-ivory-warm"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Launch</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Reset All Session Data */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-warm pt-4">
          <p className="text-xs text-muted-ink">Shortcut: press Shift + V anytime</p>
          <button
            type="button"
            onClick={() => setConfirmAction('all-data')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-peach/40 bg-peach-soft px-4 py-2 text-xs font-bold text-peach-deep transition-colors hover:bg-peach/15"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>Reset Session Data</span>
          </button>
        </div>
      </div>
    </div>
  );
}
