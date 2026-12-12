export function Footer() {
  return (
    <footer className="mt-auto border-t border-border-warm bg-ivory-warm/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-navy text-xs font-bold text-ivory">
            NST
          </span>
          <p className="text-sm font-medium text-navy">
            An interactive technology experience by students of Newton School of Technology.
          </p>
        </div>
        <p className="text-xs text-muted-ink">
          IOI Olympiad Showcase · Privacy-friendly (no personal data collected)
        </p>
      </div>
    </footer>
  );
}
