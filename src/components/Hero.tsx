import { ArrowRight, Download, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { CV_FILES, HERO_STATS, OWNER } from '../data/portfolio';
import { useTypewriter } from '../hooks/useTypewriter';
import { normalizeLanguage } from '../i18n';
import { AnimatedCounter } from './AnimatedCounter';
import { SafeImage } from './SafeImage';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export function Hero() {
  const { t, i18n } = useTranslation();
  const currentLang = normalizeLanguage(i18n.resolvedLanguage || i18n.language);
  const cv = CV_FILES[currentLang];

  const rawRoles = t('hero.roles', { returnObjects: true });
  const roles = Array.isArray(rawRoles) ? rawRoles.map(String) : ['Full Stack Developer'];
  const typedRole = useTypewriter({ words: roles });

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Primary typographic column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-start lg:col-span-7"
          >
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
              {t('hero.kicker')}
            </p>

            <p className="mt-6 text-base font-medium text-slate-600 dark:text-slate-300">
              {t('hero.greeting')}
            </p>

            <h1
              id="hero-heading"
              className="mt-1.5 font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-bold leading-[1.05] tracking-tight text-slate-950 dark:text-white"
            >
              {t('hero.name')}
            </h1>

            <p
              aria-live="polite"
              className="mt-4 min-h-[2.25rem] font-display text-xl font-semibold text-indigo-600 sm:text-2xl dark:text-indigo-400"
            >
              <span>{typedRole}</span>
              <span
                aria-hidden="true"
                className="animate-caret ms-1 inline-block h-[1.05em] w-[2px] translate-y-[2px] bg-indigo-500 dark:bg-indigo-400"
              />
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[1.05rem] dark:text-slate-300">
              {t('hero.summary')}
            </p>

            {/* CTA row: one dominant primary CTA + understated secondary controls */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-indigo-500 whitespace-nowrap shrink-0"
              >
                <span>{t('hero.ctaProjects')}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </a>

              <a
                href={cv.href}
                download={cv.downloadName}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700/90 dark:bg-slate-900/65 dark:text-slate-100 dark:hover:border-indigo-500/70 dark:hover:text-indigo-300 whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t('hero.ctaCv')}</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center px-4 py-3 text-sm font-semibold text-slate-700 underline-offset-4 transition-colors duration-150 hover:text-indigo-600 hover:underline dark:text-slate-300 dark:hover:text-indigo-400 whitespace-nowrap shrink-0"
              >
                {t('hero.ctaContact')}
              </a>
            </div>

            {/* Social icon links */}
            <div className="mt-8 flex items-center gap-2.5">
              <a
                href={OWNER.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('hero.socialGithub')}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white/75 text-slate-700 transition-colors duration-150 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/65 dark:text-slate-300 dark:hover:border-indigo-500/70 dark:hover:text-indigo-400"
              >
                <GithubIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href={OWNER.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('hero.socialLinkedin')}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white/75 text-slate-700 transition-colors duration-150 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/65 dark:text-slate-300 dark:hover:border-indigo-500/70 dark:hover:text-indigo-400"
              >
                <LinkedinIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href={`mailto:${OWNER.email}`}
                aria-label={t('hero.socialEmail')}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white/75 text-slate-700 transition-colors duration-150 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/65 dark:text-slate-300 dark:hover:border-indigo-500/70 dark:hover:text-indigo-400"
              >
                <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Circular portrait column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative">
              {/* Restrained ambient indigo/violet depth glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full bg-gradient-to-tr from-indigo-500/20 via-violet-500/15 to-transparent blur-2xl dark:from-indigo-500/25 dark:via-violet-500/20"
              />
              {/* Outer glass frame */}
              <div className="glass-surface relative rounded-full p-3 sm:p-4">
                <div className="h-60 w-60 overflow-hidden rounded-full bg-slate-200 sm:h-76 sm:w-76 lg:h-[348px] lg:w-[348px] dark:bg-slate-900">
                  <SafeImage
                    src={OWNER.profilePhoto}
                    alt={t('hero.photoAlt')}
                    fallbackLabel="AO"
                    loading="eager"
                    fetchPriority="high"
                    className="h-full w-full object-cover object-[50%_18%]"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width factual counters strip below the split */}
        <motion.dl
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-slate-200/85 py-7 sm:mt-20 lg:grid-cols-4 dark:border-slate-800/85"
        >
          {HERO_STATS.map((stat) => (
            <div key={stat.key} className="text-start">
              <dt className="text-xs font-medium text-slate-500 sm:text-sm dark:text-slate-400">
                {t(`stats.${stat.key}Label`)}
              </dt>
              <dd className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                <AnimatedCounter target={stat.target} padTo={stat.padTo} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
