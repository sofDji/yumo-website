// The N5 word and kanji pages: their copy, their metadata, and how a word finds its page
// and its relatives. Kept apart from the components so tests can check it alone.
import type { Metadata } from 'next';
import { fill } from '../i18n';
import { localePath, type Locale, type N5PageLocale } from '../i18n/locales';
import { N5_WORDS } from '../jlpt/n5';
import { N5_KANJI, type N5Kanji } from '../jlpt/n5-kanji';
import { N5_PAGE_KANJI, N5_PAGE_WORDS, type N5PageKanji, type N5PageWord } from '../jlpt/n5-pages';
import type { JlptWord } from '../jlpt/types';
import { shareMetadata } from '../metadata';
import { n5KanjiPath, n5PageHreflang, n5WordPath } from '../routes';

interface Copy {
  word: { title: string; description: string; list: string };
  kanji: { title: string; description: string; list: string };
  pos: Record<N5PageWord['pos'], string>;
  listen: string;
  make: string;
  makeWith: string;
  strokes: string;
  stroke: string;
  kanjiKind: string;
  show: string;
  drawing: string;
  on: string;
  kun: string;
  order: string;
  sharing: string;
  using: string;
  seeKanji: string;
  pro: string;
  proSub: string;
  proCta: string;
  around: string;
  prevWord: string;
  nextWord: string;
  prevKanji: string;
  nextKanji: string;
}

// {w} the word, {r} its romaji, {m} its meaning, {n} a count.
export const N5_PAGES_COPY: Record<N5PageLocale, Copy> = {
  en: {
    word: {
      title: '{r} ({w}): meaning, reading and stroke order',
      description: '{w} ({r}) means “{m}” in Japanese. How to use it, how to write it stroke by stroke, and JLPT N5 words that go with it.',
      list: 'JLPT N5 vocabulary',
    },
    kanji: {
      title: '{w} kanji: meaning, readings and stroke order',
      description: 'The kanji {w} means “{m}”. Its on and kun readings in romaji, its {n} in order, and the JLPT N5 words written with it.',
      list: 'JLPT N5 kanji',
    },
    pos: { verb: 'Verb', noun: 'Noun', 'i-adjective': 'I-adjective', 'na-adjective': 'Na-adjective', pronoun: 'Pronoun' },
    listen: 'Listen',
    make: 'Make a sentence',
    makeWith: 'Make a sentence with {w} ({r}, {m})',
    strokes: '{n} strokes',
    stroke: '1 stroke',
    kanjiKind: 'Kanji, {n}, JLPT N5',
    show: 'Show me',
    drawing: '{w}, {n}',
    on: 'On readings',
    kun: 'Kun readings',
    order: 'Stroke order',
    sharing: 'Other N5 words with',
    using: 'N5 words with',
    seeKanji: 'See the kanji',
    pro: 'This word in sentences',
    proSub: 'With Yumo Pro',
    proCta: 'See',
    around: 'Before and after in the list',
    prevWord: 'Previous word',
    nextWord: 'Next word',
    prevKanji: 'Previous kanji',
    nextKanji: 'Next kanji',
  },
  fr: {
    word: {
      title: '{r} ({w}) : sens, lecture et ordre des traits',
      description: '{w} ({r}) veut dire « {m} » en japonais. Comment l’employer, l’écrire trait par trait, et des mots du JLPT N5 qui vont avec.',
      list: 'Vocabulaire JLPT N5',
    },
    kanji: {
      title: 'Kanji {w} : sens, lectures et ordre des traits',
      description: 'Le kanji {w} veut dire « {m} ». Ses lectures on et kun en romaji, ses {n} dans l’ordre et les mots du JLPT N5 qui l’utilisent.',
      list: 'Kanji du JLPT N5',
    },
    pos: { verb: 'Verbe', noun: 'Nom', 'i-adjective': 'Adjectif en -i', 'na-adjective': 'Adjectif en -na', pronoun: 'Pronom' },
    listen: 'Écouter',
    make: 'Faire une phrase',
    makeWith: 'Faire une phrase avec {w} ({r}, {m})',
    strokes: '{n} traits',
    stroke: '1 trait',
    kanjiKind: 'Kanji, {n}, JLPT N5',
    show: 'Voir le tracé',
    drawing: '{w}, {n}',
    on: 'Lectures on',
    kun: 'Lectures kun',
    order: 'L’ordre des traits',
    sharing: 'D’autres mots N5 avec',
    using: 'Les mots N5 avec',
    seeKanji: 'Voir le kanji',
    pro: 'Ce mot dans des phrases',
    proSub: 'Avec Yumo Pro',
    proCta: 'Voir',
    around: 'Avant et après dans la liste',
    prevWord: 'Mot précédent',
    nextWord: 'Mot suivant',
    prevKanji: 'Kanji précédent',
    nextKanji: 'Kanji suivant',
  },
};

