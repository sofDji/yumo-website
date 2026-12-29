import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { redirectScript } from '../i18n/detect';
import { counterpartPath } from '../i18n/locales';
import { N5_WORDS } from '../jlpt/n5';
import { N5_KANJI } from '../jlpt/n5-kanji';
import {
  around,
  KANJI_ENTRIES,
  kanjiHref,
  kanjiPageMetadata,
  kanjiText,
  WORD_ENTRIES,
  wordHref,
  wordMetadata,
  wordsWith,
  wordText,
} from '../reference/n5-pages';
import { termGraph } from '../schema';
import { webAppStart } from '../web-app';

const LANGS = ['en', 'fr'] as const;
const HAN = /[㐀-鿿]/;

describe('the N5 word and kanji pages', () => {
  it('cover every N5 kanji and only words of the N5 list', () => {
    expect(KANJI_ENTRIES.map((k) => k.k)).toEqual(N5_KANJI.map((k) => k.k));
    for (const w of WORD_ENTRIES) expect(w.listed, w.kanji).toBeDefined();
    expect(WORD_ENTRIES.length).toBeGreaterThanOrEqual(100);
  });

  it('have one plain address each', () => {
    for (const list of [WORD_ENTRIES, KANJI_ENTRIES]) {
      const slugs = list.map((x) => x.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
      for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  it('name the meaning in the address of a word that sounds like another', () => {
    expect(WORD_ENTRIES.find((w) => w.kanji === '雨')!.slug).toBe('ame-rain');
    for (const w of WORD_ENTRIES) {
      const alike = N5_WORDS.filter((x) => x.romaji === w.listed.romaji).length > 1;
      if (alike) expect(w.slug, w.kanji).not.toBe(w.listed.romaji);
    }
  });

  it('draw every character with as many strokes as the kanji list counts', () => {
    for (const w of WORD_ENTRIES) {
      expect(w.chars.map((c) => c.c).sort()).toEqual([...new Set(w.kanji)].sort());
      for (const c of w.chars) expect(c.strokes.length, c.c).toBeGreaterThan(0);
    }
    for (const k of KANJI_ENTRIES) expect(k.strokes.length, k.k).toBe(k.listed.strokes);
  });

  it('write every reading in romaji too', () => {
    for (const k of KANJI_ENTRIES) {
      expect(k.on.length).toBe(k.listed.on.length);
      expect(k.kun.length).toBe(k.listed.kun.length);
      for (const r of [...k.on, ...k.kun]) expect(r, k.k).toMatch(/^[a-z]*(\([a-z]+\))?$/);
    }
  });

  it('have a note in both languages, whose Japanese is always read and translated', () => {
    for (const w of WORD_ENTRIES) {
      for (const l of LANGS) {
        expect(w.note[l].length, `${w.kanji} ${l}`).toBeGreaterThan(40);
        if (HAN.test(w.note[l])) expect(w.note[l], w.kanji).toMatch(/\([a-z' -]+\)/);
      }
    }
  });

  it('fit their title and description in a search result', () => {
    const all = LANGS.flatMap((l) => [...WORD_ENTRIES.map((w) => wordText(l, w)), ...KANJI_ENTRIES.map((k) => kanjiText(l, k))]);
    for (const { title, description } of all) {
      expect(title.length, title).toBeLessThanOrEqual(65);
      expect(description.length, description).toBeLessThanOrEqual(170);
      expect(title + description).not.toMatch(/[{}]|undefined/);
    }
    expect(new Set(all.map((x) => x.title)).size).toBe(all.length);
  });

  it('pair English and French only', () => {
    for (const m of [wordMetadata('fr', 'taberu'), kanjiPageMetadata('fr', 'eat')]) {
      expect(Object.keys(m.alternates!.languages!)).toEqual(['en', 'fr', 'x-default']);
    }
    expect(wordMetadata('fr', 'taberu').alternates!.canonical).toBe('/fr/jlpt/n5/taberu');
  });

  it('link a word or a kanji only in a language that has its page', () => {
    const eat = { kanji: '食べる', kana: 'たべる' };
    expect(wordHref('en', eat)).toBe('/jlpt/n5/taberu');
    expect(wordHref('de', eat)).toBeNull();
    expect(wordHref('fr', { kanji: 'ああ', kana: 'ああ' })).toBeNull();
    expect(kanjiHref('fr', '食')).toBe('/fr/jlpt/n5-kanji/eat');
    expect(kanjiHref('ko', '食')).toBeNull();
  });

  it('put related words that have a page first, and never the word itself', () => {
    const words = wordsWith('食', { kanji: '食べる', kana: 'たべる' });
    expect(words[0].kanji).toBe('食べ物');
    expect(words.map((w) => w.kanji)).not.toContain('食べる');
  });

  it('go round the list', () => {
    expect(around(['a', 'b', 'c'], 0)).toEqual(['c', 'b']);
    expect(around(['a', 'b', 'c'], 2)).toEqual(['b', 'a']);
  });

  it('send a language without the page to the list', () => {
    expect(counterpartPath('fr', 'jlpt/n5/taberu')).toBe('/fr/jlpt/n5/taberu');
    expect(counterpartPath('ko', 'jlpt/n5/taberu')).toBe('/ko/jlpt/n5');
    expect(counterpartPath('de', 'jlpt/n5-kanji/eat')).toBe('/de/jlpt/n5-kanji');
    expect(counterpartPath('de', 'jlpt/n5-kanji')).toBe('/de/jlpt/n5-kanji');
  });

  it('define their term with crumbs back to the list', () => {
    const graph = termGraph({
      locale: 'fr', path: '/fr/jlpt/n5/taberu', name: 'n', description: 'd',
      parent: { name: 'Vocabulaire', path: '/fr/jlpt/n5' },
      term: { name: '食べる', alternateName: ['taberu'], description: 'manger' },
    })['@graph'] as Record<string, unknown>[];
    expect(graph.find((n) => n['@type'] === 'DefinedTerm')).toMatchObject({ name: '食べる', inDefinedTermSet: { url: 'https://yumo.lol/fr/jlpt/n5' } });
    expect(graph.find((n) => n['@type'] === 'BreadcrumbList')!.itemListElement).toHaveLength(3);
  });

  it('start a sentence in the Translator without sending it', () => {
    const url = new URL(webAppStart('fr', '食べる', 'https://app.yumo.lol'));
    expect(url.searchParams.get('text')).toBe('食べる');
    expect(url.searchParams.get('lang')).toBe('fr');
    expect(url.hash).toBe('');
  });
});

describe('the arrival script on an N5 page', () => {
  const visit = (pathname: string, language: string) => {
    let to: string | null = null;
    runInNewContext(redirectScript(), {
      location: { pathname, search: '', hash: '', replace: (u: string) => (to = u) },
      localStorage: { getItem: () => null },
      navigator: { languages: [language], userAgent: 'Mozilla/5.0' },
      Intl: { DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone: 'UTC' }) }) },
    });
    return to;
  };
  it('takes a French visitor to the French page, and leaves the others', () => {
    expect(visit('/jlpt/n5/taberu', 'fr-FR')).toBe('/fr/jlpt/n5/taberu');
    expect(visit('/jlpt/n5-kanji/eat/', 'fr')).toBe('/fr/jlpt/n5-kanji/eat');
    expect(visit('/jlpt/n5/taberu', 'ko-KR')).toBeNull();
    expect(visit('/jlpt/n5/taberu', 'en-US')).toBeNull();
    expect(visit('/jlpt/n5', 'ko-KR')).toBe('/ko/jlpt/n5');
    expect(visit('/jlpt/n4', 'fr-FR')).toBeNull();
  });
});
