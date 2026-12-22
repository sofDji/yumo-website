import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/chrome/Footer';
import { NavBar } from '@/components/chrome/NavBar';
import { JsonLd } from '@/components/seo/JsonLd';
import { Button } from '@/components/ui/Button';
import { fill, getDictionary, localePath, numberFormat, type Locale } from '@/lib/i18n';
import {
  LIST_UI,
  N5_COPY,
  PREVIEW_COPY,
  PREVIEW_UI,
  type Faq,
} from '@/lib/jlpt/copy';
import { LEVEL_LISTS, levelPath } from '@/lib/jlpt/levels';
import { SHARE_IMAGES, shareMetadata } from '@/lib/metadata';
import { KANA_COPY } from '@/lib/reference/kana-copy';
import { KANJI_COPY } from '@/lib/reference/kanji-copy';
import { hreflang } from '@/lib/routes';
import { jlptGraph } from '@/lib/schema';
import { APP_STORE_URL, PRO_PRICE_LABEL } from '@/lib/site';
import { LEVEL_COLORS, LEVEL_LABELS, LEVELS, type Level } from '@/lib/tokens';
import { plain, Rich } from './Rich';
import { WordTable } from './WordTable';
import { n5CsvName } from '@/lib/jlpt/csv';

const HUB = { name: 'JLPT', path: '/jlpt' };


function fillFaq(faq: Faq, values: Record<string, string>): Faq {
  return faq.map((item) => ({ q: fill(item.q, values), a: fill(item.a, values) }));
}

// ——— N5, in every locale ————————————————————————————————————————————————————

function n5Values(locale: Locale) {
  return { n: numberFormat(locale).format(LEVEL_LISTS.n5.total) };
}

export function n5Metadata(locale: Locale): Metadata {
  const copy = N5_COPY[locale];
  const values = n5Values(locale);
  const title = fill(copy.title, values);
  const description = fill(copy.description, values);
  const path = localePath(locale, 'jlpt/n5');
  return {
    title,
    description,
    alternates: { canonical: path, languages: hreflang('jlpt/n5') },
    ...shareMetadata({
      locale,
      path,
      title,
      description,
      image: locale === 'en' ? SHARE_IMAGES.n5 : SHARE_IMAGES[locale],
      type: 'article',
    }),
  };
}

export function N5Page({ locale }: { locale: Locale }) {
  const copy = N5_COPY[locale];
  const values = n5Values(locale);
  const faq = fillFaq(copy.faq, values);
  const path = localePath(locale, 'jlpt/n5');

  return (
    <ListShell
      locale={locale}
      navPath="jlpt/n5"
      level="n5"
      graph={jlptGraph({
        locale,
        path,
        name: copy.h1,
        description: fill(copy.description, values),
        faq,
        parent: locale === 'en' ? HUB : undefined,
      })}
      h1={copy.h1}
      intro={copy.intro.map((p) => fill(p, values))}
      faq={faq}
      after={
        <>
        <p className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium">
          {(
            [
              ['jlpt/n5-kanji', KANJI_COPY[locale].h1],
              ['hiragana', KANA_COPY[locale].h1.hiragana],
              ['katakana', KANA_COPY[locale].h1.katakana],
            ] as const
          ).map(([page, label]) => (
            <Link
              key={page}
              href={localePath(locale, page)}
              className="text-accent underline-offset-4 hover:underline"
            >
              {label} →
            </Link>
          ))}
        </p>
        <section className="mt-12 rounded-2xl border border-line bg-surface p-8 shadow-soft">
          <h2 className="text-xl font-semibold tracking-tight text-ink">{N5_DOWNLOAD[locale].title}</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            {fill(N5_DOWNLOAD[locale].body, values)}
          </p>
          <a
            href={`/downloads/${n5CsvName(locale)}`}
            download
            className="mt-6 inline-block rounded-xl border border-line px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            {N5_DOWNLOAD[locale].cta} ↓
          </a>
        </section>
        <aside className="mt-16 rounded-2xl border border-line bg-surface p-8 shadow-soft">
          <h2 className="text-xl font-semibold tracking-tight text-ink">{copy.aside.title}</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            {fill(copy.aside.body, values)}
          </p>
          <Link
            href={localePath(locale)}
            className="mt-6 inline-block rounded-xl bg-ink px-5 py-3 text-sm font-medium text-ground transition-opacity hover:opacity-90"
          >
            {copy.aside.cta}
          </Link>
        </aside>
        </>
      }
    />
  );
}

