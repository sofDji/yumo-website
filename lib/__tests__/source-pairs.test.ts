import { describe, expect, it } from 'vitest';
import { LOCALES } from '../i18n/locales';
import { SOURCE_EXAMPLES, SOURCE_SLUGS, sourcePair } from '../reference/source-pairs';

describe('source-language pages', () => {
  it('has three examples per page, with a note for each', () => {
    for (const slug of SOURCE_SLUGS) {
      expect(SOURCE_EXAMPLES[slug]).toHaveLength(3);
      for (const locale of LOCALES) {
        const pair = sourcePair(locale, slug);
        expect(pair.examples).toHaveLength(3);
        for (const ex of pair.examples) expect(ex.note.length).toBeGreaterThan(0);
      }
    }
  });

  it('has a FAQ of at least four questions in every locale', () => {
    for (const locale of LOCALES) {
      for (const slug of SOURCE_SLUGS) {
        expect(sourcePair(locale, slug).faq.length).toBeGreaterThanOrEqual(4);
      }
    }
  });

  it('keeps titles and descriptions within search-result length', () => {
    for (const locale of LOCALES) {
      for (const slug of SOURCE_SLUGS) {
        const pair = sourcePair(locale, slug);
        expect(pair.description.length, `${locale} ${slug} description`).toBeLessThanOrEqual(160);
        expect(pair.title.length, `${locale} ${slug} title`).toBeLessThanOrEqual(60);
      }
    }
  });

  it('fills every placeholder except {free}, which the page fills', () => {
    for (const locale of LOCALES) {
      for (const slug of SOURCE_SLUGS) {
        const pair = sourcePair(locale, slug);
        const texts = [pair.title, pair.description, pair.h1, pair.lede, pair.examplesTitle, pair.faqTitle, ...pair.faq.map((f) => f.q)];
        for (const text of texts) expect(text).not.toMatch(/\{(?!free\})\w+\}/);
      }
    }
  });

  it('gives every example Japanese text and a reading', () => {
    for (const slug of SOURCE_SLUGS) {
      for (const example of SOURCE_EXAMPLES[slug]) {
        expect(example.ja).toMatch(/[\u3040-\u30ff\u4e00-\u9faf]/);
        expect(example.romaji.length).toBeGreaterThan(0);
      }
    }
  });
});
