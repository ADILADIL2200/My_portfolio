import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { PROJECTS, type ProjectFilter, type ProjectMeta } from '../data/portfolio';
import { SafeImage } from './SafeImage';
import { GithubIcon } from './SocialIcons';

const FILTERS: readonly ProjectFilter[] = ['all', 'fullstack', 'realtime', 'backend'];

interface ProjectsProps {
  onSelectProject: (project: ProjectMeta) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filters.includes(filter));

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl text-start">
            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
              {t('projects.heading')}
            </p>
            <h2
              id="projects-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
            >
              {t('projects.title')}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t('projects.subtitle')}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t('projects.heading')}
            className="flex flex-wrap items-center gap-1 self-start rounded-xl border border-slate-200/85 bg-white/75 p-1 lg:self-auto dark:border-slate-800/85 dark:bg-slate-900/70"
          >
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item)}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {t(`projects.filters.${item}`)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleProjects.map((project, index) => {
            const title = t(`projects.items.${project.id}.title`);
            const category = t(`projects.items.${project.id}.category`);
            const year = t(`projects.items.${project.id}.year`);
            const status = t(`projects.status.${project.statusKey}`);
            const summary = t(`projects.items.${project.id}.summary`);
            const imageAlt = t(`projects.items.${project.id}.imageAlt`);

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass-surface group flex flex-col overflow-hidden rounded-2xl text-start transition-transform duration-200 hover:-translate-y-1 hover:border-indigo-400/60 dark:hover:border-indigo-500/45"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`${title} — ${t('projects.actions.details')}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200 text-start dark:bg-slate-900"
                >
                  <SafeImage
                    src={project.image}
                    alt={imageAlt}
                    fallbackLabel={title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent opacity-60 transition-opacity duration-200 group-hover:opacity-35"
                  />
                </button>

                <div className="flex flex-1 flex-col p-7">
                  {/* Quiet single-line unboxed metadata */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span>{category}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        project.statusKey === 'inProgress'
                          ? 'text-indigo-600 dark:text-indigo-400'
                          : ''
                      }
                    >
                      {status}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums" dir="ltr">
                      {year}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-start transition-colors duration-150 hover:text-indigo-600 dark:hover:text-indigo-400"
                    >
                      {title}
                    </button>
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem] dark:text-slate-300">
                    {summary}
                  </p>

                  {/* Clean typographic tech stack line */}
                  <p
                    className="mt-6 font-mono text-xs leading-relaxed text-slate-600 dark:text-slate-400"
                    dir="ltr"
                  >
                    {project.stack.join(' · ')}
                  </p>

                  {/* Card actions */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5 dark:border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors duration-150 hover:text-indigo-500 whitespace-nowrap shrink-0 dark:text-indigo-400 dark:hover:text-indigo-300"
                    >
                      <span>{t('projects.actions.details')}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>

                    <div className="flex items-center gap-4">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors duration-150 hover:text-slate-950 whitespace-nowrap shrink-0 dark:text-slate-300 dark:hover:text-white"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>{t('projects.actions.github')}</span>
                      </a>
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1 text-xs font-semibold text-slate-600 transition-colors duration-150 hover:text-slate-950 whitespace-nowrap shrink-0 dark:text-slate-300 dark:hover:text-white"
                      >
                        <span>{t('projects.actions.demo')}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