// The download under the N5 list: the whole list as a file to keep.
const N5_DOWNLOAD: Record<Locale, { title: string; body: string; cta: string }> = {
  en: {
    title: 'Download the N5 list',
    body: 'All {n} words in one CSV file: open it in Excel, Numbers or Google Sheets, or import it into Anki as ready-made cards.',
    cta: 'Download CSV',
  },
  fr: {
    title: 'Télécharger la liste N5',
    body: 'Les {n} mots dans un fichier CSV : ouvrez-le dans Excel, Numbers ou Google Sheets, ou importez-le dans Anki en cartes prêtes à réviser.',
    cta: 'Télécharger le CSV',
  },
  de: {
    title: 'Die N5-Liste herunterladen',
    body: 'Alle {n} Wörter in einer CSV-Datei: in Excel, Numbers oder Google Sheets öffnen oder als fertige Karten in Anki importieren.',
    cta: 'CSV herunterladen',
  },
  es: {
    title: 'Descargar la lista N5',
    body: 'Las {n} palabras en un archivo CSV: ábrelo en Excel, Numbers o Google Sheets, o impórtalo en Anki como tarjetas listas.',
    cta: 'Descargar CSV',
  },
  ko: {
    title: 'N5 단어 목록 다운로드',
    body: '{n}개 단어 전체를 CSV 파일 하나로: Excel, Numbers, Google 스프레드시트에서 열거나 Anki에 카드로 바로 가져올 수 있어요.',
    cta: 'CSV 다운로드',
  },
  vi: {
    title: 'Tải danh sách N5',
    body: 'Toàn bộ {n} từ trong một tệp CSV: mở bằng Excel, Numbers hoặc Google Sheets, hoặc nhập vào Anki thành thẻ học sẵn.',
    cta: 'Tải tệp CSV',
  },
};

// ——— N4 to N1, English previews —————————————————————————————————————————————

type PreviewLevel = Exclude<Level, 'n5'>;

function previewValues(level: PreviewLevel) {
  const list = LEVEL_LISTS[level];
  const nf = numberFormat('en');
  return {
    total: nf.format(list.total),
    shown: nf.format(list.words.length),
    level: LEVEL_LABELS[level],
    price: PRO_PRICE_LABEL,
  };
}

export function previewMetadata(level: PreviewLevel): Metadata {
  const copy = PREVIEW_COPY[level];
  const values = previewValues(level);
  const title = fill(copy.title, values);
  const description = fill(copy.description, values);
  const path = levelPath(level);
  return {
    title,
    description,
    alternates: { canonical: path },
    ...shareMetadata({ locale: 'en', path, title, description, type: 'article' }),
  };
}

export function PreviewPage({ level }: { level: PreviewLevel }) {
  const copy = PREVIEW_COPY[level];
  const values = previewValues(level);
  const faq = fillFaq(copy.faq, values);
  const name = `JLPT ${LEVEL_LABELS[level]} vocabulary list`;

  return (
    <ListShell
      locale="en"
      level={level}
      graph={jlptGraph({
        path: levelPath(level),
        name,
        description: fill(copy.description, values),
        faq,
        parent: HUB,
      })}
      h1={name}
      intro={[fill(copy.intro, values)]}
      faq={faq}
      afterList={
        <aside className="mt-14 rounded-2xl border border-accent/30 bg-surface p-8 shadow-soft md:p-10">
          <h2 className="text-xl font-semibold tracking-tight text-ink">
            {fill(PREVIEW_UI.title, values)}
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
            {fill(PREVIEW_UI.body, values)}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {APP_STORE_URL !== '' && <Button href={APP_STORE_URL}>{PREVIEW_UI.store}</Button>}
            <Button href="/" variant="ghost">
              {PREVIEW_UI.how}
            </Button>
          </div>
        </aside>
      }
    />
  );
}

