import type { Metadata } from 'next';
import { fill, localePath, numberFormat, type Locale } from '../i18n';
import type { LOCALISED_ROUTES } from '../i18n/locales';
import { N5_KANJI } from '../jlpt/n5-kanji';
import { TRANSLATOR_IMAGES, shareMetadata, type ShareImage } from '../metadata';
import { PRICING_COPY } from '../pricing-copy';
import { hreflang } from '../routes';
import { ANALYZER_COPY } from './analyzer-copy';
import { KANA_COPY, type Script } from './kana-copy';
import { KANJI_COPY } from './kanji-copy';
import { TRANSLATOR_COPY } from './translator-copy';
import { WIDGET_COPY } from './widget-copy';
import { LEARN_COPY, type LearnPageKey } from './learn-copy';
import { FREE_TRANSLATIONS } from '../site';
import { totalWordsLabel, WORD_COUNTS } from '../tokens';
import { sourcePair, type SourceSlug } from './source-pairs';

// Titles, descriptions and hreflang for the reference pages. Kept apart from
// the page components so tests can check them without rendering anything.

type Page = (typeof LOCALISED_ROUTES)[number];

function refMetadata(locale: Locale, page: Page, title: string, description: string, image?: ShareImage): Metadata {
  const path = localePath(locale, page);
  // The brand goes last: these pages answer a question first, and the support
  // pages showed that a brand-first title pulls brand searches away from home.
  const full = title.includes('Yumo') ? title : `${title} — Yumo`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path, languages: hreflang(page) },
    ...shareMetadata({ locale, path, title: full, description, image, type: 'article' }),
  };
}

export function kanaMetadata(locale: Locale, script: Script): Metadata {
  const copy = KANA_COPY[locale];
  return refMetadata(locale, script, copy.title[script], copy.description[script]);
}

export function kanjiValues(locale: Locale) {
  return { n: numberFormat(locale).format(N5_KANJI.length) };
}

export function kanjiMetadata(locale: Locale): Metadata {
  const copy = KANJI_COPY[locale];
  const values = kanjiValues(locale);
  return refMetadata(locale, 'jlpt/n5-kanji', fill(copy.title, values), fill(copy.description, values));
}

export function widgetMetadata(locale: Locale): Metadata {
  const copy = WIDGET_COPY[locale];
  return refMetadata(locale, 'japanese-widget', copy.title, copy.description);
}

export function pricingMetadata(locale: Locale): Metadata {
  const copy = PRICING_COPY[locale];
  return refMetadata(locale, 'pricing', copy.title, copy.description);
}

export function translatorMetadata(locale: Locale): Metadata {
  const copy = TRANSLATOR_COPY[locale];
  return refMetadata(locale, 'japanese-translator', copy.title, copy.description, TRANSLATOR_IMAGES[locale]);
}

export function analyzerMetadata(locale: Locale): Metadata {
  const copy = ANALYZER_COPY[locale];
  // Same card as the Translator: a sentence with every word explained.
  return refMetadata(locale, 'japanese-sentence-analyzer', copy.title, copy.description, TRANSLATOR_IMAGES[locale]);
}

export function learnMetadata(locale: Locale, page: LearnPageKey): Metadata {
  const copy = LEARN_COPY[locale][page];
  const nf = numberFormat(locale);
  const values = {
    n5: nf.format(WORD_COUNTS.n5),
    total: totalWordsLabel(nf),
    free: nf.format(FREE_TRANSLATIONS),
  };
  return refMetadata(locale, page, copy.title, fill(copy.description, values));
}

export function sourceMetadata(locale: Locale, page: SourceSlug): Metadata {
  const pair = sourcePair(locale, page);
  return refMetadata(locale, page, pair.title, pair.description, TRANSLATOR_IMAGES[locale]);
}
