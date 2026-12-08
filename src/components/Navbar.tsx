import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BriefcaseBusiness,
  House,
  Mail,
  Menu,
  UserRound,
  X,
} from 'lucide-react';
import { NAV_ITEMS, NavItem, SectionId } from '@/src/data/portfolio';
import { Theme } from '@/src/hooks/useTheme';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  activeSection: SectionId;
  theme: Theme;
  onToggleTheme: () => void;
}

const MOBILE_NAV_ICONS: Record<NavItem['id'], typeof House> = {
  home: House,
  about: UserRound,
  experience: BriefcaseBusiness,
  contact: Mail,
};

function mapActiveNavId(section: SectionId): NavItem['id'] {
  if (section === 'skills') {
    return 'experience';
  }
  return section;
}

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const currentNavId = mapActiveNavId(activeSection);

  const closeMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  const scrollToSection = useCallback(
    (id: NavItem['id']) => {
      closeMenu();
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [closeMenu]
  );

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [mobileMenuOpen, closeMenu]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setMobileMenuOpen(false);
      }
    };
    mediaQuery.addEventListener('change', handleMediaChange);
    return () => mediaQuery.removeEventListener('change', handleMediaChange);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-4 sm:top-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        {/* Top floating glass bar */}
        <nav
          aria-label="Primary navigation"
          className="nav-glass flex items-center justify-between gap-4 rounded-full px-3 py-2 shadow-lg sm:px-4"
        >
          {/* LEFT: Circular TA monogram + Name */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="flex shrink-0 items-center gap-2.5 rounded-full pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6555F5]"
          >
            <span
              aria-hidden="true"
              className="gradient-brand flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold tracking-tight text-white shadow-sm"
            >
              TA
            </span>
            <span className="whitespace-nowrap font-display text-sm font-semibold tracking-tight text-main sm:text-[15px]">
              Tawfiq Ahamed
            </span>
          </a>

          {/* CENTER: Desktop navigation links */}
          <ul className="hidden items-center gap-1 md:flex" role="list">
            {NAV_ITEMS.map((item) => {
              const isActive = currentNavId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative inline-flex items-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6555F5] ${
                      isActive
                        ? 'text-white'
                        : 'text-muted hover:text-[#191B32] dark:hover:text-[#F5F5FF]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="desktop-nav-active-pill"
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#6555F5] shadow-sm"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* RIGHT: Theme toggle + Mobile menu button */}
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-subtle bg-white/70 text-[#191B32] transition-colors duration-200 hover:border-[#6555F5]/50 hover:text-[#6555F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6555F5] dark:bg-[#101225]/60 dark:text-[#F5F5FF] dark:hover:border-[#8275FF]/50 dark:hover:text-[#8275FF] md:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Expanded Mobile Navigation Overlay & Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="md:hidden">
            {/* Backdrop prevents background interaction */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
              aria-hidden="true"
              className="fixed inset-0 z-40 bg-[#080A18]/60 backdrop-blur-xs"
            />

            {/* Large rounded glassmorphism navigation panel */}
            <motion.div
              id="mobile-navigation-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="nav-panel-glass relative z-50 mx-auto mt-3 max-w-lg rounded-3xl p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-semibold tracking-tight text-main">
                  Menu
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => {
                    closeMenu();
                    menuButtonRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-subtle bg-white/60 text-main transition-colors duration-200 hover:border-[#6555F5]/50 hover:text-[#6555F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6555F5] dark:bg-[#101225]/70 dark:hover:text-[#8275FF] cursor-pointer"
                >
                  <X className="h-[18px] w-[18px]" aria-hidden="true" />
                </button>
              </div>

              <div className="my-4 border-t border-subtle" />

              <ul className="flex flex-col gap-2" role="list">
                {NAV_ITEMS.map((item) => {
                  const Icon = MOBILE_NAV_ICONS[item.id];
                  const isActive = currentNavId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(item.id);
                        }}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex min-h-[48px] items-center gap-3.5 rounded-2xl px-4 py-3 font-display text-base font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6555F5] ${
                          isActive
                            ? 'bg-[#6555F5] text-white shadow-md shadow-[#6555F5]/25'
                            : 'text-main hover:bg-[#6555F5]/10'
                        }`}
                      >
                        <Icon
                          className={`h-5 w-5 shrink-0 ${
                            isActive ? 'text-white' : 'text-[#6555F5] dark:text-[#8275FF]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
