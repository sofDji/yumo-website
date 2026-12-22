import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/chrome/Footer';
import { NavBar } from '@/components/chrome/NavBar';
import { Rich } from '@/components/jlpt/Rich';
import { JsonLd } from '@/components/seo/JsonLd';
import { fill, getDictionary, numberFormat } from '@/lib/i18n';
import { HUB_COPY, LEVEL_BLURB } from '@/lib/jlpt/copy';
import { LEVEL_LISTS, levelPath } from '@/lib/jlpt/levels';
import { shareMetadata } from '@/lib/metadata';
import { jlptGraph } from '@/lib/schema';
import { LEVEL_COLORS, LEVEL_LABELS, LEVELS } from '@/lib/tokens';

const nf = numberFormat('en');
const FAQ = HUB_COPY.faq.map((item) => ({
  q: item.q,
  a: fill(item.a, { n5: nf.format(LEVEL_LISTS.n5.total) }),
}));

export const metadata: Metadata = {
  title: HUB_COPY.title,
  description: HUB_COPY.description,
  alternates: { canonical: '/jlpt' },
  ...shareMetadata({
    locale: 'en',
    path: '/jlpt',
    title: HUB_COPY.title,
    description: HUB_COPY.description,
  }),
};

export default function JlptHubPage() {
  const t = getDictionary('en');

  return (
    <>
      <NavBar locale="en" t={t.nav} />

      <main className="mx-auto w-full max-w-4xl px-6 py-20">
        <JsonLd
          data={jlptGraph({
            path: '/jlpt',
            name: HUB_COPY.h1,
            description: HUB_COPY.description,
            faq: FAQ,
          })}
        />

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          Reference
        </p>
        <h1 className="text-[34px] font-semibold leading-tight tracking-tight md:text-[42px]">
          {HUB_COPY.h1}
        </h1>
        <p className="mt-8 text-[16px] leading-relaxed text-muted">
          <Rich text={HUB_COPY.intro} />
        </p>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {LEVELS.map((level) => {
            const list = LEVEL_LISTS[level];
            return (
              <li key={level}>
                <Link
                  href={levelPath(level)}
                  className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-soft transition-colors hover:border-accent/40"
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      aria-hidden
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: LEVEL_COLORS[level] }}
                    />
                    <span className="text-lg font-semibold tracking-tight text-ink">
                      JLPT {LEVEL_LABELS[level]}
                    </span>
                    <span className="ml-auto text-xs uppercase tracking-wider text-muted">
                      {list.complete ? HUB_COPY.full : HUB_COPY.sample}
                    </span>
                  </span>
                  <span className="mt-1 text-sm text-muted">{nf.format(list.total)} words</span>
                  <span className="mt-3 text-[15px] leading-relaxed text-muted">
                    {LEVEL_BLURB[level]}
                  </span>
                  <span className="mt-4 text-sm font-medium text-accent">
                    {fill(HUB_COPY.open, { level: LEVEL_LABELS[level] })} →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <section className="mt-20 border-t border-line pt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            Questions about the JLPT
          </h2>
          <dl className="mt-8 space-y-7">
            {FAQ.map((item) => (
              <div key={item.q}>
                <dt className="text-[15px] font-medium text-ink">{item.q}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-muted">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="mt-16 text-[15px] text-muted">
          Want these words without studying them? The{' '}
          <Link href="/japanese-widget" className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
            Japanese word widget
          </Link>{' '}
          puts one on your Lock Screen every few hours, starting with N5. For the characters
          themselves, see the{' '}
          <Link href="/jlpt/n5-kanji" className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
            JLPT N5 kanji list
          </Link>{' '}
          and the{' '}
          <Link href="/hiragana" className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
            hiragana
          </Link>{' '}
          and{' '}
          <Link href="/katakana" className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
            katakana
          </Link>{' '}
          charts.
        </p>
      </main>

      <Footer locale="en" t={t.footer} />
    </>
  );
}
