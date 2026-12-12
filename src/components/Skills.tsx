import { useState } from 'react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { SKILL_GROUP_IDS, type SkillGroupId } from '../data/portfolio';

export function Skills() {
  const { t } = useTranslation();
  const [selectedGroup, setSelectedGroup] = useState<'all' | SkillGroupId>('all');

  const visibleGroups =
    selectedGroup === 'all'
      ? SKILL_GROUP_IDS
      : SKILL_GROUP_IDS.filter((id) => id === selectedGroup);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl text-start">
            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
              {t('skills.heading')}
            </p>
            <h2
              id="skills-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
            >
              {t('skills.title')}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t('skills.subtitle')}
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label={t('skills.heading')}
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/85 bg-white/75 p-1 dark:border-slate-800/85 dark:bg-slate-900/70"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === 'all'}
              onClick={() => setSelectedGroup('all')}
              className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                selectedGroup === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {t('skills.filterAll')}
            </button>
            {SKILL_GROUP_IDS.map((groupId) => {
              const active = selectedGroup === groupId;
              return (
                <button
                  key={groupId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(groupId)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {t(`skills.groups.${groupId}.title`)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((groupId) => {
            const groupNumber = SKILL_GROUP_IDS.indexOf(groupId) + 1;
            const rawItems = t(`skills.groups.${groupId}.items`, { returnObjects: true });
            const items = Array.isArray(rawItems) ? rawItems.map(String) : [];

            return (
              <motion.article
                key={groupId}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: (groupNumber - 1) * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass-surface group flex flex-col rounded-2xl p-7 text-start transition-transform duration-200 hover:-translate-y-1 hover:border-indigo-400/60 dark:hover:border-indigo-500/45"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
                    {t(`skills.groups.${groupId}.title`)}
                  </h3>
                  <span className="font-mono text-xs font-medium text-indigo-600 tabular-nums dark:text-indigo-400">
                    {String(groupNumber).padStart(2, '0')}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {t(`skills.groups.${groupId}.description`)}
                </p>

                <ul className="mt-6 flex-1 divide-y divide-slate-200/75 border-t border-slate-200/75 dark:divide-slate-800/80 dark:border-slate-800/80">
                  {items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center justify-between py-2.5 text-sm font-medium text-slate-800 transition-colors duration-150 group-hover:text-slate-950 dark:text-slate-200 dark:group-hover:text-white"
                    >
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
