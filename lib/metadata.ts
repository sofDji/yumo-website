// Open Graph and X card tags, built the same way for every page.
//
// Next merges metadata one top-level key at a time: a page that sets
// `openGraph` replaces the layout's wholesale rather than adding to it, and a
// page that sets nothing inherits nothing useful. So there is no layout-level
// default to lean on — each page asks for its full set here, which is also what
// keeps a shared link from ever arriving without a title, image or site name.

import type { Metadata } from 'next';
import type { Locale } from './i18n';
import { APP_STORE_ID } from './site';

const OG_LOCALE: Record<Locale, string> = {
  en: 'en_US',
  fr: 'fr_FR',
  de: 'de_DE',
  es: 'es_ES',
  ko: 'ko_KR',
  vi: 'vi_VN',
};

export type ShareImage = { url: string; alt: string };

/** The cards scripts/build-og.mjs renders. All are 1200x630. */
export const SHARE_IMAGES = {
  en: { url: '/og.png', alt: 'Yumo: Japanese, learned without trying' },
  fr: {
    url: '/og-fr.png',
    alt: 'Yumo : le japonais, appris sans effort',
  },
  de: {
    url: '/og-de.png',
    alt: 'Yumo: Japanisch lernen, ganz nebenbei',
  },
  es: {
    url: '/og-es.png',
    alt: 'Yumo: japonés, aprendido sin esfuerzo',
  },
  ko: { url: '/og-ko.png', alt: 'Yumo: 애쓰지 않아도 익히는 일본어' },
  vi: { url: '/og-vi.png', alt: 'Yumo: học tiếng Nhật thật nhẹ nhàng' },
  n5: { url: '/og-n5.png', alt: 'The JLPT N5 vocabulary list on Yumo' },
} as const satisfies Record<string, ShareImage>;

/**
 * The Translator's cards, from scripts/build-og-translator.mjs. app.yumo.lol
 * shows them too (Yumo-SaaS, src/lib/publicPreview.ts): keep the file names.
 */
export const TRANSLATOR_IMAGES: Record<Locale, ShareImage> = {
  en: { url: '/og-translator-en.png', alt: 'A Japanese sentence with every word explained' },
  fr: { url: '/og-translator-fr.png', alt: 'Une phrase japonaise, chaque mot expliqué' },
  de: { url: '/og-translator-de.png', alt: 'Ein japanischer Satz, jedes Wort erklärt' },
  es: { url: '/og-translator-es.png', alt: 'Una frase en japonés, con cada palabra explicada' },
  ko: { url: '/og-translator-ko.png', alt: '단어마다 설명이 붙은 일본어 문장' },
  vi: { url: '/og-translator-vi.png', alt: 'Một câu tiếng Nhật, từng từ được giải thích' },
};

/**
 * Safari's Smart App Banner: on an iPhone, the bar above the page that opens
 * or installs Yumo in one tap. Both root layouts set it, and no page sets
 * `itunes`, so Next's key-by-key merge carries it onto every page. Absent while
 * the app has no App Store listing, since a banner for a missing app shows an
 * error.
 */
export function appBannerMetadata(): Pick<Metadata, 'itunes'> {
  return APP_STORE_ID === '' ? {} : { itunes: { appId: APP_STORE_ID } };
}

export function shareMetadata({
  locale,
  path,
  title,
  description,
  image = SHARE_IMAGES[locale],
  type = 'website',
}: {
  locale: Locale;
  /** Path as served, e.g. '/support'. Resolved against metadataBase. */
  path: string;
  title: string;
  description: string;
  image?: ShareImage;
  type?: 'website' | 'article';
}): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: {
      title,
      description,
      url: path,
      siteName: 'Yumo',
      locale: OG_LOCALE[locale],
      type,
      images: [{ url: image.url, width: 1200, height: 630, alt: image.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
    },
  };
}
