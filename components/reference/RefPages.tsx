import type { ReactNode } from 'react';
import { fill, localePath, type Locale } from '@/lib/i18n';
import { BASIC_ROWS, COMBO_ROWS, DAKUTEN_ROWS, toKatakana, type KanaCell } from '@/lib/kana';
import { N5_KANJI, type KanjiGroup } from '@/lib/jlpt/n5-kanji';
import { KANA_COPY, type Script } from '@/lib/reference/kana-copy';
import { KANJI_COPY } from '@/lib/reference/kanji-copy';
import { kanjiHref } from '@/lib/reference/n5-pages';
import { kanjiValues } from '@/lib/reference/metadata';
import { jlptGraph } from '@/lib/schema';
import { AppAside, Intro, RefShell } from './RefShell';
import { KanaGrid, KanaQuiz, KanaToolbar } from './KanaTools';

export { kanaMetadata, kanjiMetadata } from '@/lib/reference/metadata';

// The free reference pages: the hiragana and katakana charts and the JLPT N5
// kanji, each in every locale. The widget guide is in WidgetPage.tsx, apart, so
// these pages do not load the widget illustrations' client code. Page files under app/ are
// one line each; everything they render lives here.

// ——— Hiragana and katakana ———————————————————————————————————————————————————

export function KanaPage({ locale, script }: { locale: Locale; script: Script }) {
  const copy = KANA_COPY[locale];
  const faq = copy.faq[script];
  const shift = (cell: KanaCell | null) =>
    cell && script === 'katakana' ? { ...cell, kana: toKatakana(cell.kana) } : cell;
  const rows = (r: (KanaCell | null)[][]) => r.map((row) => row.map(shift));

  return (
    <RefShell
      locale={locale}
      navPath={script}
      current={script}
      graph={jlptGraph({
        locale,
        path: localePath(locale, script),
        name: copy.h1[script],
        description: copy.description[script],
        faq,
      })}
      eyebrow={copy.eyebrow}
      h1={copy.h1[script]}
      intro={<Intro paragraphs={copy.intro[script]} />}
      faqTitle={copy.faqTitle}
      faq={faq}
      after={<AppAside locale={locale} app={copy.app} />}
    >
      <KanaToolbar locale={locale} />
      <ChartSection title={copy.basic[script]} rows={rows(BASIC_ROWS)} cols={5} />
      <ChartSection title={copy.dakuten.h} lede={copy.dakuten.p} rows={rows(DAKUTEN_ROWS)} cols={5} />
      <ChartSection title={copy.combo.h} lede={copy.combo.p} rows={rows(COMBO_ROWS)} cols={3} />

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">{copy.tipsTitle}</h2>
        <ol className="mt-6 space-y-4">
          {copy.tips[script].map((tip, i) => (
            <li key={tip} className="flex gap-4 text-[15px] leading-relaxed text-muted">
              <span className="font-sans text-lg font-semibold not-italic text-accent">{i + 1}</span>
              <span>{tip}</span>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-[15px]">
          <a
            href={localePath(locale, script === 'hiragana' ? 'katakana' : 'hiragana')}
            className="font-medium text-accent underline-offset-4 hover:underline"
          >
            {copy.other[script]} →
          </a>
        </p>
      </section>

      <KanaQuiz
        locale={locale}
        cells={rows(BASIC_ROWS).flat().filter((cell): cell is KanaCell => cell !== null)}
      />
    </RefShell>
  );
}

function ChartSection({
  title,
  lede,
  rows,
  cols,
}: {
  title: string;
  lede?: string;
  rows: (KanaCell | null)[][];
  cols: 3 | 5;
}) {
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">{title}</h2>
      {lede && <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-muted">{lede}</p>}
      <KanaGrid rows={rows} cols={cols} />
    </section>
  );
}

// ——— The JLPT N5 kanji ———————————————————————————————————————————————————————

const GROUP_ORDER: KanjiGroup[] = ['numbers', 'time', 'people', 'places', 'actions', 'describing'];

export function KanjiPage({ locale }: { locale: Locale }) {
  const copy = KANJI_COPY[locale];
  const values = kanjiValues(locale);
  const faq = copy.faq.map((item) => ({ q: item.q, a: fill(item.a, values) }));

  return (
    <RefShell
      locale={locale}
      navPath="jlpt/n5-kanji"
      current="jlpt/n5-kanji"
      graph={jlptGraph({
        locale,
        path: localePath(locale, 'jlpt/n5-kanji'),
        name: copy.h1,
        description: fill(copy.description, values),
        faq,
        parent: locale === 'en' ? { name: 'JLPT', path: '/jlpt' } : undefined,
      })}
      eyebrow={copy.eyebrow}
      h1={copy.h1}
      intro={<Intro paragraphs={copy.intro.map((p) => fill(p, values))} />}
      faqTitle={copy.faqTitle}
      faq={faq}
      after={
        <>
          <p className="mt-12 text-[15px]">
            <a
              href={localePath(locale, 'jlpt/n5')}
              className="font-medium text-accent underline-offset-4 hover:underline"
            >
              {copy.vocab} →
            </a>
          </p>
          <AppAside locale={locale} app={copy.app} />
          <p className="mt-10 text-xs leading-relaxed text-muted">
            {copy.credit}{' '}
            <a
              href="https://www.edrdg.org/wiki/index.php/KANJIDIC_Project"
              className="underline underline-offset-2"
              rel="noopener"
            >
              EDRDG
            </a>
          </p>
        </>
      }
    >
      {GROUP_ORDER.map((group) => (
        <section key={group} className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">{copy.groups[group]}</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {N5_KANJI.filter((k) => k.group === group).map((k) => (
              <article key={k.k} className="relative flex gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors has-[a:hover]:border-ink/40">
                <div className="flex w-14 shrink-0 flex-col items-center">
                  <span lang="ja" className="font-jp text-[40px] leading-none text-ink">
                    {k.k}
                  </span>
                  <span className="mt-2 text-[11px] text-muted">
                    {fill(copy.cols.strokes, { n: String(k.strokes) })}
                  </span>
                </div>
                <div className="min-w-0 text-[14px] leading-relaxed">
                  <h3 className="text-[15px] font-medium text-ink">
                    <KanjiLink href={kanjiHref(locale, k.k)}>{k.meaning[locale]}</KanjiLink>
                  </h3>
                  <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-3 text-muted">
                    {k.on.length > 0 && (
                      <>
                        <dt className="text-xs uppercase tracking-wide">{copy.cols.on}</dt>
                        <dd lang="ja">{k.on.join('、')}</dd>
                      </>
                    )}
                    {k.kun.length > 0 && (
                      <>
                        <dt className="text-xs uppercase tracking-wide">{copy.cols.kun}</dt>
                        <dd lang="ja">{k.kun.join('、')}</dd>
                      </>
                    )}
                    {k.example && (
                      <>
                        <dt className="text-xs uppercase tracking-wide">{copy.cols.example}</dt>
                        <dd>
                          <span lang="ja" className="text-ink">
                            {k.example.word}
                          </span>{' '}
                          <span lang="ja">({k.example.kana})</span> {k.example.meaning[locale]}
                        </dd>
                      </>
                    )}
                  </dl>
                  {k.note[locale] && <p className="mt-2 text-[13px] text-muted">{k.note[locale]}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </RefShell>
  );
}

/** The whole card opens the kanji's page, in the languages that have one. */
const KanjiLink = ({ href, children }: { href: string | null; children: ReactNode }) =>
  href ? (
    <a href={href} className="underline decoration-muted/60 decoration-1 underline-offset-4 after:absolute after:inset-0 after:rounded-2xl">
      {children}
    </a>
  ) : (
    children
  );
