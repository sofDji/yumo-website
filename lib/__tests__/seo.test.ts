import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { getDictionary } from '../i18n';
import { LOCALES, LOCALE_TAG } from '../i18n/locales';
import robots from '../../app/robots';
import sitemap from '../../app/sitemap';
import { GET } from '../../app/sitemap.txt/route';
import { N5_WORDS } from '../jlpt/n5';
import { faqItems } from '../faq';
import { SHARE_IMAGES, TRANSLATOR_IMAGES, appBannerMetadata, shareMetadata } from '../metadata';
import { ROUTES } from '../routes';
import { totalWordsLabel, WORD_COUNTS } from '../tokens';
import { homeGraph, jlptGraph, pageGraph } from '../schema';
import { fill, numberFormat } from '../i18n';
import { N5_COPY, PREVIEW_COPY } from '../jlpt/copy';
import { LEVEL_LISTS } from '../jlpt/levels';
import { STORE_PRICES } from '../app-store-prices';
import { N5_KANJI } from '../jlpt/n5-kanji';
import { N5_PAGE_KANJI, N5_PAGE_WORDS } from '../jlpt/n5-pages';
import { PRICING_COPY, pricingFaq } from '../pricing-copy';
import { KANA_COPY } from '../reference/kana-copy';
import { KANJI_COPY } from '../reference/kanji-copy';
import { WIDGET_COPY } from '../reference/widget-copy';
import { kanaMetadata, kanjiMetadata, translatorMetadata, widgetMetadata } from '../reference/metadata';
import { TRANSLATOR_COPY } from '../reference/translator-copy';
import { EXAMPLES, TONES } from '../reference/translator-ja';
import {
  APP_STORE_ID,
  APP_STORE_URL,
  PLAY_STORE_URL,
  PRICE_CURRENCY,
  PRO_PRICE,
  PRO_PRICE_LABEL,
  SITE_URL,
  SOCIAL,
  SUPPORT_EMAIL,
  storeState,
  storeUrls,
  WEB_APP_URL,
} from '../site';

type Node = Record<string, unknown>;

// Any of the graph builders — home, inner page, JLPT — each of which returns
// its own literal node union, so the helpers accept the shape they share.
type Graph = { '@graph': readonly unknown[] };

function nodes(graph: Graph): Node[] {
  return graph['@graph'] as Node[];
}

function ofType(graph: Graph, type: string): Node {
  const found = nodes(graph).find((n) => n['@type'] === type);
  if (!found) throw new Error(`no ${type} node in graph`);
  return found;
}

describe('site URL', () => {
  // The bug this file exists to prevent: every canonical, hreflang and og:url
  // on the site is built from SITE_URL, so pointing it at a *.vercel.app alias
  // silently tells Google the real site lives somewhere else.
  it('is the apex domain, not a Vercel alias', () => {
    expect(SITE_URL).toBe('https://yumo.lol');
    expect(SITE_URL).not.toMatch(/vercel\.app/);
  });

  it('has no trailing slash, so metadataBase can join paths', () => {
    expect(SITE_URL.endsWith('/')).toBe(false);
  });
});

