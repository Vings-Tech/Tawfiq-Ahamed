import { Moon, Sun } from 'lucide-react';
import { Theme } from '@/src/hooks/useTheme';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-subtle bg-white/70 text-[#191B32] transition-colors duration-200 hover:border-[#6555F5]/50 hover:text-[#6555F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6555F5] dark:bg-[#101225]/60 dark:text-[#F5F5FF] dark:hover:border-[#8275FF]/50 dark:hover:text-[#8275FF] cursor-pointer"
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
      ) : (
        <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
