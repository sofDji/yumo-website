// JSON-LD for the site: the entity graph search engines and AI answer engines
// read to work out what Yumo is, who makes it, what it costs, and what it
// answers.
//
// Every value here is derived from something the page already renders — the
// price from lib/site, the word count and the questions from the dictionaries. Nothing is written twice, because structured data that
// disagrees with the visible page is worse than none: Google treats it as
// misleading markup and can demote the whole domain for it.
//
// Deliberately absent: aggregateRating and review. The page shows no ratings,
// and review markup the page does not back up is the one structured-data
// offence that reliably earns a manual action.

import { STORE_PRICES } from './app-store-prices';
import { faqItems } from './faq';
import { LOCALE_TAG, localePath, type Dictionary, type Locale } from './i18n';
import {
  PRICE_CURRENCY,
  PRO_PRICE,
  SITE_URL,
  SOCIAL,
  STORE_TITLE,
  SUPPORT_EMAIL,
  storeState,
  TRANSLATOR_LIVE,
  WEB_APP_URL,
  storeUrls,
  type StoreState,
} from './site';
import { WEB_COPY } from './web-copy';

/** Stable @id anchors, so the nodes below can reference each other by URI. */
const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
const APP_ID = `${SITE_URL}/#app`;
const WEB_APP_ID = `${SITE_URL}/#web-app`;

/**
 * The dictionaries hold a couple of `&apos;` escapes because the FAQ renders
 * its answers through dangerouslySetInnerHTML. Inside a JSON-LD script block
 * there is no HTML parser to expand them, so they would reach Google as the
 * literal six characters. Decode the entities the dictionaries actually use.
 */
function toPlainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&apos;/g, '’')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .trim();
}

function organization() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Yumo',
    // "Yumo" alone is shared with other brands (Search Console shows the bare
    // name at position 10). These are the names the store listing and the
    // social handles (yumojapanese) use, so Google can tie them to this site.
    alternateName: ['Yumo app', 'Yumo Japanese', STORE_TITLE],
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/logo-mark.png`,
    },
    // The person behind the app, named because E-E-A-T rewards a site that
    // says who is accountable for it rather than hiding behind a brand.
    founder: { '@type': 'Person', name: 'SofDji' },
    // The same profiles the footer links, so the markup never claims an
    // account the page doesn't show.
    // The store listings count too: they are the brand's most authoritative
    // pages, and naming them links "Yumo" the app to this site.
    sameAs: [...Object.values(SOCIAL).map((profile) => profile.url), ...storeUrls()],
    // The address the support page and footer already publish, and the only
    // channel there is — so it is stated as the one contact point.
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: SUPPORT_EMAIL,
      availableLanguage: ['English', 'French'],
    },
  };
}

function webSite(locale: Locale, t: Dictionary) {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: `${SITE_URL}/`,
    name: 'Yumo',
    // "Yumo" alone is shared with other brands, and Google picks the site name
    // it shows from these: the app's store title is the unambiguous one.
    alternateName: ['Yumo app', STORE_TITLE],
    description: t.meta.description,
    inLanguage: LOCALE_TAG[locale],
    publisher: { '@id': ORG_ID },
  };
}

/**
 * The platforms someone can install Yumo on today. An answer engine that reads
 * "iOS, Android" tells Android users to go and get an app Google Play does not
 * list yet. Before any store listed it, the app was described by what it was
 * built for.
 */
const OPERATING_SYSTEM: Record<StoreState, string> = {
  'coming-soon': 'iOS, Android',
  ios: 'iOS',
  android: 'Android',
  live: 'iOS, Android',
};

/**
 * The product entity. This is the node an AI engine cites when someone asks
 * "what app puts Japanese words on my Lock Screen" — so it carries the
 * concrete, checkable facts rather than marketing lines.
 */
function application(locale: Locale, t: Dictionary) {
  const state = storeState();

  return {
    '@type': 'MobileApplication',
    '@id': APP_ID,
    name: 'Yumo',
    alternateName: STORE_TITLE,
    description: t.meta.description,
    url: `${SITE_URL}/`,
    applicationCategory: 'EducationalApplication',
    applicationSubCategory: 'Language Learning',
    operatingSystem: OPERATING_SYSTEM[state],
    inLanguage: LOCALE_TAG[locale],
    publisher: { '@id': ORG_ID },
    isAccessibleForFree: true,
    // The tiers the pricing section renders.
    offers: [
      {
        '@type': 'Offer',
        name: t.pricing.freeName,
        price: '0',
        priceCurrency: PRICE_CURRENCY,
        category: 'free',
      },
      {
        '@type': 'Offer',
        name: t.pricing.proName,
        price: PRO_PRICE,
        priceCurrency: PRICE_CURRENCY,
        // One payment, no renewal — the single most misunderstood fact about
        // the app, so it is stated in the markup as well as on the page.
        category: 'one-time purchase',
      },
      // Pro+, the Translator's subscription, at its US price like the others.
      ...(TRANSLATOR_LIVE
        ? (['plusMonthly', 'plusYearly'] as const).map((product) => ({
            '@type': 'Offer',
            name: `${t.pricing.plus.name} (${t.pricing.plus[product === 'plusMonthly' ? 'monthly' : 'yearly']})`,
            price: STORE_PRICES[product].US[1].toFixed(2),
            priceCurrency: STORE_PRICES[product].US[0],
            category: 'subscription',
          }))
        : []),
    ],
    featureList: t.features.items.map((item) => item.title),
    // The word count is the site's most citable hard fact, and it reaches the
    // markup through `description`. Not as numberOfItems: schema.org defines
    // that on ItemList, not on applications, so validators flag it.
    ...(state !== 'coming-soon' && { downloadUrl: storeUrls() }),
  };
}

/**
 * Yumo in a browser, as its own entity: the mobile app's operatingSystem says
 * iOS, which answer engines read as "not on a computer, not on Android". Only
 * the free tier is listed here; the paid plans are the app's offers above.
 */
function webApplication(locale: Locale, t: Dictionary) {
  return {
    '@type': 'WebApplication',
    '@id': WEB_APP_ID,
    name: 'Yumo',
    alternateName: 'Yumo on the web',
    description: WEB_COPY[locale].androidLede,
    url: WEB_APP_URL,
    applicationCategory: 'EducationalApplication',
    applicationSubCategory: 'Language Learning',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    inLanguage: LOCALE_TAG[locale],
    publisher: { '@id': ORG_ID },
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', name: t.pricing.freeName, price: '0', priceCurrency: PRICE_CURRENCY, category: 'free' },
  };
}

/**
 * The FAQ the page already shows, restated for answer engines. This is what
 * makes the site eligible for People Also Ask and quotable by Perplexity and
 * ChatGPT Search — the questions are real user questions and the answers are
 * already written, so the markup costs nothing but unlocks a surface the site
 * otherwise cannot reach.
 */
function faqPage(locale: Locale, t: Dictionary) {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}${locale === 'en' ? '' : localePath(locale)}/#faq`,
    inLanguage: LOCALE_TAG[locale],
    mainEntity: faqItems(locale, t.faq).map((item) => ({
      '@type': 'Question',
      name: toPlainText(item.q),
      acceptedAnswer: {
        '@type': 'Answer',
        text: toPlainText(item.a),
      },
    })),
  };
}

