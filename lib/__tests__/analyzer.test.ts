import { describe, expect, it } from 'vitest';
import { LOCALES } from '../i18n/locales';
import { ANALYZER_COPY, PARTICLES, SENTENCES, VERB } from '../reference/analyzer-copy';
import { analyzerMetadata } from '../reference/metadata';
import { detectDirection } from '../direction';

const JAPANESE = /[\u3040-\u30ff\u4e00-\u9fff]/;

describe('the sentence analyzer page', () => {
  it('fits its title and description in a search result', () => {
    for (const locale of LOCALES) {
      const title = (analyzerMetadata(locale).title as { absolute: string }).absolute;
      expect([...title].length, title).toBeLessThanOrEqual(62);
      expect([...ANALYZER_COPY[locale].description].length, locale).toBeLessThanOrEqual(160);
    }
  });

  it('explains every word of every sentence, in every language', () => {
    for (const locale of LOCALES) {
      const copy = ANALYZER_COPY[locale];
      for (const s of SENTENCES) {
        const c = copy.sentences[s.id];
        expect(c.words.length, `${locale} ${s.id}`).toBe(s.words.length);
        expect(s.open).toBeLessThan(s.words.length);
        const pieces = s.words.find((w) => w.parts)?.parts;
        expect(c.parts?.length).toBe(pieces?.length);
      }
      expect(copy.particles).toHaveLength(PARTICLES.length);
      expect(copy.verbParts).toHaveLength(VERB.parts.length);
      expect(copy.faq).toHaveLength(ANALYZER_COPY.en.faq.length);
    }
  });

  it('cuts verbs into pieces that add up to the verb', () => {
    for (const v of [VERB, ...SENTENCES.flatMap((s) => s.words)]) {
      if (!v.parts) continue;
      expect(v.parts.map((p) => p.ja).join('')).toBe(v.ja);
      expect(v.parts.map((p) => p.romaji).join('')).toBe(v.romaji);
    }
  });

  it('never leaves Japanese without its reading in the notes', () => {
    for (const locale of LOCALES) expect(JSON.stringify(ANALYZER_COPY[locale])).not.toMatch(JAPANESE);
  });

  it('sends its own kind of sentence from Japanese', () => {
    for (const s of SENTENCES) expect(detectDirection(s.words.map((w) => w.ja).join(''))).toBe('from_ja');
  });
});
