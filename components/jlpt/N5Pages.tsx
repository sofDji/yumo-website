import Link from 'next/link';
import type { ReactNode } from 'react';
import { Footer } from '@/components/chrome/Footer';
import { NavBar } from '@/components/chrome/NavBar';
import { JpText } from '@/components/reference/JpText';
import { JsonLd } from '@/components/seo/JsonLd';
import { fill, getDictionary, localePath } from '@/lib/i18n';
import type { N5PageLocale } from '@/lib/i18n/locales';
import type { JlptWord } from '@/lib/jlpt/types';
import {
  around,
  inShort,
  KANJI_ENTRIES,
  kanjiHref,
  kanjiText,
  meaningOf,
  N5_PAGES_COPY,
  strokeCount,
  WORD_ENTRIES,
  wordHref,
  wordsWith,
  wordText,
} from '@/lib/reference/n5-pages';
import { n5KanjiPath, n5WordPath } from '@/lib/routes';
import { termGraph } from '@/lib/schema';
import { APP_STORE_URL } from '@/lib/site';
import { ON_STORE, ON_WEB, webAppLink, webAppStart } from '@/lib/web-app';
import { ListenButton } from './ListenButton';
import { StrokeBoard } from './StrokeBoard';
import { StrokeGlyph } from './StrokeGlyph';

// One page per common N5 word and per N5 kanji, reached from the two lists. A word shows
// what is free in the app (its meaning, its note, its drawing); its example sentences are
// Yumo Pro, said in one row. A kanji shows what the kanji list already says, its strokes
// and its words. Japanese never stands alone: romaji and a meaning go with it.

const HAN = /[㐀-鿿]/;

export function N5WordPage({ locale, slug }: { locale: N5PageLocale; slug: string }) {
  const copy = N5_PAGES_COPY[locale];
  const at = WORD_ENTRIES.findIndex((w) => w.slug === slug);
  const word = WORD_ENTRIES[at];
  const { listed } = word;
  const [prev, next] = around(WORD_ENTRIES, at);
  const page = n5WordPath(slug);
  const list = { name: copy.word.list, path: localePath(locale, 'jlpt/n5') };
  const kanji = word.chars.map((c) => c.c).filter((c) => HAN.test(c));

  return (
    <Shell
      locale={locale}
      page={page}
      wide
      list={list}
      here={word.kanji}
      graph={termGraph({
        locale,
        path: localePath(locale, page),
        name: wordText(locale, word).title,
        description: wordText(locale, word).description,
        parent: list,
        term: { name: word.kanji, alternateName: [word.kana, listed.romaji], description: meaningOf(listed, locale) },
      })}
    >
      {/* On a phone the word and its meaning come before the square. */}
      <div className="grid gap-10 md:grid-cols-[320px_minmax(0,1fr)] md:gap-14 lg:grid-cols-[360px_minmax(0,1fr)]">
        <div className="min-w-0 md:order-2">
          <h1>
            <span lang="ja" className="font-jp block text-[52px] font-medium leading-tight text-ink md:text-[60px]">
              {word.kanji}
            </span>{' '}
            <span className="mt-1 block text-[17px] font-normal text-muted">
              <span lang="ja" className="font-jp">{word.kana}</span> · {listed.romaji}
            </span>{' '}
            <span className="mt-3 block text-[28px] font-semibold leading-tight tracking-tight text-ink">{meaningOf(listed, locale)}</span>
          </h1>
          <p className="mt-1.5 text-[15px] text-muted">{copy.pos[word.pos]}, JLPT N5</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Start href={webAppStart(locale, word.kanji)}>{copy.make}</Start>
            <ListenButton kana={word.kana} label={copy.listen} />
          </div>
          <Note text={word.note[locale]} />
        </div>
        <div className="md:order-1">
          <StrokeBoard
            show={copy.show}
            chars={word.chars.map(({ c, sound, strokes }) => {
              const count = strokeCount(locale, strokes.length);
              return { c, sound, strokes, count, label: fill(copy.drawing, { w: c, n: count }) };
            })}
          />
        </div>
      </div>

      {kanji.map((k) => {
        const others = wordsWith(k, word);
        const href = kanjiHref(locale, k);
        if (others.length === 0 && !href) return null;
        const meaning = KANJI_ENTRIES.find((x) => x.k === k)?.listed.meaning[locale];
        return (
          <section key={k} className="mt-14">
            {others.length > 0 && (
              <>
                <H2 k={k}>{copy.sharing}</H2>
                <Words locale={locale} words={others} />
              </>
            )}
            {href && (
              <Link href={href} className="mt-5 inline-block py-1 text-[15px] font-medium text-accent underline-offset-4 hover:underline">
                {copy.seeKanji} <span lang="ja" className="font-jp">{k}</span> ({meaning}) →
              </Link>
            )}
          </section>
        );
      })}

      <div className="mt-14">
        <span className={ON_WEB}>
          <ProRow href={webAppLink(locale, { paywall: 'pro' })} copy={copy} />
        </span>
        <span className={ON_STORE}>
          <ProRow href={APP_STORE_URL} copy={copy} />
        </span>
      </div>

      <Around
        label={copy.around}
        links={[prev, next].map((w, i) => ({
          kind: i ? copy.nextWord : copy.prevWord,
          href: localePath(locale, n5WordPath(w.slug)),
          ja: w.kanji,
          text: `${w.listed.romaji} · ${meaningOf(w.listed, locale)}`,
        }))}
      />
    </Shell>
  );
}

