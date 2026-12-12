import { motion } from 'framer-motion';
import { ArrowRight, Clock, Sparkles } from 'lucide-react';
import { ActivityIllustration, HeroStudioIllustration } from '../components/ActivityIllustrations';
import { ACTIVITIES } from '../data/activities';
import type { ActivityId } from '../types/hub';

interface HomePageProps {
  onSelectActivity: (id: ActivityId) => void;
}

export function HomePage({ onSelectActivity }: HomePageProps) {
  return (
    <div className="studio-grid-bg">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-8 sm:px-6 sm:pt-12 sm:pb-12 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border-warm bg-paper px-5 py-8 shadow-sm sm:px-9 sm:py-12 lg:px-12">
          {/* Subtle organic corner accent */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-peach-soft/60 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-sage-soft/70 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-ivory px-3.5 py-1.5 text-xs font-semibold text-navy-soft">
                <Sparkles className="h-3.5 w-3.5 text-peach" aria-hidden="true" />
                <span>IOI Olympiad Interactive Studio</span>
              </div>

              <h1
                className="mt-4 font-display font-extrabold tracking-tight text-navy"
                style={{ fontSize: 'clamp(1.85rem, 4vw + 0.75rem, 3.35rem)', lineHeight: 1.08 }}
              >
                NST EXPERIENCE HUB
              </h1>

              <p
                className="mt-3 font-display font-bold tracking-wide text-sage-deep"
                style={{ fontSize: 'clamp(1rem, 1.5vw + 0.5rem, 1.35rem)' }}
              >
                THINK. PLAY. DISCOVER.
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-ink sm:text-lg">
                Explore technology through five interactive experiences.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#experiences"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-navy px-6 py-3 text-sm font-bold text-ivory shadow-sm transition-transform hover:opacity-95 active:scale-[0.99]"
                >
                  <span>Choose an Experience</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <span className="text-xs font-medium text-muted-ink sm:text-sm">
                  5 short hands-on stations · 2–5 min each
                </span>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <HeroStudioIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* Five Activity Dashboard */}
      <section
        id="experiences"
        className="mx-auto max-w-7xl px-4 pt-2 pb-14 sm:px-6 lg:px-8"
        aria-labelledby="experiences-heading"
      >
        <div className="mb-6 flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="experiences-heading"
              className="font-display text-xl font-bold text-navy sm:text-2xl"
            >
              Interactive Experiences
            </h2>
            <p className="text-sm text-slate-ink">
              Pick any card below to begin—no sign-up or prior coding needed.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {ACTIVITIES.map((activity, index) => (
            <motion.article
              key={activity.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: index * 0.04 }}
              className={`group flex flex-col justify-between rounded-3xl border bg-paper p-5 shadow-xs transition-shadow hover:shadow-md ${activity.accentBorder}`}
            >
              <div>
                {/* Top Pill + Duration */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ${activity.accentSoft} ${activity.accentText}`}
                  >
                    {activity.badgeText}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-ink">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{activity.duration}</span>
                  </span>
                </div>

                {/* Illustration Well */}
                <div
                  className={`mt-4 flex h-28 items-center justify-center rounded-2xl p-3 ${activity.accentSoft}`}
                >
                  <ActivityIllustration id={activity.id} />
                </div>

                {/* Title & Description */}
                <h3 className="mt-4 font-display text-lg font-bold text-navy">
                  {activity.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-ink">
                  {activity.description}
                </p>
              </div>

              {/* Start Button */}
              <button
                type="button"
                onClick={() => onSelectActivity(activity.id)}
                className={`mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold text-paper shadow-2xs transition-transform active:scale-[0.98] ${activity.accentBg}`}
              >
                <span>Start</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
