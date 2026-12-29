// The way from this site into Yumo on the web (its own repo, Yumo-SaaS), and
// which visitor is offered it. Everything here follows WEB_APP_URL in lib/site:
// while that is empty, nothing on the site uses any of it.

import type { Locale } from './i18n/locales';
import { PLAY_STORE_URL, WEB_APP_URL } from './site';

export const WEB_APP_LIVE = WEB_APP_URL !== '';

/** The longest sentence the Translator takes. Same as the app. */
export const MAX_SENTENCE = 300;

export type Device = 'desktop' | 'ios' | 'android';

/**
 * A link into the web app, in the reader's language.
 *
 * - `paywall` opens an offer (the app's own ?paywall= values).
 * - `text` is a sentence to translate. It goes after the #, which browsers
 *   never send to a server, so what a visitor types here stays out of logs.
 */
export function webAppLink(
  locale: Locale,
  { paywall, text, direction }: { paywall?: 'pro' | 'plus'; text?: string; direction?: 'to_ja' | 'from_ja' } = {},
  base: string = WEB_APP_URL,
): string {
  const query = new URLSearchParams({ lang: locale, ...(paywall ? { paywall } : {}) });
  const sentence = text?.trim().slice(0, MAX_SENTENCE);
  // After the #, so no server sees the sentence. dir is the pair as the visitor set it.
  const hash = sentence ? `#text=${encodeURIComponent(sentence)}${direction ? `&dir=${direction}` : ''}` : '';
  return `${base}/translator?${query}${hash}`;
}

/**
 * The Translator with one of our own words already in its field, for a visitor to write
 * the rest. Not after the #, which would translate the word at once and spend their free
 * sentence on it.
 */
export function webAppStart(locale: Locale, word: string, base: string = WEB_APP_URL): string {
  return `${base}/translator?${new URLSearchParams({ lang: locale, text: word })}`;
}

/** Runs in the browser through deviceScript, so it must not use anything outside itself. */
export function pickDevice(userAgent: string, touchPoints: number): Device {
  if (/iPhone|iPad|iPod/i.test(userAgent)) return 'ios';
  if (/Android/i.test(userAgent)) return 'android';
  // An iPad asks for desktop pages and calls itself a Mac; no Mac has a touch screen.
  if (/Macintosh/.test(userAgent) && touchPoints > 1) return 'ios';
  return 'desktop';
}

/**
 * Marks <html data-device> before anything paints, so the static pages can
 * carry one button per device and CSS shows the right one without a flash
 * (.on-desktop, .on-ios and .on-android in globals.css).
 */
export function deviceScript(): string {
  return `(function(){try{document.documentElement.dataset.device=(${pickDevice.toString()})(navigator.userAgent,navigator.maxTouchPoints||0)}catch(e){}})();`;
}

// An iPhone always gets the app. A computer gets the web. An Android phone gets
// the web until Google Play lists the app, then the app.
export const ON_WEB = PLAY_STORE_URL === '' ? 'on-desktop on-android' : 'on-desktop';
export const ON_STORE = PLAY_STORE_URL === '' ? 'on-ios' : 'on-ios on-android';
