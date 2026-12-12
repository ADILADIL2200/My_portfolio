import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import type { ProjectMeta } from '../data/portfolio';
import { SafeImage } from './SafeImage';
import { GithubIcon } from './SocialIcons';

interface ProjectModalProps {
  project: ProjectMeta | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t } = useTranslation();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  const rawHighlights = project
    ? t(`projects.items.${project.id}.highlights`, { returnObjects: true })
    : [];
  const highlights = Array.isArray(rawHighlights) ? rawHighlights.map(String) : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white text-start shadow-2xl dark:border-slate-800 dark:bg-[#0f172a]"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={t('projects.actions.close')}
              className="absolute top-4 end-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-slate-950/75 text-white backdrop-blur-md transition-colors duration-150 hover:bg-slate-900"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-slate-200 dark:bg-slate-900">
              <SafeImage
                src={project.image}
                alt={t(`projects.items.${project.id}.imageAlt`)}
                fallbackLabel={t(`projects.items.${project.id}.title`)}
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-9">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>{t(`projects.items.${project.id}.category`)}</span>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    project.statusKey === 'inProgress'
                      ? 'text-indigo-600 dark:text-indigo-400'
                      : ''
                  }
                >
                  {t(`projects.status.${project.statusKey}`)}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums" dir="ltr">
                  {t(`projects.items.${project.id}.year`)}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white"
              >
                {t(`projects.items.${project.id}.title`)}
              </h3>

              <div className="mt-6 space-y-6">
                <div>
                  <h4 className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {t('projects.modal.overview')}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                    {t(`projects.items.${project.id}.description`)}
                  </p>
                </div>

                <div className="border-t border-slate-200/85 pt-6 dark:border-slate-800">
                  <h4 className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {t('projects.modal.highlights')}
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {highlights.map((item, index) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                      >
                        <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0 dark:text-slate-500">
                          {String(index + 1).padStart(2, '0')}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-slate-200/85 pt-6 dark:border-slate-800">
                  <h4 className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {t('projects.modal.architecture')}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {t(`projects.items.${project.id}.architecture`)}
                  </p>
                </div>

                <div className="border-t border-slate-200/85 pt-6 dark:border-slate-800">
                  <h4 className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {t('projects.modal.stack')}
                  </h4>
                  <p
                    className="mt-2 font-mono text-sm text-slate-800 dark:text-slate-200"
                    dir="ltr"
                  >
                    {project.stack.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200/85 pt-6 dark:border-slate-800">
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-indigo-500 whitespace-nowrap shrink-0"
                >
                  <span>{t('projects.actions.demo')}</span>
                  <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:text-slate-100 dark:hover:border-indigo-500/70 dark:hover:text-indigo-300 whitespace-nowrap shrink-0"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>{t('projects.actions.github')}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
