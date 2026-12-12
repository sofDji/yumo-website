// Where Yumo is on sale. Each store's listing is its own launch switch: an
// empty value means the app is not on that store yet, and nothing on the site
// (buttons, the nav button, the floating banner, the JSON-LD, the Smart App
// Banner) links to it or claims it. Fill PLAY_STORE_URL on the day Google Play
// goes live.
//
// The App Store link carries no country segment, so Apple sends every visitor
// to their own storefront and one URL serves the English and French pages.
//
// Typed as string rather than left as literals: TypeScript rejects comparing a
// literal with '' as impossible, so filling or clearing a listing would
// otherwise break the build in every file that checks for it.
export const APP_STORE_ID: string = '6805975318';
export const APP_STORE_URL: string =
  APP_STORE_ID === '' ? '' : `https://apps.apple.com/app/yumo-learn-japanese-kanji/id${APP_STORE_ID}`;
export const PLAY_STORE_URL: string = '';

// Yumo on the web: the Translator and every app feature except the widget,
// in a browser. Same switch as the stores: while it is empty nothing
// mentions it. With it, computers and Android phones are
// offered the web app (nav, hero, Translator, pricing, banner, FAQ), while
// iPhones keep the App Store. See lib/web-app. public/llms.txt names it by hand.
//
// No trailing slash. NEXT_PUBLIC_WEB_APP_URL previews the pages with it on,
// without touching this file: NEXT_PUBLIC_WEB_APP_URL=http://localhost:3000 npm run dev
export const WEB_APP_URL: string = process.env.NEXT_PUBLIC_WEB_APP_URL ?? 'https://app.yumo.lol';

// Whether the web app sells anything. It does once its Vercel project has the
// RevenueCat web key (NEXT_PUBLIC_REVENUECAT_WEB_KEY): until then its offers say
// purchases are off, and a Yumo Pro bought on iPhone does not show there. Turning
// this on adds the buttons on the offers and the lines about buying on the web.
// Check the web prices against the App Store's that day, and public/pricing.md.
export const WEB_SALES: boolean = false;

// The average App Store rating, shown without a count while the count is small.
// Update it by hand from App Store Connect.
export const APP_STORE_RATING = '4.9';

// The story maker's switch: the "New" line in the hero and its section.
// While it is true the site advertises the feature, so main should carry it only
// once the app version with the story maker is approved.
export const STORY_MAKER_LIVE: boolean = true;

// The apex domain, and the only URL that may appear in a canonical tag.
// Everything else Vercel answers on — the *.vercel.app aliases, preview
// deployments — 307s here, so naming one of those instead points crawlers at a
// redirect and hands the ranking signal to a hostname we don't own long-term.
// Must be the scheme + host with no trailing slash; metadataBase joins paths.
//
// www.yumo.lol resolves here too, via the wildcard DNS record, and is 308'd
// back to the apex by the redirect in vercel.json. That redirect is not
// optional decoration: without it the same document answers on two hostnames,
// which is the duplicate-content split this constant exists to prevent. It
// lives in vercel.json rather than next.config because `output: 'export'`
// leaves no server to run a Next redirect.
export const SITE_URL = 'https://yumo.lol';
export const SUPPORT_EMAIL = 'yumojapanese@gmail.com';

// Yumo's public profiles. The footer links them, and the Organization node in
// lib/schema lists them as sameAs — which is how search engines tie these
// accounts to this site instead of treating them as unrelated namesakes.
// Handles carry no leading @; each URL is the profile's canonical form.
export const SOCIAL = {
  instagram: {
    name: 'Instagram',
    handle: 'yumojapanese',
    url: 'https://www.instagram.com/yumojapanese/',
  },
  tiktok: {
    name: 'TikTok',
    handle: 'yumojapanese',
    url: 'https://www.tiktok.com/@yumojapanese',
  },
} as const;

export type SocialNetwork = keyof typeof SOCIAL;

// Yumo Pro's one-time price. Shared by the pricing card and the JSON-LD offer
// so structured data can never quote a number the page itself doesn't show —
// a mismatch Google treats as misleading markup, not a typo.
//
// Must match PRO_PRICE_LABEL in the app and the product tier set in App Store
// Connect and Play Console. Those consoles are what customers are actually
// charged; this is only what the site claims.
export const PRO_PRICE = '8.99';
export const PRO_PRICE_LABEL = '$8.99';
export const PRICE_CURRENCY = 'USD';

// The Translator, launched with app 1.4.1: its section, the "New" line in the
// hero, Pro+ in the pricing and the account and AI lines in the privacy
// section. Pro+ and credit prices come from data/prices/ through
// lib/app-store-prices, like Yumo Pro's local price.
export const TRANSLATOR_LIVE: boolean = true;

/** Free translations a week without Pro+, reset on Monday. Same as the app. */
export const FREE_TRANSLATIONS = 3;

/** The credit packs on sale, in the order the app's paywall lists them. */
export const CREDIT_PACKS = [10, 30, 100] as const;

export type StoreState = 'coming-soon' | 'ios' | 'android' | 'live';

// Derived from the listings rather than set by hand, so the site can never
// announce a store it has no link for. The arguments default to the real
// listings; tests pass their own to cover every combination.
export function storeState(ios = APP_STORE_URL, android = PLAY_STORE_URL): StoreState {
  if (ios !== '' && android !== '') return 'live';
  if (ios !== '') return 'ios';
  if (android !== '') return 'android';
  return 'coming-soon';
}

/** The listings that exist, App Store first. */
export function storeUrls(): string[] {
  return [APP_STORE_URL, PLAY_STORE_URL].filter((url) => url !== '');
}

export type Store = 'ios' | 'android';

export const STORE_URL: Record<Store, string> = { ios: APP_STORE_URL, android: PLAY_STORE_URL };

// The title the App Store shows.
export const STORE_TITLE = 'Yumo: Learn Japanese & Kanji';

// Each listing's title exactly as its store shows it. They differ on purpose:
// Android has no Lock Screen widgets, so Play's title says "Word Widget".
export const STORE_NAME: Record<Store, string> = {
  ios: STORE_TITLE,
  android: 'Yumo: Japanese Word Widget',
};

/**
 * The store the floating banner offers this visitor, or null for no banner.
 * A phone is only ever offered its own store: an Android phone that meets an
 * iPhone-only launch gets nothing, rather than an App Store link it cannot
 * use. Desktop visitors are offered whichever store is live, the App Store
 * first.
 */
export function bannerStore(
  userAgent: string,
  state: StoreState = storeState(),
  web: boolean = WEB_APP_URL !== '',
): Store | 'web' | null {
  const android = /Android/i.test(userAgent);
  const ios = /iPhone|iPad|iPod/i.test(userAgent);

  // The web app, once it is out, for whoever has no store of their own.
  const playLive = state === 'android' || state === 'live';
  if (web && !ios && !(android && playLive)) return 'web';

  switch (state) {
    case 'coming-soon':
      return null;
    case 'ios':
      return android ? null : 'ios';
    case 'android':
      return ios ? null : 'android';
    case 'live':
      return android ? 'android' : 'ios';
  }
}
