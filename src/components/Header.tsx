import { useState } from 'react';
import { Home, Maximize2, Minimize2, Menu, SlidersHorizontal, X } from 'lucide-react';
import { ACTIVITIES } from '../data/activities';
import type { ActivityId } from '../types/hub';

interface HeaderProps {
  activeActivity: ActivityId | null;
  onGoHome: () => void;
  onSelectActivity: (id: ActivityId) => void;
  onOpenVolunteer: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function Header({
  activeActivity,
  onGoHome,
  onSelectActivity,
  onOpenVolunteer,
  isFullscreen,
  onToggleFullscreen,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNav = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border-warm bg-ivory/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* NST Branding */}
        <button
          type="button"
          onClick={onGoHome}
          className="group flex min-h-[44px] items-center gap-2.5 rounded-xl pr-2 text-left transition-opacity hover:opacity-85"
          aria-label="NST Experience Hub Home"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-ivory shadow-sm">
            <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
              <circle cx="11" cy="12" r="4" fill="#DF7B54" />
              <rect x="17" y="8" width="6.5" height="8" rx="3.25" fill="#5E8774" />
              <path
                d="M8 22.5C10.5 19.8 13.5 19.8 16 22.5C18.5 25.2 21.5 25.2 24 22.5"
                stroke="#5B8CC4"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm font-bold tracking-tight text-navy sm:text-base">
              NST Experience Hub
            </span>
            <span className="text-[11px] font-medium text-muted-ink">
              Newton School of Technology
            </span>
          </span>
        </button>

        {/* Desktop & Tablet Navigation */}
        <nav className="hidden items-center gap-2 md:flex" aria-label="Primary navigation">
          {activeActivity ? (
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border-warm bg-paper px-3.5 py-2 text-sm font-semibold text-navy shadow-2xs transition-colors hover:bg-ivory-warm"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>All Experiences</span>
            </button>
          ) : (
            <a
              href="#experiences"
              className="inline-flex min-h-[44px] items-center rounded-xl px-3.5 py-2 text-sm font-semibold text-navy-soft transition-colors hover:bg-ivory-warm hover:text-navy"
            >
              Experiences
            </a>
          )}

          <button
            type="button"
            onClick={onToggleFullscreen}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-xl border border-border-warm bg-paper px-3 py-2 text-sm font-medium text-slate-ink transition-colors hover:bg-ivory-warm hover:text-navy"
            aria-label={isFullscreen ? 'Exit fullscreen mode' : 'Enter fullscreen mode'}
            title={isFullscreen ? 'Exit Fullscreen' : 'Presentation Fullscreen'}
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="hidden lg:inline">{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenVolunteer}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-border-warm bg-ivory-warm/70 px-3 py-2 text-xs font-semibold text-slate-ink transition-colors hover:border-border-strong hover:bg-ivory-warm hover:text-navy"
            aria-label="Open Volunteer Control Panel"
            title="Volunteer Control Panel (Shift+V)"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Volunteer</span>
          </button>
        </nav>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-1.5 md:hidden">
          {activeActivity && (
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-border-warm bg-paper text-navy"
              aria-label="Return to Home"
            >
              <Home className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-border-warm bg-paper text-navy"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border-warm bg-paper px-4 py-4 shadow-md md:hidden"
        >
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleMobileNav(onGoHome)}
              className={`flex min-h-[44px] items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold ${
                activeActivity === null
                  ? 'bg-navy text-ivory'
                  : 'bg-ivory text-navy hover:bg-ivory-warm'
              }`}
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Dashboard Home</span>
            </button>

            <div className="my-1 border-t border-border-warm pt-2">
              <p className="px-2 pb-1.5 text-xs font-semibold tracking-wide text-muted-ink uppercase">
                Experiences
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                {ACTIVITIES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleMobileNav(() => onSelectActivity(item.id))}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2 text-left text-sm font-medium transition-colors ${
                      activeActivity === item.id
                        ? `${item.accentSoft} ${item.accentText} font-semibold`
                        : 'text-navy hover:bg-ivory-warm'
                    }`}
                  >
                    <span>{item.title}</span>
                    <span className="text-xs text-muted-ink">{item.duration}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-1 flex flex-col gap-2 border-t border-border-warm pt-3">
              <button
                type="button"
                onClick={() => handleMobileNav(onToggleFullscreen)}
                className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-border-warm bg-ivory px-3.5 py-2 text-sm font-medium text-navy"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen Mode'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleMobileNav(onOpenVolunteer)}
                className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-border-warm bg-ivory-warm px-3.5 py-2 text-sm font-semibold text-slate-ink"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>Volunteer Controls</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
