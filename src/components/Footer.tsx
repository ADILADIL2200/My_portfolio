import { ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NAV_SECTION_IDS, OWNER } from '../data/portfolio';

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 py-10 dark:border-slate-800/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          <span className="font-mono tabular-nums" dir="ltr">
            © {year}
          </span>{' '}
          {t('owner.name')} · {t('footer.rights')}
        </p>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
          {NAV_SECTION_IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="transition-colors hover:text-slate-950 whitespace-nowrap dark:hover:text-white"
            >
              {t(`nav.${id}`)}
            </a>
          ))}
          <a
            href={OWNER.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-slate-950 whitespace-nowrap dark:hover:text-white"
          >
            GitHub
          </a>
          <a
            href={OWNER.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-slate-950 whitespace-nowrap dark:hover:text-white"
          >
            LinkedIn
          </a>
        </nav>

        <a
          href="#top"
          className="inline-flex min-h-[38px] items-center gap-1.5 self-start text-sm font-medium text-slate-700 transition-colors hover:text-indigo-600 whitespace-nowrap md:self-auto dark:text-slate-300 dark:hover:text-indigo-400"
        >
          <span>{t('footer.backToTop')}</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
