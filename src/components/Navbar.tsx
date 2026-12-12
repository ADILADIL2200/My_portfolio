import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { NAV_SECTION_IDS, type NavSectionId } from '../data/portfolio';
import {
  LANGUAGE_LABELS,
  normalizeLanguage,
  SUPPORTED_LANGUAGES,
  type SupportedLanguage,
} from '../i18n';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  activeSection: NavSectionId | null;
}

export function Navbar({ theme, onToggleTheme, activeSection }: NavbarProps) {
  const { t, i18n } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentLang = normalizeLanguage(i18n.resolvedLanguage || i18n.language);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLanguageChange = (lng: SupportedLanguage) => {
    void i18n.changeLanguage(lng);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/75 bg-slate-50/80 backdrop-blur-md transition-colors dark:border-slate-800/75 dark:bg-[#0b1120]/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 transition-colors hover:text-indigo-600 dark:text-slate-50 dark:hover:text-indigo-400"
        >
          {t('owner.name')}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_SECTION_IDS.map((id) => {
            const isActive = activeSection === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-indigo-600 dark:text-indigo-400'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {t(`nav.${id}`)}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-center bg-indigo-600 transition-transform duration-200 dark:bg-indigo-400 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language switcher, theme toggle, and mobile drawer trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label={t('nav.languageSwitcher')}
            className="flex items-center rounded-lg border border-slate-200/90 bg-white/70 p-0.5 dark:border-slate-800 dark:bg-slate-900/75"
          >
            {SUPPORTED_LANGUAGES.map((lng) => {
              const selected = currentLang === lng;
              return (
                <button
                  key={lng}
                  type="button"
                  onClick={() => handleLanguageChange(lng)}
                  aria-pressed={selected}
                  aria-label={LANGUAGE_LABELS[lng].native}
                  className={`min-h-[32px] min-w-[34px] rounded-md px-2 text-xs font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    selected
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {LANGUAGE_LABELS[lng].short}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? t('nav.switchThemeLight') : t('nav.switchThemeDark')
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200/90 bg-white/70 text-slate-700 transition-colors duration-150 hover:border-slate-300 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:text-white shrink-0"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t('nav.menuClose') : t('nav.menuOpen')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200/90 bg-white/70 text-slate-700 transition-colors duration-150 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-200 dark:hover:text-white md:hidden shrink-0"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-slate-200/80 bg-slate-50/95 px-5 py-4 backdrop-blur-lg dark:border-slate-800/80 dark:bg-[#0b1120]/95 md:hidden"
          >
            <ul className="flex flex-col divide-y divide-slate-200/70 dark:divide-slate-800/70">
              {NAV_SECTION_IDS.map((id) => {
                const isActive = activeSection === id;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex min-h-[44px] items-center text-base font-medium transition-colors ${
                        isActive
                          ? 'text-indigo-600 dark:text-indigo-400'
                          : 'text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white'
                      }`}
                    >
                      {t(`nav.${id}`)}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
