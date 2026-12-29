import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { getDictionary, localePath, type Dictionary, type Locale } from '@/lib/i18n';
import { SUPPORT_EMAIL } from '@/lib/site';
import { ANALYZER_COPY } from '@/lib/reference/analyzer-copy';
import { KANA_COPY } from '@/lib/reference/kana-copy';
import { LEARN_COPY } from '@/lib/reference/learn-copy';
import { SocialLinks } from './SocialLinks';

const GUIDES = [
  'japanese-for-beginners',
  'japanese-phrases',
  'japanese-vocabulary',
  'japanese-grammar',
  'japanese-verbs',
  'japanese-numbers',
  'japanese-for-travel',
  'jlpt-preparation',
  'anime-japanese-phrases',
  'read-manga-in-japanese',
  'anime-to-learn-japanese',
] as const;

export function Footer({ locale, t }: { locale: Locale; t: Dictionary['footer'] }) {
  // The site's main pages come first, under the exact names the menu gives
  // them: Google picks the links it shows under a result, and their names,
  // from pages a site points to the same way everywhere.
  const main = [
    ...getDictionary(locale).nav.links.map((l) => ({ href: localePath(locale, l.href), label: l.label })),
    { href: localePath(locale, 'support'), label: t.support },
  ];
  const more = [
    { href: localePath(locale, 'japanese-sentence-analyzer'), label: ANALYZER_COPY[locale].linkLabel },
    ...GUIDES.map((page) => ({ href: localePath(locale, page), label: LEARN_COPY[locale][page].linkLabel })),
    { href: localePath(locale, 'hiragana'), label: KANA_COPY[locale].h1.hiragana },
    // Privacy and terms are English only and binding. On the other pages they
    // are marked so the language change is not a surprise.
    { href: '/privacy', label: `${t.privacy}${t.englishOnly}` },
    { href: '/terms', label: `${t.terms}${t.englishOnly}` },
  ];

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-14 md:flex-row md:justify-between md:gap-16">
        <div className="flex shrink-0 flex-col gap-5">
          <div className="flex items-center gap-3">
            <Logo height={26} />
            <div>
              <p className="font-semibold">Yumo</p>
              <p className="text-sm text-muted">{t.tagline}</p>
            </div>
          </div>
          <SocialLinks label={t.social} />
          <a
            href="https://applauncher.dev/apps/yumo-2/"
            target="_blank"
            rel="noopener"
            className="inline-block w-fit"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://applauncher.dev/badge/yumo-2.svg?theme=dark&size=md"
              alt="Yumo on applauncher.dev"
              width={204}
              height={50}
              loading="lazy"
            />
          </a>
        </div>

        <nav aria-label={t.label} className="max-w-2xl text-sm">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium">
            {main.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-ink transition-colors hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {more.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted transition-colors hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-muted transition-colors hover:text-ink">
                {t.contact}
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="mx-auto w-full max-w-6xl px-6 pb-10 text-xs leading-relaxed text-muted">
        <p>{t.attribution}</p>
      </div>
    </footer>
  );
}
