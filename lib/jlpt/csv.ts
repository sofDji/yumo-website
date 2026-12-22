import type { Locale } from '@/lib/i18n';
import { SITE_URL } from '@/lib/site';
import { N5_WORDS } from './n5';

// The N5 list as a file to keep: opens in any spreadsheet, and Anki (2.1.55 and
// later) imports it as cards straight away, reading the # header lines as its
// import settings. A list people can take with them is what other sites link to.

/** Served at /downloads/<this>, one file per site language. */
export function n5CsvName(locale: Locale): string {
  return `jlpt-n5-vocabulary-${locale}.csv`;
}

function cell(value: string): string {
  return /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

export function n5Csv(locale: Locale): string {
  const lines = [
    '#separator:Comma',
    '#html:false',
    // Names the columns for Anki and for anyone opening it in a spreadsheet,
    // without a header row Anki would import as a card.
    '#columns:Kanji,Kana,Romaji,Meaning',
    // The glosses are CC BY-SA, so the file carries its credit with it.
    `#JLPT N5 vocabulary, ${N5_WORDS.length} words, from ${SITE_URL}. Meanings derived from JMdict (EDRDG), CC BY-SA 4.0.`,
    ...N5_WORDS.map((w) => [w.kanji, w.kana, w.romaji, w.meaning[locale]].map(cell).join(',')),
  ];
  return lines.join('\n') + '\n';
}
