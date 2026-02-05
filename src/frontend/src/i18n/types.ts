export type Language = 'tr' | 'en';

export interface TranslationDictionary {
  [key: string]: string | TranslationDictionary;
}

export interface I18nContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}
