import { tr } from './translations/tr';
import { en } from './translations/en';
import { Language, TranslationDictionary } from './types';

export const translations: Record<Language, TranslationDictionary> = {
  tr,
  en,
};

export const DEFAULT_LANGUAGE: Language = 'tr';
export const LANGUAGE_STORAGE_KEY = 'mistikHane_language';

export function getStoredLanguage(): Language {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE;
  
  const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  if (stored === 'tr' || stored === 'en') {
    return stored;
  }
  
  return DEFAULT_LANGUAGE;
}

export function setStoredLanguage(language: Language): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
}

export function getTranslation(language: Language, key: string): string {
  const keys = key.split('.');
  let value: any = translations[language];
  
  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k];
    } else {
      // Fallback to Turkish if key not found
      value = translations.tr;
      for (const fallbackKey of keys) {
        if (value && typeof value === 'object' && fallbackKey in value) {
          value = value[fallbackKey];
        } else {
          return key; // Return key itself if not found
        }
      }
      break;
    }
  }
  
  return typeof value === 'string' ? value : key;
}

export * from './types';
export { tr, en };