/** Everything the home page declares, as one connected graph. */
export function homeGraph(locale: Locale, t: Dictionary) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      webSite(locale, t),
      application(locale, t),
      ...(WEB_APP_URL === '' ? [] : [webApplication(locale, t)]),
      faqPage(locale, t),
    ],
  };
}

/**
 * Inner pages: a WebPage node tied back to the site entity, plus breadcrumbs
 * so search results show "yumo.lol › Support" rather than a bare URL.
 */
export function pageGraph({
  locale,
  path,
  name,
  description,
}: {
  locale: Locale;
  path: string;
  name: string;
  description: string;
}) {
  const url = `${SITE_URL}${path}`;
  const home = `${SITE_URL}${localePath(locale)}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name,
        description,
        inLanguage: LOCALE_TAG[locale],
        isPartOf: { '@id': SITE_ID },
        about: { '@id': APP_ID },
        publisher: { '@id': ORG_ID },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Yumo', item: home },
          { '@type': 'ListItem', position: 2, name },
        ],
      },
    ],
  };
}

/**
 * The JLPT reference pages. Same WebPage + BreadcrumbList spine as pageGraph,
 * plus the page's own FAQ — these are reference pages people arrive at from a
 * question ("how many words do you need for N5?"), so the answers are the part
 * worth making machine-readable.
 *
 * Deliberately no ItemList of the vocabulary. Google produces no rich result
 * from a 718-entry list, and serialising it would roughly double the page
 * weight to say in JSON-LD exactly what the table already says in HTML.
 */
export function jlptGraph({
  locale = 'en',
  path,
  name,
  description,
  faq,
  parent,
}: {
  locale?: Locale;
  path: string;
  name: string;
  description: string;
  faq: { q: string; a: string }[];
  /** A crumb between the home page and this one, e.g. the /jlpt hub. */
  parent?: { name: string; path: string };
}) {
  const url = `${SITE_URL}${path}`;
  const home = `${SITE_URL}${localePath(locale)}`;
  const crumbs = [
    { name: 'Yumo', item: locale === 'en' ? `${SITE_URL}/` : home },
    ...(parent ? [{ name: parent.name, item: `${SITE_URL}${parent.path}` }] : []),
    { name },
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name,
        description,
        inLanguage: LOCALE_TAG[locale],
        isPartOf: { '@id': SITE_ID },
        publisher: { '@id': ORG_ID },
        license: 'https://creativecommons.org/licenses/by-sa/4.0/',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: crumbs.map((crumb, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          ...crumb,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: LOCALE_TAG[locale],
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: toPlainText(item.q),
          acceptedAnswer: { '@type': 'Answer', text: toPlainText(item.a) },
        })),
      },
    ],
  };
}

/** One Japanese word or kanji: the page, its crumbs and the term it defines. */
export function termGraph({
  locale,
  path,
  name,
  description,
  parent,
  term,
}: {
  locale: Locale;
  path: string;
  name: string;
  description: string;
  /** The list the term belongs to. */
  parent: { name: string; path: string };
  term: { name: string; alternateName: string[]; description: string };
}) {
  const url = `${SITE_URL}${path}`;
  const list = `${SITE_URL}${parent.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name,
        description,
        inLanguage: LOCALE_TAG[locale],
        isPartOf: { '@id': SITE_ID },
        publisher: { '@id': ORG_ID },
        mainEntity: { '@id': `${url}#term` },
        license: 'https://creativecommons.org/licenses/by-sa/4.0/',
      },
      {
        '@type': 'DefinedTerm',
        '@id': `${url}#term`,
        ...term,
        inDefinedTermSet: { '@type': 'DefinedTermSet', name: parent.name, url: list },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { name: 'Yumo', item: locale === 'en' ? `${SITE_URL}/` : `${SITE_URL}${localePath(locale)}` },
          { name: parent.name, item: list },
          { name: term.name },
        ].map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, ...crumb })),
      },
    ],
  };
}
