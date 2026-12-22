import type { Locale } from './i18n/locales';

/** What Yumo does, one Japanese verb each, in the order they fan out from left to right. */
export const HERO_CARDS = ['translate', 'understand', 'remember', 'practise', 'listen'] as const;
export type HeroCard = (typeof HERO_CARDS)[number];

/** The gradient behind a card, from public/hero/cards. */
export const heroCardImage = (card: HeroCard) => `/hero/cards/${card}.webp`;

/** The word on a card. The romaji is written as in the app: renshuu, not renshū. */
export const HERO_CARD_WORDS: Record<HeroCard, { kanji: string; kana: string; romaji: string }> = {
  translate: { kanji: '訳す', kana: 'やくす', romaji: 'yakusu' },
  understand: { kanji: '分かる', kana: 'わかる', romaji: 'wakaru' },
  remember: { kanji: '覚える', kana: 'おぼえる', romaji: 'oboeru' },
  practise: { kanji: '練習する', kana: 'れんしゅうする', romaji: 'renshuu suru' },
  listen: { kanji: '聞く', kana: 'きく', romaji: 'kiku' },
};

/** Its meaning and a short definition. Two lines at most on a side card, or
 *  the last one sinks into the bottom of the hero. */
export const HERO_CARD_COPY: Record<Locale, Record<HeroCard, { meaning: string; definition: string }>> = {
  en: {
    translate: { meaning: 'Translate', definition: 'Say a sentence in another language.' },
    understand: { meaning: 'Understand', definition: 'Grasp what each word means.' },
    remember: { meaning: 'Remember', definition: 'Keep a word in mind for good.' },
    practise: { meaning: 'Practise', definition: 'Do it again and again to improve.' },
    listen: { meaning: 'Listen', definition: 'Pay attention to every word.' },
  },
  fr: {
    translate: { meaning: 'Traduire', definition: 'Dire une phrase dans une autre langue.' },
    understand: { meaning: 'Comprendre', definition: 'Saisir le sens de chaque mot.' },
    remember: { meaning: 'Retenir', definition: 'Garder un mot en mémoire, pour de bon.' },
    practise: { meaning: 'Pratiquer', definition: 'S’exercer encore et encore pour progresser.' },
    listen: { meaning: 'Écouter', definition: 'Tendre l’oreille à chaque mot.' },
  },
  de: {
    translate: { meaning: 'Übersetzen', definition: 'Etwas in einer anderen Sprache sagen.' },
    understand: { meaning: 'Verstehen', definition: 'Den Sinn jedes Wortes erfassen.' },
    remember: { meaning: 'Behalten', definition: 'Sich ein Wort dauerhaft merken.' },
    practise: { meaning: 'Üben', definition: 'Wiederholen, um besser zu werden.' },
    listen: { meaning: 'Anhören', definition: 'Auf jedes Wort genau achten.' },
  },
  es: {
    translate: { meaning: 'Traducir', definition: 'Decir una frase en otro idioma.' },
    understand: { meaning: 'Entender', definition: 'Captar el sentido de cada palabra.' },
    remember: { meaning: 'Recordar', definition: 'Guardar una palabra en la memoria.' },
    practise: { meaning: 'Practicar', definition: 'Repetir una y otra vez para mejorar.' },
    listen: { meaning: 'Escuchar', definition: 'Prestar atención a cada palabra.' },
  },
  ko: {
    translate: { meaning: '번역하다', definition: '문장을 다른 언어로 옮기는 것.' },
    understand: { meaning: '이해하다', definition: '단어 하나하나의 뜻을 아는 것.' },
    remember: { meaning: '기억하다', definition: '단어를 오래 기억해 두는 것.' },
    practise: { meaning: '연습하다', definition: '잘할 때까지 되풀이하는 것.' },
    listen: { meaning: '듣다', definition: '모든 단어에 귀 기울이는 것.' },
  },
  vi: {
    translate: { meaning: 'Dịch', definition: 'Nói một câu bằng ngôn ngữ khác.' },
    understand: { meaning: 'Hiểu', definition: 'Nắm được nghĩa của từng từ.' },
    remember: { meaning: 'Ghi nhớ', definition: 'Giữ một từ thật lâu trong trí nhớ.' },
    practise: { meaning: 'Luyện tập', definition: 'Làm đi làm lại để tiến bộ hơn.' },
    listen: { meaning: 'Nghe', definition: 'Chú ý lắng nghe từng từ.' },
  },
};