describe('routes', () => {
  it('covers every page the site builds', () => {
    expect(ROUTES.map((r) => r.path).sort()).toEqual(
      [
        '',
        '/fr',
        '/de',
        '/es',
        '/ko',
        '/vi',
        '/support',
        '/fr/support',
        '/de/support',
        '/es/support',
        '/ko/support',
        '/vi/support',
        '/jlpt',
        ...['pricing', 'japanese-widget', 'japanese-translator', 'japanese-sentence-analyzer', 'hiragana', 'katakana', 'jlpt/n5-kanji', 'learn-japanese', 'japanese-vocabulary', 'japanese-flashcards', 'japanese-for-beginners', 'japanese-phrases', 'japanese-numbers', 'jlpt-vocabulary', 'japanese-for-travel', 'japanese-grammar', 'japanese-verbs', 'jlpt-preparation', 'anime-japanese-phrases', 'read-manga-in-japanese', 'anime-to-learn-japanese', 'english-to-japanese', 'french-to-japanese', 'german-to-japanese', 'spanish-to-japanese', 'korean-to-japanese', 'vietnamese-to-japanese'].flatMap((page) => [
          `/${page}`,
          ...['fr', 'de', 'es', 'ko', 'vi'].map((l) => `/${l}/${page}`),
        ]),
        '/jlpt/n5',
        '/fr/jlpt/n5',
        '/de/jlpt/n5',
        '/es/jlpt/n5',
        '/ko/jlpt/n5',
        '/vi/jlpt/n5',
        // One page per common N5 word and per N5 kanji, in the two languages they are written in.
        ...[...N5_PAGE_WORDS.map((w) => `/jlpt/n5/${w.slug}`), ...N5_PAGE_KANJI.map((k) => `/jlpt/n5-kanji/${k.slug}`)].flatMap((page) => [page, `/fr${page}`]),
        '/jlpt/n4',
        '/jlpt/n3',
        '/jlpt/n2',
        '/jlpt/n1',
        '/privacy',
        '/terms',
      ].sort(),
    );
  });

  it('has no duplicate paths', () => {
    const paths = ROUTES.map((r) => r.path);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it('pairs hreflang reciprocally', () => {
    // A page naming its twin without the twin naming it back is a broken pair,
    // and Google discards both sides rather than guessing.
    for (const route of ROUTES) {
      for (const path of Object.values(route.alternates)) {
        const twin = ROUTES.find((r) => r.path === path);
        expect(twin, `${route.path} points at ${path}, which is not a route`).toBeDefined();
        expect(twin!.alternates).toEqual(route.alternates);
      }
    }
  });

  it('only claims alternates that are real routes', () => {
    const known = new Set(ROUTES.map((r) => r.path));
    for (const route of ROUTES) {
      for (const path of Object.values(route.alternates)) {
        expect(known.has(path)).toBe(true);
      }
    }
  });
});

describe('the pricing page', () => {
  it('answers the questions about money, in every language', () => {
    expect(pricingFaq('en', getDictionary('en').faq).map((item) => item.q)).toEqual([
      'Is Yumo free?',
      'How much does Yumo Pro cost?',
      'Is Yumo Pro a subscription?',
      'How many translations are free?',
      'Do I need an account?',
      'How do I get a refund?',
    ]);
    for (const locale of LOCALES) {
      const faq = pricingFaq(locale, getDictionary(locale).faq);
      expect(faq[1].a).toContain(PRO_PRICE_LABEL);
      expect(faq[5].a).toContain('reportaproblem.apple.com');
      for (const item of faq) expect(item.a).not.toMatch(/\{\w+\}/);
    }
  });

  it('fits its title and description in a search result', () => {
    for (const locale of LOCALES) {
      expect(PRICING_COPY[locale].title.length).toBeLessThanOrEqual(60);
      expect(PRICING_COPY[locale].description.length).toBeLessThanOrEqual(160);
    }
  });
});

describe('sitemap', () => {
  const entries = sitemap();

  it('lists every route', () => {
    expect(entries.map((e) => e.url).sort()).toEqual(
      ROUTES.map((r) => `${SITE_URL}${r.path}`).sort(),
    );
  });

  it('carries no alternates, which would break XSD element order', () => {
    // Next emits hreflang as <xhtml:link> directly after <loc>, but the
    // sitemap schema allows foreign-namespace elements only after <priority>.
    // The resulting file fails validation on the <lastmod> that follows, and
    // Search Console rejects it with "Sitemap could not be read". hreflang
    // lives in each page's <head> instead, which Google treats as equivalent.
    for (const entry of entries) {
      expect(entry).not.toHaveProperty('alternates');
    }
  });

  it('emits the fields the schema expects, in the order it expects them', () => {
    for (const entry of entries) {
      expect(Object.keys(entry)).toEqual(['url', 'lastModified', 'changeFrequency', 'priority']);
    }
  });
});

describe('text sitemap', () => {
  it('lists exactly the routes of the XML sitemap, one URL per line', async () => {
    const body = await GET().text();
    expect(body.trim().split('\n').sort()).toEqual(sitemap().map((e) => e.url).sort());
  });

  it('is named in robots.txt next to the XML one', () => {
    expect([robots().sitemap].flat()).toEqual([`${SITE_URL}/sitemap.xml`, `${SITE_URL}/sitemap.txt`]);
  });
});

describe('home JSON-LD', () => {
  const graphs = Object.fromEntries(
    LOCALES.map((l) => [l, homeGraph(l, getDictionary(l))]),
  ) as Record<(typeof LOCALES)[number], ReturnType<typeof homeGraph>>;

  it('declares the four entity types answer engines read', () => {
    for (const graph of Object.values(graphs)) {
      const types = nodes(graph).map((n) => n['@type']);
      expect(types).toEqual(
        expect.arrayContaining(['Organization', 'WebSite', 'MobileApplication', 'FAQPage']),
      );
    }
  });

  it('quotes the same price the pricing card renders', () => {
    const offers = ofType(graphs.en, 'MobileApplication').offers as Node[];
    const pro = offers.find((o) => o.price !== '0')!;
    expect(pro.price).toBe(PRO_PRICE);
    expect(pro.priceCurrency).toBe(PRICE_CURRENCY);
    // Structured data disagreeing with the visible page is treated as
    // misleading markup, so the label and the machine-readable value must
    // describe one number.
    expect(PRO_PRICE_LABEL).toContain(PRO_PRICE);
  });

  it('never invents a rating', () => {
    // The page shows no ratings, so the markup claims none. Review markup the
    // page does not back up is the one structured-data offence that reliably
    // earns a manual action.
    const json = JSON.stringify(graphs.en);
    expect(json).not.toContain('aggregateRating');
    expect(json).not.toContain('reviewCount');
  });

  it('links exactly the stores the app is on', () => {
    const app = ofType(graphs.en, 'MobileApplication');
    if (storeState() === 'coming-soon') {
      expect(app.downloadUrl).toBeUndefined();
    } else {
      expect(app.downloadUrl).toEqual(storeUrls());
    }
  });

  it('claims only the platforms a visitor can install on today', () => {
    const os = ofType(graphs.en, 'MobileApplication').operatingSystem as string;
    expect(os.includes('iOS')).toBe(APP_STORE_URL !== '' || storeState() === 'coming-soon');
    expect(os.includes('Android')).toBe(PLAY_STORE_URL !== '' || storeState() === 'coming-soon');
  });

  it('carries every FAQ answer as plain text', () => {
    for (const [locale, graph] of Object.entries(graphs)) {
      const faq = ofType(graph, 'FAQPage');
      const questions = faq.mainEntity as Node[];
      const dict = getDictionary(locale as (typeof LOCALES)[number]);
      // One more once the web app is out: "Can I use Yumo on a computer?".
      expect(questions).toHaveLength(dict.faq.items.length + (WEB_APP_URL === '' ? 0 : 1));

      for (const q of questions) {
        const text = (q.acceptedAnswer as Node).text as string;
        expect(text.length).toBeGreaterThan(0);
        // The dictionaries carry HTML entities because the FAQ renders through
        // dangerouslySetInnerHTML; inside a script block nothing decodes them.
        expect(text).not.toMatch(/&[a-z]+;/);
        expect(text).not.toMatch(/<[^>]+>/);
        // Answers carry {total} and {price}; one left raw is a claim with a hole in it.
        expect(text).not.toMatch(/\{\w+\}/);
      }
    }
  });

  it('opens the FAQ by saying what Yumo is, with the real figures', () => {
    // The definition answer engines lift. Its numbers come from the same
    // constants the pricing card renders, so the two cannot disagree.
    for (const [locale, graph] of Object.entries(graphs) as [keyof typeof LOCALE_TAG, Graph][]) {
      const first = (ofType(graph, 'FAQPage').mainEntity as Node[])[0];
      const text = (first.acceptedAnswer as Node).text as string;
      // "Yumo is", "Yumo est", "Yumo는" — the product named first, whatever
      // the grammar attaches to it.
      expect(text.startsWith('Yumo')).toBe(true);
      expect(text).toContain(PRO_PRICE_LABEL);
      expect(text).toContain(totalWordsLabel(new Intl.NumberFormat(LOCALE_TAG[locale])));
    }
  });

  it('ties the organization to exactly the profiles and store listings the page links', () => {
    const org = ofType(graphs.en, 'Organization');
    expect(org.sameAs).toEqual([...Object.values(SOCIAL).map((p) => p.url), ...storeUrls()]);
    for (const url of org.sameAs as string[]) {
      expect(url).toMatch(/^https:\/\//);
    }
  });

  it('names the support address as the contact point', () => {
    const org = ofType(graphs.en, 'Organization');
    expect((org.contactPoint as Node).email).toBe(SUPPORT_EMAIL);
  });

  it('uses no property schema.org does not define on an application', () => {
    // numberOfItems belongs to ItemList; on MobileApplication validators flag it.
    expect(ofType(graphs.en, 'MobileApplication')).not.toHaveProperty('numberOfItems');
  });

  it('anchors every node under the real domain', () => {
    for (const graph of Object.values(graphs)) {
      for (const node of nodes(graph)) {
        const id = node['@id'];
        if (typeof id === 'string') expect(id.startsWith(SITE_URL)).toBe(true);
      }
    }
  });
});

describe('inner page JSON-LD', () => {
  const graph = pageGraph({
    locale: 'en',
    path: '/support',
    name: 'Support',
    description: 'Help with the Yumo widget.',
  });

  it('breadcrumbs back to the locale home', () => {
    const crumb = ofType(graph, 'BreadcrumbList');
    const items = crumb.itemListElement as Node[];
    expect(items).toHaveLength(2);
    expect(items[0].item).toBe(`${SITE_URL}/`);
    expect(items[1].name).toBe('Support');
  });

  it('sends a French page to the French home', () => {
    const fr = pageGraph({
      locale: 'fr',
      path: '/fr/support',
      name: 'Assistance',
      description: 'Aide.',
    });
    const items = ofType(fr, 'BreadcrumbList').itemListElement as Node[];
    expect(items[0].item).toBe(`${SITE_URL}/fr`);
  });
});

describe('robots.txt', () => {
  it('never blocks the CSS, JS and fonts Google renders pages with', () => {
    // Googlebot renders before indexing. Disallowing /_next/ hid every
    // stylesheet and font from it, so the site was judged unstyled.
    const rules = [robots().rules].flat();
    for (const rule of rules) {
      const disallowed = [rule.disallow ?? []].flat();
      expect(disallowed.some((p) => '/_next/static/css/x.css'.startsWith(p))).toBe(false);
    }
  });
});

describe('share cards', () => {
  it('ship every image they point at', () => {
    for (const image of [...Object.values(SHARE_IMAGES), ...Object.values(TRANSLATOR_IMAGES)]) {
      expect(existsSync(`public${image.url}`), image.url).toBe(true);
    }
  });

  it('carry an image, the site name and the X account on every page', () => {
    const tags = shareMetadata({ locale: 'fr', path: '/fr/support', title: 'T', description: 'D' });
    const og = tags.openGraph as Record<string, unknown>;
    expect(og.siteName).toBe('Yumo');
    expect(og.images).toEqual([expect.objectContaining({ url: SHARE_IMAGES.fr.url, width: 1200 })]);
    expect(tags.twitter).toMatchObject({
      card: 'summary_large_image',
    });
  });

  it('quote the N5 word count the page itself quotes', () => {
    // scripts/build-og.mjs is plain JS and cannot import the word list, so
    // the number on the card is typed out; this is what catches it drifting.
    const script = readFileSync('scripts/build-og.mjs', 'utf8');
    expect(script).toContain(`All ${N5_WORDS.length} words`);
  });
});

describe('the Translator (app 1.4.1)', () => {
  it('quotes Pro+ in the markup at the US storefront price', () => {
    const offers = ofType(homeGraph('en', getDictionary('en')), 'MobileApplication').offers as Node[];
    const subs = offers.filter((o) => o.category === 'subscription');
    expect(subs.map((o) => o.price)).toEqual(['4.99', '49.90']);
    expect(subs.every((o) => o.priceCurrency === 'USD')).toBe(true);
  });

  it('reads Pro+ and the credit packs for every storefront Yumo Pro has', () => {
    const countries = Object.keys(STORE_PRICES.pro).sort();
    for (const product of Object.keys(STORE_PRICES) as (keyof typeof STORE_PRICES)[]) {
      expect(Object.keys(STORE_PRICES[product]).sort(), product).toEqual(countries);
    }
    expect(STORE_PRICES.plusMonthly.FR).toEqual(['EUR', 5.99]);
    expect(STORE_PRICES.plusYearly.FR).toEqual(['EUR', 59.9]);
    expect(STORE_PRICES.credits10.FR).toEqual(['EUR', 1.49]);
  });

  it('no longer promises what the Translator made untrue', () => {
    // An account, an online service and a subscription now exist; a page
    // still saying otherwise contradicts the app and its App Store listing.
    for (const locale of LOCALES) {
      const dict = getDictionary(locale);
      const meta = `${dict.meta.description} ${dict.meta.ogDescription}`.toLowerCase();
      for (const claim of ['no account', 'fully offline', 'sans compte', 'kein konto', 'sin cuenta', '계정 없음', 'không cần tài khoản']) {
        expect(meta, `${locale} meta`).not.toContain(claim);
      }
      expect(dict.privacy.claims).toHaveLength(4);
    }
  });
});

describe('JLPT word lists', () => {
  it('fit their titles in a search result', () => {
    for (const locale of LOCALES) {
      const title = fill(N5_COPY[locale].title, { n: numberFormat(locale).format(N5_WORDS.length) });
      expect([...title].length, title).toBeLessThanOrEqual(60);
    }
    for (const level of ['n4', 'n3', 'n2', 'n1'] as const) {
      const title = fill(PREVIEW_COPY[level].title, { total: String(WORD_COUNTS[level]) });
      expect([...title].length, title).toBeLessThanOrEqual(60);
    }
  });

  it('give every N5 word a meaning in every site language', () => {
    for (const word of N5_WORDS) {
      for (const locale of LOCALES) expect(word.meaning[locale].length).toBeGreaterThan(0);
    }
  });

  it('show N4 to N1 as a sample, never the whole level', () => {
    for (const level of ['n4', 'n3', 'n2', 'n1'] as const) {
      const list = LEVEL_LISTS[level];
      expect(list.complete).toBe(false);
      expect(list.words.length).toBeGreaterThan(50);
      expect(list.words.length).toBeLessThanOrEqual(130);
    }
  });

  it('breadcrumb the English levels through the hub', () => {
    const graph = jlptGraph({
      path: '/jlpt/n4',
      name: 'N4',
      description: 'd',
      faq: [],
      parent: { name: 'JLPT', path: '/jlpt' },
    });
    const items = ofType(graph, 'BreadcrumbList').itemListElement as Node[];
    expect(items.map((i) => i.item)).toEqual([`${SITE_URL}/`, `${SITE_URL}/jlpt`, undefined]);
  });
});

describe('Smart App Banner', () => {
  it('names the web app as a free application of its own', () => {
    const app = ofType(homeGraph('en', getDictionary('en')), 'WebApplication');
    expect(app.url).toBe(WEB_APP_URL);
    expect((app.offers as Node).price).toBe('0');
  });

  it('offers the App Store listing to iPhone visitors', () => {
    // Safari turns this into the "Get" bar above the page. It must name the
    // listing the buttons link, or the bar and the buttons send people to
    // different apps.
    expect(appBannerMetadata()).toEqual(
      APP_STORE_ID === '' ? {} : { itunes: { appId: APP_STORE_ID } },
    );
  });
});

describe('Android FAQ answer', () => {
  function androidAnswer(locale: (typeof LOCALES)[number]) {
    const dict = getDictionary(locale);
    return faqItems(locale, dict.faq).find((item) => item.q.includes('Android'))!.a;
  }

  it('says Android is still to come until Play lists the app, and stops saying it after', () => {
    // "Does it work on Android? Yes" with no Play listing sends Android
    // visitors to search for an app they cannot find.
    for (const locale of LOCALES) {
      const soon = getDictionary(locale).faq.playSoon;
      expect(androidAnswer(locale).includes(soon)).toBe(PLAY_STORE_URL === '');
      expect(androidAnswer(locale)).toBe(androidAnswer(locale).trim());
    }
  });
});

describe('Yumo on the web, in the Android answer', () => {
  it('stays out of the answer until WEB_APP_URL is filled', () => {
    for (const locale of LOCALES) {
      const dict = getDictionary(locale);
      const android = faqItems(locale, dict.faq).find((item) => item.q.includes('Android'))!.a;
      const shown = WEB_APP_URL !== '' && PLAY_STORE_URL === '';
      expect(android.includes(fill(dict.faq.webApp, { url: WEB_APP_URL })), locale).toBe(shown);
      expect(android, locale).not.toMatch(/ {2}|\{/);
    }
  });

  it('reads as a whole sentence once the address is filled in', () => {
    for (const locale of LOCALES) {
      const sentence = fill(getDictionary(locale).faq.webApp, { url: 'https://example.com' });
      expect(sentence, locale).toContain('https://example.com');
      expect(sentence, locale).not.toContain('{');
    }
  });
});

describe('"What is Yumo?" answer', () => {
  it('names Android as available only once Play lists the app', () => {
    for (const locale of LOCALES) {
      const dict = getDictionary(locale);
      const first = faqItems(locale, dict.faq)[0].a;
      const expected = PLAY_STORE_URL === '' ? dict.faq.platformsSoon : dict.faq.platforms;
      expect(first.includes(expected), locale).toBe(true);
      expect(first.includes('{'), locale).toBe(false);
    }
  });
});

describe('home page titles', () => {
  it('fit a search result without truncating', () => {
    // Google cuts titles at roughly 600px, which is about 60 characters.
    for (const dict of LOCALES.map(getDictionary)) {
      expect([...dict.meta.title].length, dict.meta.title).toBeLessThanOrEqual(60);
    }
  });
});

describe('reference pages (kana, N5 kanji, widget)', () => {
  const keys = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

  it('has the same placeholders and shape in every locale', () => {
    const e = WIDGET_COPY.en;
    for (const locale of LOCALES) {
      const w = WIDGET_COPY[locale];
      expect(keys(w.intro), locale).toEqual(keys(e.intro));
      w.faq.forEach((item, i) => expect(keys(item.a), `${locale} faq ${i}`).toEqual(keys(e.faq[i].a)));
      w.glance.forEach(([, v], i) => expect(keys(v), `${locale} glance ${i}`).toEqual(keys(e.glance[i][1])));
      expect(w.faq.length).toBe(e.faq.length);
      expect(w.glance.length).toBe(e.glance.length);
      expect(w.compare.length).toBe(e.compare.length);
      expect(w.steps.length).toBe(e.steps.length);
      expect(keys(KANJI_COPY[locale].title)).toEqual(['n']);
      expect(KANA_COPY[locale].faq.hiragana.length).toBe(KANA_COPY.en.faq.hiragana.length);
      expect(KANA_COPY[locale].faq.katakana.length).toBe(KANA_COPY.en.faq.katakana.length);
    }
  });

  it('sends Android readers of the widget page to the web while Play has no listing', () => {
    for (const locale of LOCALES) {
      const answers = WIDGET_COPY[locale].faq.map((item) => item.a).join(' ');
      expect(answers.includes('app.yumo.lol'), locale).toBe(PLAY_STORE_URL === '');
    }
  });

  it('keeps every title short, with the brand last', () => {
    for (const locale of LOCALES) {
      for (const meta of [
        kanaMetadata(locale, 'hiragana'),
        kanaMetadata(locale, 'katakana'),
        kanjiMetadata(locale),
        widgetMetadata(locale),
        translatorMetadata(locale),
      ]) {
        const title = (meta.title as { absolute: string }).absolute;
        expect(title.length, title).toBeLessThanOrEqual(62);
        expect(title.endsWith('Yumo'), title).toBe(true);
        expect(String(meta.description).length, title).toBeLessThanOrEqual(160);
      }
    }
  });

  it('lists 79 N5 kanji, each with a reading, a meaning and an example', () => {
    expect(N5_KANJI).toHaveLength(79);
    expect(new Set(N5_KANJI.map((k) => k.k)).size).toBe(79);
    for (const k of N5_KANJI) {
      expect(k.on.length + k.kun.length, k.k).toBeGreaterThan(0);
      expect(k.example, k.k).not.toBeNull();
      for (const locale of LOCALES) expect(k.meaning[locale], `${k.k} ${locale}`).not.toBe('');
    }
  });

  it('ships llms.txt and pricing.md with the live prices', () => {
    const llms = readFileSync('public/llms.txt', 'utf8');
    const pricing = readFileSync('public/pricing.md', 'utf8');
    expect(llms.startsWith('# Yumo')).toBe(true);
    expect(pricing).toContain(`$${STORE_PRICES.pro.US[1]}`);
    expect(pricing).toContain(`$${STORE_PRICES.plusMonthly.US[1]}`);
    expect(llms).toContain(`US$${STORE_PRICES.pro.US[1]}`);
    expect(llms).toContain(`${WORD_COUNTS.n5} JLPT N5 words`);
  });
});

describe('the Translator page', () => {
  it('has a meaning for every word, in every locale', () => {
    for (const locale of LOCALES) {
      const copy = TRANSLATOR_COPY[locale];
      for (const example of EXAMPLES) {
        const c = copy.examples[example.id];
        expect(c.meanings.length, `${locale} ${example.id}`).toBe(example.tokens.length);
        const pieces = example.tokens.find((t) => t.pieces)?.pieces;
        expect(c.pieces?.length, `${locale} ${example.id} pieces`).toBe(pieces?.length);
        expect(Boolean(c.input), `${locale} ${example.id} input`).toBe(example.direction === 'to_ja');
        expect(Boolean(c.context), `${locale} ${example.id} context`).toBe(example.direction === 'from_ja');
      }
      expect(copy.faq.length).toBe(TRANSLATOR_COPY.en.faq.length);
      expect(copy.features.length).toBe(TRANSLATOR_COPY.en.features.length);
    }
  });

  it('spells each sentence out of its words', () => {
    for (const example of EXAMPLES) {
      expect(example.ja.startsWith(example.tokens.map((t) => t.ja).join('')), example.id).toBe(true);
      for (const token of example.tokens) {
        if (token.pieces) expect(token.pieces.join('')).toBe(token.ja);
      }
    }
    for (const tone of Object.values(TONES)) expect(tone.ja).toContain(tone.mark);
  });
});
