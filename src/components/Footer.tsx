import { ScrollToTop } from './ScrollToTop';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-subtle surface-secondary">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="gradient-brand flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display text-xs font-bold text-white"
            >
              TA
            </span>
            <span className="font-display text-base font-semibold text-main">
              Tawfiq Ahamed
            </span>
          </div>
          <p className="text-sm text-muted">
            Business Research &amp; Development · Dubai, UAE
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
          <p className="text-sm text-muted">
            &copy; <span className="font-mono-tabular">{currentYear}</span> Tawfiq Ahamed
          </p>
          <ScrollToTop />
        </div>
      </div>
    </footer>
  );
}
