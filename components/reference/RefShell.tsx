import Link from 'next/link';
import type { ReactNode } from 'react';
import { Footer } from '@/components/chrome/Footer';
import { NavBar } from '@/components/chrome/NavBar';
import { Rich } from '@/components/jlpt/Rich';
import { JpText } from './JpText';
import { JsonLd } from '@/components/seo/JsonLd';
import { LocalPrice } from '@/components/ui/LocalPrice';
import { getDictionary, localePath, type Locale } from '@/lib/i18n';
import { ANALYZER_COPY } from '@/lib/reference/analyzer-copy';
import { KANA_COPY } from '@/lib/reference/kana-copy';
import { KANJI_COPY } from '@/lib/reference/kanji-copy';
import { TRANSLATOR_COPY } from '@/lib/reference/translator-copy';
import { WIDGET_COPY } from '@/lib/reference/widget-copy';
import { LEARN_COPY } from '@/lib/reference/learn-copy';
import type { SourceSlug } from '@/lib/reference/source-pairs';

// The frame every reference page shares: the kana charts, the N5 kanji and the
// widget guide. Each page passes its own body; the shell adds the heading, the
// intro, the FAQ (also given to the JSON-LD by the page) and the links to the
// other references, so no page ends in a dead end.

export interface Qa {
  q: string;
  a: string;
}

