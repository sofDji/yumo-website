import type { ReactNode } from 'react';
import { numberFormat, type Locale } from '@/lib/i18n';
import { toKatakana } from '@/lib/kana';
import { TRAIN } from '@/lib/reference/art-copy';
import {
  ASKING, BUILT, CONTRACTIONS, COUNTERS, DIGITS, EATING, GO, GREETINGS, LEVEL_GUIDE, N5_SAMPLE, PARTICLES, POLITE, STUCK, TRANSPORT,
  type Row,
} from '@/lib/reference/exhibit-copy';
import type { LearnPageKey } from '@/lib/reference/learn-copy';
import { VERBS, VERB_UI } from '@/lib/reference/verbs-copy';
import { LEVELS, LEVEL_COLORS, LEVEL_LABELS, WORD_COUNTS } from '@/lib/tokens';
import { AnimeRegister, AnimeTones } from './AnimeVisuals';
import { stripWords } from './PageArt';
import { Rod } from './Soroban';

// What stands beside each section of a discovery page: the Japanese that the
// paragraph talks about, big enough to read. A section without an exhibit
// simply runs its text across that column (see LearnPage).

/** Japanese on the left, reading and meaning on the right, one line each. */
export function Rows({ items }: { items: { jp: string; reading: string; meaning: string }[] }) {
  return (
    <ul className="divide-y divide-line">
      {items.map((it) => (
        <li key={it.jp} className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
          <span lang="ja" className="font-jp text-[24px] font-semibold leading-snug text-ink sm:text-[28px]">{it.jp}</span>
          <span className="shrink-0 sm:w-[44%]">
            <span className="block text-[15px] text-ink">{it.meaning}</span>
            <span className="block text-sm text-accent">{it.reading}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
const local = (items: Row[], locale: Locale) => items.map((i) => ({ ...i, meaning: i.meaning[locale] }));

function KanaPairs() {
  return (
    <ul className="grid grid-cols-5 gap-2 text-center">
      {[...'あいうえお'].map((k, i) => (
        <li key={k} className="border-l border-line first:border-l-0">
          <span lang="ja" className="font-jp block text-[36px] font-semibold leading-tight text-ink sm:text-[52px]">{k}</span>
          <span lang="ja" className="font-jp block text-[22px] leading-tight text-muted sm:text-[30px]">{toKatakana(k)}</span>
          <span className="mt-2 block text-sm text-accent">{'aiueo'[i]}</span>
        </li>
      ))}
    </ul>
  );
}

function LevelGuide({ locale }: { locale: Locale }) {
  const nf = numberFormat(locale);
  const m = LEVEL_GUIDE[locale];
  return (
    <ol className="divide-y divide-line">
      {LEVELS.map((level, i) => (
        <li key={level} className="flex items-baseline gap-5 py-3.5 first:pt-0 last:pb-0">
          <span className="w-10 shrink-0 text-xl font-semibold" style={{ color: LEVEL_COLORS[level] }}>{LEVEL_LABELS[level]}</span>
          <span className="min-w-0 flex-1 text-[15px] text-ink">{m.can[i]}</span>
          <span className="shrink-0 text-right text-sm text-muted">
            {nf.format(WORD_COUNTS[level])} {m.words}
            {level === 'n5' && <span className="block font-semibold text-accent">{m.free}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** One sentence cut into its words, each over its meaning. */
function Sentence({ locale }: { locale: Locale }) {
  const words = ['私', 'は', '水', 'を', '飲みます'];
  const readings = ['watashi', 'wa', 'mizu', 'o', 'nomimasu'];
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-6 sm:gap-x-8">
      {words.map((w, i) => {
        const particle = i === 1 || i === 3;
        return (
          <li key={w}>
            <span lang="ja" className={`font-jp block text-[26px] font-semibold leading-tight sm:text-[44px] ${particle ? 'text-accent' : 'text-ink'}`}>{w}</span>
            <span className="mt-2 block text-sm text-accent">{readings[i]}</span>
            <span className="block text-sm text-muted">{TRAIN[locale][i]}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** The widget as the Lock Screen shows it, at the size of a real one. */
function Widget({ locale }: { locale: Locale }) {
  const w = N5_SAMPLE[7];
  return (
    <div className="mx-auto w-full max-w-[340px] rounded-[36px] bg-[#27406B] px-6 pb-8 pt-7 text-center lg:mx-0">
      <p aria-hidden="true" className="text-[68px] font-semibold leading-none tracking-tight text-white">9:41</p>
      <div className="mt-6 rounded-2xl bg-black/35 px-5 py-4 text-left">
        <p className="flex items-center gap-3">
          <span className="rounded-full bg-n5 px-2 py-0.5 text-xs font-bold text-black">N5</span>
          <span lang="ja" className="font-jp text-[28px] font-semibold leading-none text-white">{w.jp}</span>
        </p>
        <p className="mt-3 text-sm text-white/75"><span lang="ja" className="font-jp">りょこう</span>, {w.reading}</p>
        <p className="text-[15px] font-medium text-white">{w.meaning[locale]}</p>
      </div>
    </div>
  );
}

function ParticleGrid({ locale }: { locale: Locale }) {
  return (
    <ul className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3 lg:grid-cols-4">
      {PARTICLES.map((p) => (
        <li key={p.jp} className="flex items-center gap-3">
          <span lang="ja" className="font-jp w-11 shrink-0 text-[40px] font-semibold leading-none text-ink">{p.jp}</span>
          <span className="min-w-0 text-sm leading-snug"><span className="block text-accent">{p.reading}</span><span className="text-muted">{p.meaning[locale]}</span></span>
        </li>
      ))}
    </ul>
  );
}

function OneToTen() {
  return (
    <ol className="grid grid-cols-5 gap-x-2 gap-y-8 text-center">
      {DIGITS.map(([jp, reading], i) => {
        const n = i + 1;
        const rods = n === 10 ? [1, 0] : [n];
        return (
          <li key={jp}>
            <svg viewBox={`0 0 ${rods.length * 68} 284`} aria-hidden="true" className="mx-auto h-[104px] sm:h-[128px]">
              <rect width="100%" height="284" rx="8" fill="#EFE9DA" />
              {rods.map((d, k) => <Rod key={k} digit={d} x={34 + k * 68} y={0} h={284} on="#D8492F" off="#B98555" />)}
              <rect y="80" width="100%" height="14" fill="#4A3026" />
            </svg>
            <p className="mt-3 text-ink"><span lang="ja" className="font-jp text-[26px] font-semibold">{jp}</span> <span className="text-sm text-muted">{n}</span></p>
            <p className="text-sm text-accent">{reading}</p>
          </li>
        );
      })}
    </ol>
  );
}

function BuiltNumbers() {
  return (
    <ul className="divide-y divide-line">
      {BUILT.map((b) => (
        <li key={b.n} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0 sm:gap-8">
          <span className="w-10 shrink-0 text-2xl font-semibold text-ink">{b.n}</span>
          <span className="flex flex-1 gap-4 sm:gap-6">
            {b.parts.map(([jp, v], i) => (
              <span key={i} className="text-center">
                <span lang="ja" className={`font-jp block text-[30px] font-semibold leading-tight ${jp === '十' ? 'text-accent' : 'text-ink'}`}>{jp}</span>
                <span className="block text-sm text-muted">{v}</span>
              </span>
            ))}
          </span>
          <span className="shrink-0 text-sm text-accent">{b.reading}</span>
        </li>
      ))}
    </ul>
  );
}

function Counters({ locale }: { locale: Locale }) {
  return (
    <div className="space-y-8">
      {COUNTERS.map((c) => (
        <div key={c.kind}>
          <p className="text-sm text-muted">{c.label[locale]}</p>
          <ul className="mt-3 grid grid-cols-3 gap-4">
            {c.items.map(([jp, reading], i) => (
              <li key={jp}>
                <svg viewBox="0 0 120 44" aria-hidden="true" className="h-10 w-auto">
                  {Array.from({ length: i + 1 }, (_, k) =>
                    c.kind === 'person'
                      ? <g key={k} transform={`translate(${k * 38 + 18} 0)`} fill="#9CC3CF"><circle cy="11" r="10" /><path d="M-16 44q0-20 16-20t16 20Z" /></g>
                      // An onigiri: rice, and the nori it is held by.
                      : <g key={k} transform={`translate(${k * 38 + 18} 0)`}><path d="M-3 5q3-4 6 0l13 27q3 9-6 9h-20q-9 0-6-9Z" fill="#EFE9DA" /><path d="M-6 25H6v16H-6Z" fill="#234A41" /></g>,
                  )}
                </svg>
                <p lang="ja" className="font-jp mt-2 text-[24px] font-semibold text-ink">{jp}</p>
                <p className="text-sm text-accent">{reading}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Furigana() {
  return (
    <p lang="ja" className="font-jp text-[34px] font-semibold leading-[2] text-ink sm:text-[46px]">
      <ruby>友達<rt className="text-[0.36em] font-medium text-accent">ともだち</rt></ruby>と
      <ruby>漫画<rt className="text-[0.36em] font-medium text-accent">まんが</rt></ruby>を
      <ruby>読<rt className="text-[0.36em] font-medium text-accent">よ</rt></ruby>む。
    </p>
  );
}

function Contractions({ locale }: { locale: Locale }) {
  return (
    <ul className="divide-y divide-line">
      {CONTRACTIONS.map((c) => (
        <li key={c.to} className="py-4 first:pt-0 last:pb-0">
          <p lang="ja" className="font-jp flex flex-wrap items-baseline gap-x-5">
            <span className="text-lg text-muted line-through decoration-1">{c.from}</span>
            <span className="text-[28px] font-semibold text-ink">{c.to}</span>
          </p>
          <p className="mt-1 text-[15px] text-ink">{c.meaning[locale]}</p>
          <p className="text-sm text-accent">{c.reading}</p>
        </li>
      ))}
    </ul>
  );
}


/** One verb per group, with its group named under the meaning. */
function VerbGroups({ locale }: { locale: Locale }) {
  const ui = VERB_UI[locale];
  const sample = ['飲む', '食べる', 'する'].map((jp) => VERBS.find((v) => v.jp === jp)!);
  return (
    <Rows
      items={sample.map((v) => ({
        jp: v.jp,
        reading: v.romaji,
        meaning: `${v.meaning[locale]} · ${ui.groups[v.group - 1]}`,
      }))}
    />
  );
}

/** The four forms of nomu that matter first. */
function VerbForms({ locale }: { locale: Locale }) {
  const ui = VERB_UI[locale];
  const nomu = VERBS.find((v) => v.jp === '飲む')!;
  return (
    <Rows
      items={[
        { jp: nomu.jp, reading: nomu.romaji, meaning: nomu.meaning[locale] },
        { jp: nomu.te, reading: nomu.teRomaji, meaning: ui.teForm },
        { jp: nomu.nai, reading: nomu.naiRomaji, meaning: ui.negative },
        { jp: nomu.ta, reading: nomu.taRomaji, meaning: ui.past },
      ]}
    />
  );
}

/** Polite masu forms, the safe default. */
function VerbPolite({ locale }: { locale: Locale }) {
  const items = [
    { jp: '飲みます', reading: 'nomimasu', base: '飲む' },
    { jp: '食べます', reading: 'tabemasu', base: '食べる' },
    { jp: '行きます', reading: 'ikimasu', base: '行く' },
  ];
  return (
    <Rows
      items={items.map((it) => ({
        jp: it.jp,
        reading: it.reading,
        meaning: VERBS.find((v) => v.jp === it.base)!.meaning[locale],
      }))}
    />
  );
}

/** The exhibits of a page, by section index. */
export function exhibitsFor(page: LearnPageKey, locale: Locale): (ReactNode | undefined)[] {
  switch (page) {
    case 'japanese-phrases':
      return [GREETINGS, POLITE, ASKING].map((items, i) => <Rows key={i} items={local(items, locale)} />);
    case 'japanese-for-travel':
      return [TRANSPORT, EATING, STUCK].map((items, i) => <Rows key={i} items={local(items, locale)} />);
    case 'japanese-for-beginners':
      return [<KanaPairs key="k" />, <Rows key="w" items={local(N5_SAMPLE.slice(0, 5), locale)} />, <Rows key="p" items={local([GREETINGS[1], POLITE[0], POLITE[1], ASKING[2]], locale)} />];
    case 'learn-japanese':
      return [<KanaPairs key="k" />, <LevelGuide key="l" locale={locale} />, <Widget key="w" locale={locale} />, <Sentence key="s" locale={locale} />];
    case 'japanese-grammar':
      return [<Sentence key="s" locale={locale} />, <ParticleGrid key="p" locale={locale} />, <Rows key="g" items={local(GO, locale)} />];
    case 'japanese-verbs':
      return [<VerbGroups key="g" locale={locale} />, <VerbForms key="f" locale={locale} />, <VerbPolite key="p" locale={locale} />];
    case 'japanese-numbers':
      return [<OneToTen key="t" />, <BuiltNumbers key="b" />, <Counters key="c" locale={locale} />];
    case 'japanese-vocabulary':
      return [<LevelGuide key="l" locale={locale} />, <Rows key="w" items={local(N5_SAMPLE, locale)} />, <Widget key="p" locale={locale} />];
    case 'jlpt-vocabulary':
      return [<Rows key="s" items={stripWords(locale)} />, <Rows key="w" items={local(N5_SAMPLE.slice(0, 5), locale)} />];
    case 'jlpt-preparation':
      return [<LevelGuide key="l" locale={locale} />, <Widget key="w" locale={locale} />];
    case 'japanese-flashcards':
      return [undefined, <Widget key="w" locale={locale} />];
    case 'anime-japanese-phrases':
      return [<AnimeRegister key="g" locale={locale} register="green" />, <AnimeRegister key="y" locale={locale} register="yellow" />, <AnimeRegister key="r" locale={locale} register="red" />, <AnimeTones key="t" locale={locale} />];
    case 'read-manga-in-japanese':
      return [<Furigana key="f" />, undefined, <Contractions key="c" locale={locale} />];
    default:
      return [];
  }
}