export const strokeCount = (locale: N5PageLocale, n: number) =>
  n === 1 ? N5_PAGES_COPY[locale].stroke : fill(N5_PAGES_COPY[locale].strokes, { n: String(n) });

/** The list's gloss as a phrase: "cantine; réfectoire" reads "cantine, réfectoire". */
export const meaningOf = (word: JlptWord, locale: Locale) => word.meaning[locale].replace(/;\s*/g, ', ');

const key = (w: { kanji: string; kana: string }) => `${w.kanji}|${w.kana}`;
const LISTED = new Map(N5_WORDS.map((w) => [key(w), w]));
const WORD_SLUGS = new Map(N5_PAGE_WORDS.map((w) => [key(w), w.slug]));
const KANJI_SLUGS = new Map(N5_PAGE_KANJI.map((k) => [k.k, k.slug]));

const written = (locale: Locale): locale is N5PageLocale => locale in N5_PAGES_COPY;

/** Where a word of the N5 list has its own page, if it does in this language. */
export function wordHref(locale: Locale, word: { kanji: string; kana: string }): string | null {
  const slug = WORD_SLUGS.get(key(word));
  return slug && written(locale) ? localePath(locale, n5WordPath(slug)) : null;
}

export function kanjiHref(locale: Locale, k: string): string | null {
  const slug = KANJI_SLUGS.get(k);
  return slug && written(locale) ? localePath(locale, n5KanjiPath(slug)) : null;
}

export type WordEntry = N5PageWord & { listed: JlptWord };
export type KanjiEntry = N5PageKanji & { listed: N5Kanji };

export const WORD_ENTRIES: WordEntry[] = N5_PAGE_WORDS.map((w) => ({ ...w, listed: LISTED.get(key(w))! }));
export const KANJI_ENTRIES: KanjiEntry[] = N5_PAGE_KANJI.map((k) => ({ ...k, listed: N5_KANJI.find((x) => x.k === k.k)! }));

const MAX_WORDS = 12;

/** The N5 words written with a kanji: those with a page first, then in the list's order. */
export function wordsWith(k: string, except?: { kanji: string; kana: string }): JlptWord[] {
  const found = N5_WORDS.filter((w) => w.kanji.includes(k) && (!except || key(w) !== key(except)));
  return [...found.filter((w) => WORD_SLUGS.has(key(w))), ...found.filter((w) => !WORD_SLUGS.has(key(w)))].slice(0, MAX_WORDS);
}

/** What is before and after an entry; the list goes round, so no page is a dead end. */
export function around<T>(list: T[], at: number): [T, T] {
  return [list[(at + list.length - 1) % list.length], list[(at + 1) % list.length]];
}

function pageMetadata(locale: N5PageLocale, page: string, title: string, description: string): Metadata {
  const path = localePath(locale, page);
  const full = `${title} — Yumo`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path, languages: n5PageHreflang(page) },
    ...shareMetadata({ locale, path, title: full, description, type: 'article' }),
  };
}

/** The gloss without its asides, two senses at most: what a search result has room for. */
export const inShort = (meaning: string) => meaning.replace(/\s*\([^)]*\)/g, '').split(/,\s*/).filter(Boolean).slice(0, 2).join(', ');

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function wordText(locale: N5PageLocale, w: WordEntry) {
  const values = { w: w.kanji, r: w.listed.romaji.split('/')[0].trim(), m: inShort(meaningOf(w.listed, locale)) };
  const copy = N5_PAGES_COPY[locale].word;
  return { title: capital(fill(copy.title, values)), description: fill(copy.description, values) };
}

export function kanjiText(locale: N5PageLocale, k: KanjiEntry) {
  const values = { w: k.k, m: inShort(k.listed.meaning[locale]), n: strokeCount(locale, k.strokes.length) };
  const copy = N5_PAGES_COPY[locale].kanji;
  return { title: fill(copy.title, values), description: fill(copy.description, values) };
}

export function wordMetadata(locale: N5PageLocale, slug: string): Metadata {
  const { title, description } = wordText(locale, WORD_ENTRIES.find((w) => w.slug === slug)!);
  return pageMetadata(locale, n5WordPath(slug), title, description);
}

export function kanjiPageMetadata(locale: N5PageLocale, slug: string): Metadata {
  const { title, description } = kanjiText(locale, KANJI_ENTRIES.find((k) => k.slug === slug)!);
  return pageMetadata(locale, n5KanjiPath(slug), title, description);
}
