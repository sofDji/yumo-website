import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { localePath, type Dictionary, type Locale } from '@/lib/i18n';
import { SUPPORT_EMAIL } from '@/lib/site';
import { KANA_COPY } from '@/lib/reference/kana-copy';
import { TRANSLATOR_COPY } from '@/lib/reference/translator-copy';
import { WIDGET_COPY } from '@/lib/reference/widget-copy';
import { LEARN_COPY } from '@/lib/reference/learn-copy';
import { SocialLinks } from './SocialLinks';

export function Footer({ locale, t }: { locale: Locale; t: Dictionary['footer'] }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-14 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <Logo height={26} />
            <div>
              <p className="font-semibold">Yumo</p>
              <p className="text-sm text-muted">{t.tagline}</p>
            </div>
          </div>
          <SocialLinks label={t.social} />
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <Link
            href={localePath(locale, 'support')}
            className="text-muted transition-colors hover:text-ink"
          >
            {t.support}
          </Link>
          {/* The word lists: the hub in English, the translated N5 list elsewhere,
              since N4 to N1 exist in English only. */}
          <Link
            href={locale === 'en' ? '/jlpt' : localePath(locale, 'jlpt/n5')}
            className="text-muted transition-colors hover:text-ink"
          >
            {t.jlpt}
          </Link>
          <Link
            href={localePath(locale, 'japanese-translator')}
            className="text-muted transition-colors hover:text-ink"
          >
            {TRANSLATOR_COPY[locale].eyebrow}
          </Link>
          <Link
            href={localePath(locale, 'japanese-widget')}
            className="text-muted transition-colors hover:text-ink"
          >
            {WIDGET_COPY[locale].eyebrow}
          </Link>
          <Link
            href={localePath(locale, 'learn-japanese')}
            className="text-muted transition-colors hover:text-ink"
          >
            {LEARN_COPY[locale]['learn-japanese'].linkLabel}
          </Link>
          <Link
            href={localePath(locale, 'japanese-for-beginners')}
            className="text-muted transition-colors hover:text-ink"
          >
            {LEARN_COPY[locale]['japanese-for-beginners'].linkLabel}
          </Link>
          <Link
            href={localePath(locale, 'japanese-phrases')}
            className="text-muted transition-colors hover:text-ink"
          >
            {LEARN_COPY[locale]['japanese-phrases'].linkLabel}
          </Link>
          <Link
            href={localePath(locale, 'japanese-vocabulary')}
            className="text-muted transition-colors hover:text-ink"
          >
            {LEARN_COPY[locale]['japanese-vocabulary'].linkLabel}
          </Link>
          <Link
            href={localePath(locale, 'japanese-grammar')}
            className="text-muted transition-colors hover:text-ink"
          >
            {LEARN_COPY[locale]['japanese-grammar'].linkLabel}
          </Link>
          <Link
            href={localePath(locale, 'japanese-numbers')}
            className="text-muted transition-colors hover:text-ink"
          >
            {LEARN_COPY[locale]['japanese-numbers'].linkLabel}
          </Link>
          <Link
            href={localePath(locale, 'japanese-for-travel')}
            className="text-muted transition-colors hover:text-ink"
          >
            {LEARN_COPY[locale]['japanese-for-travel'].linkLabel}
          </Link>
          <Link
            href={localePath(locale, 'jlpt-preparation')}
            className="text-muted transition-colors hover:text-ink"
          >
            {LEARN_COPY[locale]['jlpt-preparation'].linkLabel}
          </Link>
          <Link
            href={localePath(locale, 'anime-japanese-phrases')}
            className="text-muted transition-colors hover:text-ink"
          >
            {LEARN_COPY[locale]['anime-japanese-phrases'].linkLabel}
          </Link>
          <Link
            href={localePath(locale, 'read-manga-in-japanese')}
            className="text-muted transition-colors hover:text-ink"
          >
            {LEARN_COPY[locale]['read-manga-in-japanese'].linkLabel}
          </Link>
          <Link
            href={localePath(locale, 'anime-to-learn-japanese')}
            className="text-muted transition-colors hover:text-ink"
          >
            {LEARN_COPY[locale]['anime-to-learn-japanese'].linkLabel}
          </Link>
          <Link href={localePath(locale, 'hiragana')} className="text-muted transition-colors hover:text-ink">
            {KANA_COPY[locale].h1.hiragana}
          </Link>
          {/* Privacy and terms are English only and binding. On the French
              pages they are marked so the language change is not a surprise. */}
          <Link href="/privacy" className="text-muted transition-colors hover:text-ink">
            {t.privacy}
            {t.englishOnly}
          </Link>
          <Link href="/terms" className="text-muted transition-colors hover:text-ink">
            {t.terms}
            {t.englishOnly}
          </Link>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-muted transition-colors hover:text-ink">
            {t.contact}
          </a>
        </nav>
      </div>

      <div className="mx-auto w-full max-w-6xl px-6 pb-10 text-xs leading-relaxed text-muted">
        <p>{t.attribution}</p>
      </div>
    </footer>
  );
}
