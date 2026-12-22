import type { Locale } from './i18n/locales';

/** What Yumo does, one card each, in the order they fan out from left to right. */
export const HERO_CARDS = ['translate', 'understand', 'remember', 'practise', 'listen'] as const;
export type HeroCard = (typeof HERO_CARDS)[number];

/**
 * The picture on a card, from public/hero/cards. They hold Japanese only, so
 * all languages share them, except the iPhone: its date and the meaning in the
 * widget are the reader's own.
 */
export const heroCardImage = (card: HeroCard, locale: Locale) =>
  `/hero/cards/${card === 'remember' ? `remember-${locale}` : card}.webp`;

export const HERO_CARD_COPY: Record<Locale, Record<HeroCard, { title: string; sub: string }>> = {
  en: {
    translate: { title: 'Translate', sub: 'your sentence' },
    understand: { title: 'Understand', sub: 'word by word' },
    remember: { title: 'Remember', sub: 'on your screen' },
    practise: { title: 'Practise', sub: 'with a quiz' },
    listen: { title: 'Listen', sub: 'to every word' },
  },
  fr: {
    translate: { title: 'Traduire', sub: 'votre phrase' },
    understand: { title: 'Comprendre', sub: 'mot à mot' },
    remember: { title: 'Retenir', sub: 'sur votre écran' },
    practise: { title: 'Pratiquer', sub: 'avec un quiz' },
    listen: { title: 'Écouter', sub: 'chaque mot' },
  },
  de: {
    translate: { title: 'Übersetzen', sub: 'deinen Satz' },
    understand: { title: 'Verstehen', sub: 'Wort für Wort' },
    remember: { title: 'Behalten', sub: 'auf deinem Bildschirm' },
    practise: { title: 'Üben', sub: 'mit einem Quiz' },
    listen: { title: 'Anhören', sub: 'jedes Wort' },
  },
  es: {
    translate: { title: 'Traducir', sub: 'tu frase' },
    understand: { title: 'Entender', sub: 'palabra por palabra' },
    remember: { title: 'Recordar', sub: 'en tu pantalla' },
    practise: { title: 'Practicar', sub: 'con un quiz' },
    listen: { title: 'Escuchar', sub: 'cada palabra' },
  },
  ko: {
    translate: { title: '번역하기', sub: '내 문장을' },
    understand: { title: '이해하기', sub: '단어 하나하나' },
    remember: { title: '기억하기', sub: '내 화면에서' },
    practise: { title: '연습하기', sub: '퀴즈로' },
    listen: { title: '듣기', sub: '모든 단어를' },
  },
  vi: {
    translate: { title: 'Dịch', sub: 'câu của bạn' },
    understand: { title: 'Hiểu', sub: 'từng từ một' },
    remember: { title: 'Ghi nhớ', sub: 'trên màn hình của bạn' },
    practise: { title: 'Luyện tập', sub: 'với câu đố' },
    listen: { title: 'Nghe', sub: 'từng từ' },
  },
};