// ——— The page around a list ——————————————————————————————————————————————————

function ListShell({
  locale,
  navPath = '',
  level,
  graph,
  h1,
  intro,
  faq,
  afterList,
  after,
}: {
  locale: Locale;
  /** The page's path within its locale, for the language menu. */
  navPath?: string;
  level: Level;
  graph: object;
  h1: string;
  intro: string[];
  faq: Faq;
  afterList?: React.ReactNode;
  after?: React.ReactNode;
}) {
  const t = getDictionary(locale);
  const ui = LIST_UI[locale];

  return (
    <>
      <NavBar locale={locale} t={t.nav} path={navPath} />

      <main className="mx-auto w-full max-w-4xl px-6 py-20">
        <JsonLd data={graph} />

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          {ui.eyebrow}
        </p>
        <h1 className="text-[34px] font-semibold leading-tight tracking-tight md:text-[42px]">
          {h1}
        </h1>

        <div className="mt-8 space-y-5 text-[16px] leading-relaxed text-muted">
          {intro.map((p) => (
            <p key={p}>
              <Rich text={p} />
            </p>
          ))}
        </div>

        <div className="mt-12">
          <WordTable words={LEVEL_LISTS[level].words} locale={locale} />
        </div>

        {afterList}

        <section className="mt-20 border-t border-line pt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            {fill(ui.faqTitle, { level: LEVEL_LABELS[level] })}
          </h2>
          <dl className="mt-8 space-y-7">
            {faq.map((item) => (
              <div key={item.q}>
                <dt className="text-[15px] font-medium text-ink">{item.q}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-muted">{plain(item.a)}</dd>
              </div>
            ))}
          </dl>
        </section>

        {after}

        <LevelLinks locale={locale} current={level} />

        <p className="mt-14 text-[13px] leading-relaxed text-muted">
          {ui.credit.before}{' '}
          <a
            href="https://www.edrdg.org/jmdict/j_jmdict.html"
            className="text-accent underline underline-offset-2"
          >
            JMdict/EDICT
          </a>{' '}
          {ui.credit.middle}{' '}
          <a
            href="https://creativecommons.org/licenses/by-sa/4.0/"
            className="text-accent underline underline-offset-2"
          >
            CC BY-SA 4.0
          </a>
          {ui.credit.after}
        </p>
      </main>

      <Footer locale={locale} t={t.footer} />
    </>
  );
}

/**
 * Every level, linked from every list. The levels are one set to a reader and
 * should be one set to a crawler: each page passes weight to its neighbours
 * rather than ending in a dead end.
 */
export function LevelLinks({ locale, current }: { locale: Locale; current?: Level }) {
  const ui = LIST_UI[locale];

  return (
    <nav aria-label={ui.levels} className="mt-16 border-t border-line pt-10">
      <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
        {locale === 'en' ? (
          <Link href={HUB.path} className="transition-colors hover:text-ink">
            {ui.levels}
          </Link>
        ) : (
          ui.levels
        )}
      </h2>
      <ul className="mt-5 flex flex-wrap gap-2">
        {LEVELS.map((level) => {
          const localised = level === 'n5';
          const href = localised ? localePath(locale, 'jlpt/n5') : levelPath(level);
          const isCurrent = level === current;
          return (
            <li key={level}>
              <Link
                href={href}
                aria-current={isCurrent ? 'page' : undefined}
                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                  isCurrent
                    ? 'border-accent text-accent'
                    : 'border-line text-muted hover:border-accent/40 hover:text-ink'
                }`}
              >
                <span
                  aria-hidden
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: LEVEL_COLORS[level] }}
                />
                JLPT {LEVEL_LABELS[level]}
                {!localised && ui.englishOnly}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
