import { describe, expect, it } from 'vitest';
import { LOCALES } from '../i18n/locales';
import { VERBS, VERB_EXAMPLES, VERB_UI, VERBS_COPY } from '../reference/verbs-copy';

describe('japanese-verbs page data', () => {
  it('lists 50 unique verbs, each with group, te, negative, past and romaji', () => {
    expect(VERBS).toHaveLength(50);
    expect(new Set(VERBS.map((v) => v.jp)).size).toBe(50);
    for (const verb of VERBS) {
      expect([1, 2, 3]).toContain(verb.group);
      for (const form of [verb.jp, verb.romaji, verb.te, verb.teRomaji, verb.nai, verb.naiRomaji, verb.ta, verb.taRomaji]) {
        expect(form.length).toBeGreaterThan(0);
      }
      for (const locale of LOCALES) expect(verb.meaning[locale].length).toBeGreaterThan(0);
    }
  });

  it('keeps the two irregular verbs in group 3', () => {
    expect(VERBS.filter((v) => v.group === 3).map((v) => v.jp).sort()).toEqual(['する', '来る'].sort());
  });

  it('has native copy, table labels and a FAQ in every locale', () => {
    for (const locale of LOCALES) {
      const copy = VERBS_COPY[locale]['japanese-verbs'];
      expect(copy.title.length).toBeLessThanOrEqual(65);
      expect(copy.description.length).toBeLessThanOrEqual(170);
      expect(copy.sections).toHaveLength(3);
      expect(copy.faq.length).toBeGreaterThanOrEqual(3);
      expect(VERB_UI[locale].next.map((l) => l.path)).toEqual([
        'japanese-grammar',
        'jlpt-vocabulary',
        'japanese-flashcards',
        'japanese-translator',
      ]);
    }
  });

  it('breaks every example sentence down word by word, romaji and gloss included', () => {
    expect(VERB_EXAMPLES.length).toBeGreaterThanOrEqual(3);
    for (const example of VERB_EXAMPLES) {
      for (const locale of LOCALES) expect(example.translation[locale].length).toBeGreaterThan(0);
      for (const word of example.words) {
        expect(word.romaji.length).toBeGreaterThan(0);
        for (const locale of LOCALES) expect(word.gloss[locale].length).toBeGreaterThan(0);
      }
    }
  });
});
