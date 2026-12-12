import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { TIMELINE_ENTRIES } from '../data/portfolio';

export function Timeline() {
  const { t } = useTranslation();

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="text-start lg:col-span-4">
            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
              {t('timeline.heading')}
            </p>
            <h2
              id="journey-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
            >
              {t('timeline.title')}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t('timeline.subtitle')}
            </p>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative space-y-8 border-s border-slate-200 ps-7 sm:ps-10 dark:border-slate-800">
              {TIMELINE_ENTRIES.map((entry, index) => (
                <motion.li
                  key={entry.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative text-start"
                >
                  {/* Structural timeline ring node (mirrored automatically via -start) */}
                  <span
                    aria-hidden="true"
                    className={`absolute -start-[34px] top-8 h-3 w-3 rounded-full border-2 sm:-start-[46px] ${
                      entry.type === 'experience'
                        ? 'border-indigo-500 bg-slate-50 dark:border-indigo-400 dark:bg-[#0b1120]'
                        : 'border-slate-400 bg-slate-50 dark:border-slate-500 dark:bg-[#0b1120]'
                    }`}
                  />

                  <article className="glass-surface rounded-2xl p-7 sm:p-8">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span
                        className={
                          entry.type === 'experience'
                            ? 'text-indigo-600 dark:text-indigo-400'
                            : 'text-slate-700 dark:text-slate-300'
                        }
                      >
                        {t(`timeline.types.${entry.type}`)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {t(`timeline.items.${entry.id}.period`)}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                      {t(`timeline.items.${entry.id}.role`)}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                      {t(`timeline.items.${entry.id}.organization`)}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem] dark:text-slate-300">
                      {t(`timeline.items.${entry.id}.description`)}
                    </p>
                  </article>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