export function RefShell({
  locale,
  navPath,
  graph,
  eyebrow,
  h1,
  intro,
  faqTitle,
  faq,
  children,
  after,
  current,
  art,
}: {
  locale: Locale;
  navPath: string;
  graph: object;
  eyebrow: string;
  h1: string;
  intro: ReactNode;
  faqTitle: string;
  faq: Qa[];
  children: ReactNode;
  after?: ReactNode;
  /** The page's drawing. With one, the page is wider and opens on two columns. */
  art?: ReactNode;
  /** Which reference this is, so the links below leave it out. */
  current: 'hiragana' | 'katakana' | 'jlpt/n5-kanji' | 'japanese-widget' | 'japanese-translator' | 'japanese-sentence-analyzer' | 'learn-japanese' | 'japanese-vocabulary' | 'japanese-flashcards' | 'japanese-for-beginners' | 'japanese-phrases' | 'japanese-numbers' | 'jlpt-vocabulary' | 'japanese-for-travel' | 'japanese-grammar' | 'japanese-verbs' | 'jlpt-preparation' | 'anime-japanese-phrases' | 'read-manga-in-japanese' | 'anime-to-learn-japanese' | SourceSlug;
}) {
  const t = getDictionary(locale);

  return (
    <>
      <NavBar locale={locale} t={t.nav} path={navPath} />

      <main className={`mx-auto w-full px-6 py-20 ${art ? 'max-w-6xl' : 'max-w-4xl'}`}>
        <JsonLd data={graph} />

        {art ? (
          <header className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h1 className="text-[36px] font-semibold leading-[1.1] tracking-tight md:text-[52px]">{h1}</h1>
              <div className="mt-6 space-y-5 text-[16px] leading-relaxed text-muted">{intro}</div>
            </div>
            {art}
          </header>
        ) : (
          <>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent">{eyebrow}</p>
            <h1 className="text-[34px] font-semibold leading-tight tracking-tight md:text-[42px]">{h1}</h1>
            <div className="mt-8 space-y-5 text-[16px] leading-relaxed text-muted">{intro}</div>
          </>
        )}

        {children}

        <section className={`mt-20 border-t border-line pt-12 ${art ? 'lg:grid lg:grid-cols-[5fr_7fr] lg:gap-16' : ''}`}>
          <h2 className="text-2xl font-semibold tracking-tight text-ink">{faqTitle}</h2>
          <dl className={`mt-8 space-y-7 ${art ? 'lg:mt-0' : ''}`}>
            {faq.map((item) => (
              <div key={item.q}>
                <dt className="text-[15px] font-medium text-ink">{item.q}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-muted">
                  <PriceText text={item.a} locale={locale} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {after}

        <RefLinks locale={locale} current={current} />
      </main>

      <Footer locale={locale} t={t.footer} />
    </>
  );
}

/** Paragraphs with **bold** runs. */
export function Intro({ paragraphs }: { paragraphs: string[] }) {
  return (
    <>
      {paragraphs.map((p) => (
        <p key={p}>
          <Rich text={p} />
        </p>
      ))}
    </>
  );
}

/**
 * Text that may carry {price}: the visitor's own App Store price, like the
 * home page shows. The JSON-LD gets the US price through fill() instead.
 */
export function PriceText({ text, locale }: { text: string; locale: Locale }) {
  if (!text.includes('{price}')) return <JpText text={text} />;
  const [before, after] = text.split('{price}');
  return (
    <>
      <JpText text={before} />
      <LocalPrice locale={locale} />
      <JpText text={after} />
    </>
  );
}

/** The other references, in the reader's language. */
function RefLinks({ locale, current }: { locale: Locale; current: string }) {
  const kana = KANA_COPY[locale];
  const links = [
    { path: 'japanese-translator', label: TRANSLATOR_COPY[locale].eyebrow },
    { path: 'japanese-sentence-analyzer', label: ANALYZER_COPY[locale].linkLabel },
    { path: 'hiragana', label: kana.h1.hiragana },
    { path: 'katakana', label: kana.h1.katakana },
    { path: 'jlpt/n5-kanji', label: KANJI_COPY[locale].h1 },
    { path: 'jlpt/n5', label: WIDGET_COPY[locale].more.vocab },
    { path: 'japanese-widget', label: WIDGET_COPY[locale].eyebrow },
    { path: 'learn-japanese', label: LEARN_COPY[locale]['learn-japanese'].linkLabel },
    { path: 'japanese-vocabulary', label: LEARN_COPY[locale]['japanese-vocabulary'].linkLabel },
    { path: 'japanese-flashcards', label: LEARN_COPY[locale]['japanese-flashcards'].linkLabel },
    { path: 'japanese-for-beginners', label: LEARN_COPY[locale]['japanese-for-beginners'].linkLabel },
    { path: 'japanese-phrases', label: LEARN_COPY[locale]['japanese-phrases'].linkLabel },
    { path: 'japanese-numbers', label: LEARN_COPY[locale]['japanese-numbers'].linkLabel },
    { path: 'jlpt-vocabulary', label: LEARN_COPY[locale]['jlpt-vocabulary'].linkLabel },
    { path: 'japanese-for-travel', label: LEARN_COPY[locale]['japanese-for-travel'].linkLabel },
    { path: 'japanese-grammar', label: LEARN_COPY[locale]['japanese-grammar'].linkLabel },
    { path: 'japanese-verbs', label: LEARN_COPY[locale]['japanese-verbs'].linkLabel },
    { path: 'jlpt-preparation', label: LEARN_COPY[locale]['jlpt-preparation'].linkLabel },
    { path: 'anime-japanese-phrases', label: LEARN_COPY[locale]['anime-japanese-phrases'].linkLabel },
    { path: 'read-manga-in-japanese', label: LEARN_COPY[locale]['read-manga-in-japanese'].linkLabel },
    { path: 'anime-to-learn-japanese', label: LEARN_COPY[locale]['anime-to-learn-japanese'].linkLabel },
  ].filter((l) => l.path !== current);

  return (
    <nav aria-label={WIDGET_COPY[locale].more.lead} className="mt-16 border-t border-line pt-10">
      <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
        {WIDGET_COPY[locale].more.lead}
      </h2>
      <ul className="mt-5 flex flex-wrap gap-2">
        {links.map((l) => (
          <li key={l.path}>
            <Link
              href={localePath(locale, l.path)}
              className="block rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-accent/40 hover:text-ink"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The box at the end of a reference page that points to the app. */
export function AppAside({ locale, app }: { locale: Locale; app: { title: string; body: string; cta: string } }) {
  return (
    <aside className="mt-16 rounded-2xl border border-line bg-surface p-8 shadow-soft">
      <h2 className="text-xl font-semibold tracking-tight text-ink">{app.title}</h2>
      <p className="mt-3 text-[15px] leading-relaxed text-muted"><PriceText text={app.body} locale={locale} /></p>
      <Link
        href={localePath(locale)}
        className="mt-6 inline-block rounded-xl bg-ink px-5 py-3 text-sm font-medium text-ground transition-opacity hover:opacity-90"
      >
        {app.cta}
      </Link>
    </aside>
  );
}
