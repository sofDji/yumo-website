import { describe, expect, it } from 'vitest';
import { LOCALES } from '../i18n';
import { WEB_APP_URL, bannerStore } from '../site';
import { MAX_SENTENCE, deviceScript, pickDevice, webAppLink } from '../web-app';
import { WEB_COPY } from '../web-copy';

const UA = {
  iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 Version/18.6 Mobile/15E148 Safari/604.1',
  mac: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.6 Safari/605.1.15',
  android: 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/139.0.0.0 Mobile Safari/537.36',
  windows: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/139.0.0.0 Safari/537.36',
};
const BASE = 'https://example.com';

describe('webAppLink', () => {
  it('carries the language and the offer', () => {
    expect(webAppLink('fr', {}, BASE)).toBe('https://example.com/translator?lang=fr');
    expect(webAppLink('ko', { paywall: 'pro' }, BASE)).toBe('https://example.com/translator?lang=ko&paywall=pro');
  });

  it('keeps the sentence after the #, whole, where no server sees it', () => {
    const text = 'Tu & moi # 100 % ? 日本語';
    const url = new URL(webAppLink('fr', { text }, BASE));
    expect(url.search).toBe('?lang=fr');
    expect(new URLSearchParams(url.hash.slice(1)).get('text')).toBe(text);
  });

  it('carries the pair the visitor set, next to the sentence', () => {
    const url = new URL(webAppLink('fr', { text: '猫', direction: 'to_ja' }, BASE));
    expect(new URLSearchParams(url.hash.slice(1)).get('dir')).toBe('to_ja');
    expect(webAppLink('fr', { text: '猫' }, BASE)).not.toContain('dir=');
  });

  it('leaves an empty sentence out and cuts an over-long one', () => {
    expect(webAppLink('en', { text: '  ' }, BASE)).not.toContain('#');
    const url = new URL(webAppLink('en', { text: 'a'.repeat(999) }, BASE));
    expect(new URLSearchParams(url.hash.slice(1)).get('text')).toHaveLength(MAX_SENTENCE);
  });
});

describe('pickDevice', () => {
  it('tells an iPad from a Mac by its touch screen', () => {
    expect(pickDevice(UA.iphone, 5)).toBe('ios');
    expect(pickDevice(UA.mac, 5)).toBe('ios');
    expect(pickDevice(UA.mac, 0)).toBe('desktop');
    expect(pickDevice(UA.android, 5)).toBe('android');
    // A Windows laptop with a touch screen is still a computer.
    expect(pickDevice(UA.windows, 10)).toBe('desktop');
  });

  it('works on its own inside the inline script', () => {
    const documentElement = { dataset: {} as Record<string, string> };
    new Function('document', 'navigator', deviceScript())({ documentElement }, { userAgent: UA.android, maxTouchPoints: 5 });
    expect(documentElement.dataset.device).toBe('android');
  });
});

describe('bannerStore with the web app out', () => {
  it('offers the web to whoever has no store, and the App Store to an iPhone', () => {
    expect(bannerStore(UA.windows, 'ios', true)).toBe('web');
    expect(bannerStore(UA.android, 'ios', true)).toBe('web');
    expect(bannerStore(UA.iphone, 'ios', true)).toBe('ios');
    expect(bannerStore(UA.android, 'live', true)).toBe('android');
  });
});

describe('web copy', () => {
  it('is complete, translated, and only has placeholders that get filled', () => {
    const same = new Set(['web', 'no']); // "Web" and "No" are the same word in several languages.
    for (const locale of LOCALES) {
      for (const [key, value] of Object.entries(WEB_COPY[locale])) {
        expect(value.trim(), `${locale}.${key}`).not.toBe('');
        expect(value.replace('{url}', ''), `${locale}.${key}`).not.toMatch(/[{}]/);
        if (locale !== 'en' && !same.has(key)) {
          expect(value, `${locale}.${key}`).not.toBe(WEB_COPY.en[key as keyof typeof WEB_COPY.en]);
        }
      }
      expect(WEB_COPY[locale].faqA).toContain('{url}');
    }
  });

  it('has no trailing slash on the address', () => {
    expect(WEB_APP_URL.endsWith('/')).toBe(false);
  });
});
