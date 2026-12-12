import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

const PILLAR_KEYS = ['performance', 'security', 'quality'] as const;
const FACT_KEYS = ['basedIn', 'focus', 'realtime', 'languages'] as const;

export function About() {
  const { t } = useTranslation();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Editorial narrative */}
          <div className="text-start lg:col-span-7">
            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
              {t('about.heading')}
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
            >
              {t('about.title')}
            </h2>

            <p className="mt-6 text-lg leading-relaxed font-medium text-slate-800 dark:text-slate-100">
              {t('about.lead')}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t('about.body')}
            </p>

            {/* Quick profile summary table with hairline rules */}
            <dl className="mt-10 divide-y divide-slate-200/85 border-y border-slate-200/85 dark:divide-slate-800/85 dark:border-slate-800/85">
              {FACT_KEYS.map((key) => (
                <div
                  key={key}
                  className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {t(`about.facts.${key}Label`)}
                  </dt>
                  <dd className="text-sm font-medium text-slate-900 sm:col-span-2 dark:text-slate-100">
                    {t(`about.facts.${key}Value`)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Engineering pillars inside one restrained glass container */}
          <div className="lg:col-span-5 lg:self-center">
            <div className="glass-surface rounded-2xl p-7 sm:p-9">
              <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                {PILLAR_KEYS.map((key, index) => (
                  <div
                    key={key}
                    className={
                      index === 0
                        ? 'pb-6'
                        : index === PILLAR_KEYS.length - 1
                          ? 'pt-6'
                          : 'py-6'
                    }
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-medium text-indigo-600 tabular-nums dark:text-indigo-400">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                        {t(`about.pillars.${key}.title`)}
                      </h3>
                    </div>
                    <p className="mt-2 ps-7 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {t(`about.pillars.${key}.description`)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