export function N5KanjiPage({ locale, slug }: { locale: N5PageLocale; slug: string }) {
  const copy = N5_PAGES_COPY[locale];
  const at = KANJI_ENTRIES.findIndex((k) => k.slug === slug);
  const kanji = KANJI_ENTRIES[at];
  const { listed, k, strokes } = kanji;
  const [prev, next] = around(KANJI_ENTRIES, at);
  const page = n5KanjiPath(slug);
  const list = { name: copy.kanji.list, path: localePath(locale, 'jlpt/n5-kanji') };
  const words = wordsWith(k);
  const readings = [
    { name: copy.on, kana: listed.on, romaji: kanji.on },
    { name: copy.kun, kana: listed.kun, romaji: kanji.kun },
  ].filter((r) => r.kana.length > 0);

  return (
    <Shell
      locale={locale}
      page={page}
      list={list}
      here={k}
      graph={termGraph({
        locale,
        path: localePath(locale, page),
        name: kanjiText(locale, kanji).title,
        description: kanjiText(locale, kanji).description,
        parent: list,
        term: { name: k, alternateName: [...kanji.on, ...kanji.kun], description: listed.meaning[locale] },
      })}
    >
      <h1>
        <span lang="ja" className="font-jp block text-[84px] font-medium leading-tight text-ink md:text-[112px]">{k}</span>{' '}
        <span className="mt-2 block text-[28px] font-semibold leading-tight tracking-tight text-ink">{listed.meaning[locale]}</span>
      </h1>
      <p className="mt-1.5 text-[15px] text-muted">{fill(copy.kanjiKind, { n: strokeCount(locale, strokes.length) })}</p>

      <dl className="mt-8 space-y-4">
        {readings.map((r) => (
          <div key={r.name} className="sm:flex sm:gap-6">
            <dt className="w-32 shrink-0 text-[15px] leading-7 text-muted">{r.name}</dt>
            <dd className="mt-1 flex flex-wrap gap-x-5 gap-y-1 sm:mt-0">
              {r.kana.map((kana, i) => (
                <span key={kana} className="text-[14px] leading-7 text-muted">
                  <span lang="ja" className="font-jp mr-1.5 text-[17px] text-ink">{kana}</span>
                  {r.romaji[i]}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <Note text={listed.note[locale]} />

      <section className="mt-14">
        <H2>{copy.order}</H2>
        <ol className="mt-5 flex flex-wrap gap-2">
          {strokes.map((_, i) => (
            <li key={i} className="h-[62px] w-[62px] rounded-lg border border-line md:h-[72px] md:w-[72px]">
              <StrokeGlyph strokes={strokes} upTo={i + 1} mark />
            </li>
          ))}
        </ol>
      </section>

      {words.length > 0 && (
        <section className="mt-14">
          <H2 k={k}>{copy.using}</H2>
          <Words locale={locale} words={words} />
          <div className="mt-7">
            <Start href={webAppStart(locale, words[0].kanji)}>
              <JpText text={fill(copy.makeWith, { w: words[0].kanji, r: words[0].romaji, m: inShort(meaningOf(words[0], locale)) })} />
            </Start>
          </div>
        </section>
      )}

      <Around
        label={copy.around}
        links={[prev, next].map((x, i) => ({
          kind: i ? copy.nextKanji : copy.prevKanji,
          href: localePath(locale, n5KanjiPath(x.slug)),
          ja: x.k,
          text: `${x.on[0] ?? x.kun[0]} · ${x.listed.meaning[locale]}`,
        }))}
      />
    </Shell>
  );
}

// ——— The parts both share ————————————————————————————————————————————————————

function Shell({
  locale,
  page,
  wide = false,
  list,
  here,
  graph,
  children,
}: {
  locale: N5PageLocale;
  page: string;
  wide?: boolean;
  list: { name: string; path: string };
  here: string;
  graph: object;
  children: ReactNode;
}) {
  const t = getDictionary(locale);
  return (
    <>
      <NavBar locale={locale} t={t.nav} path={page} />
      <main className={`mx-auto w-full px-6 py-16 md:py-20 ${wide ? 'max-w-5xl' : 'max-w-3xl'}`}>
        <JsonLd data={graph} />
        <p className="mb-8 text-[14px] text-muted">
          <Link href={list.path} className="py-2 text-ink underline-offset-4 hover:underline">{list.name}</Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span lang="ja" className="font-jp">{here}</span>
        </p>
        {children}
      </main>
      <Footer locale={locale} t={t.footer} />
    </>
  );
}

const Note = ({ text }: { text: string }) => (
  <p className="mt-8 max-w-prose text-[17px] leading-relaxed text-ink/90">
    <JpText text={text} />
  </p>
);

const H2 = ({ children, k }: { children: ReactNode; k?: string }) => (
  <h2 className="text-[22px] font-semibold tracking-tight text-ink">
    {children}
    {k && <> <span lang="ja" className="font-jp">{k}</span></>}
  </h2>
);

const Start = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 py-2 text-[14px] font-semibold text-ground transition-opacity hover:opacity-90 [&_span]:text-ground"
  >
    <span>{children}</span>
  </a>
);

function Words({ locale, words }: { locale: N5PageLocale; words: JlptWord[] }) {
  return (
    <ul className="mt-3">
      {words.map((w) => {
        const href = wordHref(locale, w);
        const row = (
          <>
            <span className="min-w-0">
              <span lang="ja" className="font-jp mr-3 text-[18px]">{w.kanji}</span>
              <span className="text-[14px] text-muted">
                {w.kana !== w.kanji && <><span lang="ja" className="font-jp">{w.kana}</span> · </>}
                {w.romaji}
              </span>
            </span>
            <span className="ml-auto text-right text-[15px]">{meaningOf(w, locale)}</span>
          </>
        );
        const line = 'flex items-baseline gap-3 py-3.5';
        return (
          <li key={`${w.kanji}-${w.kana}`} className="border-b border-line/60 text-ink">
            {href ? <Link href={href} className={`${line} transition-colors hover:text-accent`}>{row}</Link> : <div className={line}>{row}</div>}
          </li>
        );
      })}
    </ul>
  );
}

const ProRow = ({ href, copy }: { href: string; copy: { pro: string; proSub: string; proCta: string } }) => (
  <a href={href} className="flex items-center gap-4 rounded-2xl border border-line bg-surface px-5 py-4 transition-colors hover:border-ink/40">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="shrink-0 text-muted">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
    <span className="min-w-0 flex-1">
      <span className="block text-[15px] font-semibold text-ink">{copy.pro}</span>
      <span className="block text-[14px] text-muted">{copy.proSub}</span>
    </span>
    <span className="shrink-0 text-[14px] font-medium text-accent">{copy.proCta}</span>
  </a>
);

const Around = ({ label, links }: { label: string; links: { kind: string; href: string; ja: string; text: string }[] }) => (
  <nav aria-label={label} className="mt-16 grid grid-cols-2 gap-6 border-t border-line pt-6">
    {links.map((l, i) => (
      <Link key={l.kind} href={l.href} className={`group ${i ? 'text-right' : ''}`}>
        <span className="block text-[13px] text-muted">{l.kind}</span>
        <span lang="ja" className="font-jp mt-1 block text-[18px] text-ink transition-colors group-hover:text-accent">{l.ja}</span>
        <span className="block text-[14px] text-muted">{l.text}</span>
      </Link>
    ))}
  </nav>
);
