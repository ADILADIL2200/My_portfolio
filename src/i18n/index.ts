import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

import ar from '../locales/ar.json';
import en from '../locales/en.json';
import fr from '../locales/fr.json';

export const SUPPORTED_LANGUAGES = ['en', 'fr', 'ar'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const LANGUAGE_LABELS: Record<SupportedLanguage, { short: string; native: string }> = {
  en: { short: 'EN', native: 'English' },
  fr: { short: 'FR', native: 'Français' },
  ar: { short: 'AR', native: 'العربية' },
};

export function normalizeLanguage(lng?: string): SupportedLanguage {
  const short = (lng ?? 'en').toLowerCase().slice(0, 2);
  if (short === 'fr' || short === 'ar' || short === 'en') {
    return short;
  }
  return 'en';
}

export function applyDocumentLanguage(lng: SupportedLanguage): void {
  const root = document.documentElement;
  root.lang = lng;
  root.dir = lng === 'ar' ? 'rtl' : 'ltr';
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      fr: { translation: fr },
      ar: { translation: ar },
    },
    fallbackLng: 'en',
    supportedLngs: [...SUPPORTED_LANGUAGES],
    nonExplicitSupportedLngs: true,
    load: 'languageOnly',
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      lookupLocalStorage: 'portfolio_lang',
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false,
    },
  });

const initialLang = normalizeLanguage(i18n.resolvedLanguage || i18n.language);
applyDocumentLanguage(initialLang);

i18n.on('languageChanged', (lng) => {
  applyDocumentLanguage(normalizeLanguage(lng));
});

export default i18n;
