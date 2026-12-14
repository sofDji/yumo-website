import { describe, expect, it } from 'vitest';
import { HOME_COPY } from '../home-copy';
import { LOCALES } from '../i18n/locales';

// components/sections/HowItWorks.tsx binds each step to its picture by
// position: four steps, four pictures, numbered 01 to 04 on the page.
describe('home copy', () => {
  it('has the four steps the section illustrates, in every language', () => {
    for (const locale of LOCALES) {
      expect(HOME_COPY[locale].how.steps, locale).toHaveLength(4);
    }
  });

  it('keeps its placeholders', () => {
    for (const locale of LOCALES) {
      expect(HOME_COPY[locale].how.quiz, locale).toContain('{word}');
      expect(HOME_COPY[locale].learn.lede, locale).toContain('{total}');
    }
  });
});
