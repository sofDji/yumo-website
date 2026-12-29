export type Locale = 'en' | 'fr' | 'de' | 'es' | 'ko' | 'vi';

// The order the language menu lists them in: English first as the default,
// then the others in the order the app added them.
export const LOCALES: Locale[] = ['en', 'fr', 'de', 'es', 'ko', 'vi'];
export const DEFAULT_LOCALE: Locale = 'en';

/** localStorage key for the language picked in the menu. See lib/i18n/detect.ts. */
export const LOCALE_CHOICE_KEY = 'yumo-locale';

export const LOCALE_LABEL: Record<Locale, string> = {
  en: 'EN',
  fr: 'FR',
  de: 'DE',
  es: 'ES',
  ko: 'KO',
  vi: 'VI',
};

/** Each language named in itself, as the language menu lists it. */
export const LOCALE_NAME: Record<Locale, string> = {
  en: 'English',
  fr: 'Français',
  de: 'Deutsch',
  es: 'Español',
  ko: '한국어',
  vi: 'Tiếng Việt',
};

/** The word for Japanese, in each locale's own language (shown next to the sentence box). */
export const JAPANESE_NAME: Record<Locale, string> = {
  en: 'Japanese',
  fr: 'Japonais',
  de: 'Japanisch',
  es: 'Japonés',
  ko: '일본어',
  vi: 'Tiếng Nhật',
};

/** BCP 47 tag with region, for Intl number formatting and schema.org inLanguage. */
export const LOCALE_TAG: Record<Locale, string> = {
  en: 'en-US',
  fr: 'fr-FR',
  de: 'de-DE',
  es: 'es-ES',
  ko: 'ko-KR',
  vi: 'vi-VN',
};

// Privacy and terms exist in English only and are binding: translating them
// is a legal act, not a copy task, and the App Store listing cites the
// English URLs. The N5 word list is translated because the app carries every
// meaning in every language; N4 to N1 and the /jlpt hub are English only.
export const LOCALISED_ROUTES = [
  '',
  'support',
  'pricing',
  'jlpt/n5',
  'jlpt/n5-kanji',
  'hiragana',
  'katakana',
  'japanese-widget',
  'japanese-translator',
  'japanese-sentence-analyzer',
  'learn-japanese',
  'japanese-vocabulary',
  'japanese-flashcards',
  'japanese-for-beginners',
  'japanese-phrases',
  'japanese-numbers',
  'jlpt-vocabulary',
  'japanese-for-travel',
  'japanese-grammar',
  'japanese-verbs',
  'jlpt-preparation',
  'anime-japanese-phrases',
  'read-manga-in-japanese',
  'anime-to-learn-japanese',
  'english-to-japanese',
  'french-to-japanese',
  'german-to-japanese',
  'spanish-to-japanese',
  'korean-to-japanese',
  'vietnamese-to-japanese',
] as const;

export function localePath(locale: Locale, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  if (locale === 'en') return clean ? `/${clean}` : '/';
  return clean ? `/${locale}/${clean}` : `/${locale}`;
}

/** The languages the N5 word and kanji pages are written in. */
export const N5_PAGE_LOCALES = ['en', 'fr'] as const satisfies Locale[];
export type N5PageLocale = (typeof N5_PAGE_LOCALES)[number];

/** One word's or one kanji's page, as opposed to the list it belongs to. */
const N5_PAGE = /^(jlpt\/n5(?:-kanji)?)\/[^/]+$/;

/** The same page in another language, or the list above it where it has no version there. */
export function counterpartPath(locale: Locale, path: string): string {
  const list = path.match(N5_PAGE)?.[1];
  const translated = (N5_PAGE_LOCALES as readonly Locale[]).includes(locale);
  return localePath(locale, list && !translated ? list : path);
}

/** The formatter every count on a page goes through, so 7,972 reads 7 972 in French. */
export function numberFormat(locale: Locale): Intl.NumberFormat {
  return new Intl.NumberFormat(LOCALE_TAG[locale]);
}
