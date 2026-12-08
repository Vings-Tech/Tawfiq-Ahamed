import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="Back to top"
      className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-subtle bg-white/60 px-4 py-2 text-sm font-medium text-main transition-colors duration-200 hover:border-[#6555F5]/50 hover:text-[#6555F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6555F5] dark:bg-[#1C203A] dark:hover:border-[#8275FF]/50 dark:hover:text-[#8275FF] cursor-pointer"
    >
      <span>Back to top</span>
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
