import { describe, expect, it } from 'vitest';
import vercel from '../../vercel.json';
import { LOCALES } from '../i18n';
import { INVITE_COPY, INVITE_CREDITS, inviteCode, webInviteUrl } from '../invite';

describe('a friend’s link', () => {
  it('reads the code, and nothing that could not be one', () => {
    expect(inviteCode('/i/K7M2QX')).toBe('K7M2QX');
    expect(inviteCode('/i/k7m2qx/')).toBe('K7M2QX');
    for (const path of ['/i/', '/i/K7M2Q', '/i/K7M2Q0', '/invite/fr', '/i/<b>x</b>']) expect(inviteCode(path)).toBeNull();
  });

  it('carries the code to the web app', () => {
    expect(webInviteUrl('fr', 'K7M2QX')).toBe('https://app.yumo.lol/translator?lang=fr&invite=K7M2QX');
    expect(webInviteUrl('de', null)).toBe('https://app.yumo.lol/translator?lang=de');
  });

  it('names the same gift in every language', () => {
    for (const locale of LOCALES) {
      const t = INVITE_COPY[locale];
      expect(t.gift).toContain('{credits}');
      expect(t.credits).toContain(String(INVITE_CREDITS));
      expect(t.description).toContain(String(INVITE_CREDITS));
    }
  });

  it('is served for every language the app writes in a link', () => {
    const [byLanguage, fallback] = vercel.rewrites;
    const langs = /\(\?<l>(.+)\)/.exec(byLanguage.has![0].value)![1].split('|');
    expect(langs.sort()).toEqual([...LOCALES].sort());
    expect(byLanguage.destination).toBe('/invite/:l');
    expect(fallback).toEqual({ source: '/i/:code', destination: '/invite/en' });
  });
});
