import { useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { EMAILJS_CONFIG, isEmailJsConfigured, OWNER } from '../data/portfolio';

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  submit?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const { t } = useTranslation();
  const [values, setValues] = useState<FormValues>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<'live' | 'demo' | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (next: FormValues): FormErrors => {
    const found: FormErrors = {};
    if (next.name.trim().length < 2) {
      found.name = t('contact.form.errors.nameRequired');
    }
    if (!EMAIL_PATTERN.test(next.email.trim())) {
      found.email = t('contact.form.errors.emailRequired');
    }
    if (next.message.trim().length < 10) {
      found.message = t('contact.form.errors.messageRequired');
    }
    return found;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field] || errors.submit) {
      setErrors((prev) => ({ ...prev, [field]: undefined, submit: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setErrors({});

    try {
      if (isEmailJsConfigured()) {
        await emailjs.send(
          EMAILJS_CONFIG.serviceId,
          EMAILJS_CONFIG.templateId,
          {
            from_name: values.name.trim(),
            from_email: values.email.trim(),
            message: values.message.trim(),
            to_email: OWNER.email,
          },
          { publicKey: EMAILJS_CONFIG.publicKey }
        );
        setSubmitted('live');
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 450));
        setSubmitted('demo');
      }
      setValues({ name: '', email: '', message: '' });
    } catch {
      setErrors({ submit: t('contact.form.errors.sendFailed') });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission is blocked
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Direct contact details */}
          <div className="text-start lg:col-span-5">
            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
              {t('contact.heading')}
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
            >
              {t('contact.title')}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t('contact.subtitle')}
            </p>

            <dl className="mt-10 divide-y divide-slate-200/85 border-y border-slate-200/85 dark:divide-slate-800/85 dark:border-slate-800/85">
              <div className="py-4">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t('contact.emailLabel')}
                </dt>
                <dd className="mt-1 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${OWNER.email}`}
                    dir="ltr"
                    className="truncate text-sm font-medium text-slate-900 transition-colors hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400"
                  >
                    {OWNER.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={t('contact.copyEmail')}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-400 hover:text-indigo-600 whitespace-nowrap shrink-0 dark:border-slate-800 dark:text-slate-300 dark:hover:border-indigo-500/70 dark:hover:text-indigo-400"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        <span>{t('contact.copied')}</span>
                      </>
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t('contact.phoneLabel')}
                </dt>
                <dd className="mt-1">
                  <a
                    href={OWNER.phoneHref}
                    dir="ltr"
                    className="font-mono text-sm font-medium text-slate-900 tabular-nums transition-colors hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400"
                  >
                    {OWNER.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t('contact.locationLabel')}
                </dt>
                <dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                  {t('owner.location')}
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t('contact.profilesLabel')}
                </dt>
                <dd className="mt-2 flex flex-wrap items-center gap-5">
                  <a
                    href={OWNER.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-slate-900 transition-colors hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
                  </a>
                  <a
                    href={OWNER.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-slate-900 transition-colors hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-7">
            <div className="glass-surface rounded-2xl p-7 text-start sm:p-9">
              {submitted ? (
                <div role="status" aria-live="polite" className="py-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600/12 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-slate-950 dark:text-white">
                    {t('contact.form.successTitle')}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                    {t('contact.form.successBody')}
                  </p>
                  {submitted === 'demo' && (
                    <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {t('contact.form.demoNotice')}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="mt-7 inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:text-slate-100 dark:hover:border-indigo-500/70 dark:hover:text-indigo-300"
                  >
                    {t('contact.form.sendAnother')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                      >
                        {t('contact.form.nameLabel')}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={(event) => handleChange('name', event.target.value)}
                        placeholder={t('contact.form.namePlaceholder')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-slate-300/90 bg-white/90 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:outline-none dark:border-slate-700/90 dark:bg-slate-950/60 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                      >
                        {t('contact.form.emailLabel')}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        dir="ltr"
                        value={values.email}
                        onChange={(event) => handleChange('email', event.target.value)}
                        placeholder={t('contact.form.emailPlaceholder')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-slate-300/90 bg-white/90 px-4 py-2.5 text-start text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:outline-none dark:border-slate-700/90 dark:bg-slate-950/60 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                    >
                      {t('contact.form.messageLabel')}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={values.message}
                      onChange={(event) => handleChange('message', event.target.value)}
                      placeholder={t('contact.form.messagePlaceholder')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="mt-2 block w-full resize-y rounded-xl border border-slate-300/90 bg-white/90 px-4 py-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:outline-none dark:border-slate-700/90 dark:bg-slate-950/60 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {errors.submit && (
                    <p
                      role="alert"
                      className="text-sm font-medium text-rose-600 dark:text-rose-400"
                    >
                      {errors.submit}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-indigo-600 px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-65 whitespace-nowrap"
                    >
                      {submitting ? t('contact.form.sending') : t('contact.form.submit')}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
