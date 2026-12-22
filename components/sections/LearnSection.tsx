import Link from 'next/link';
import { Reveal } from '@/components/layout/Reveal';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { fill, localePath, type Dictionary, type Locale } from '@/lib/i18n';
import { HOME_COPY } from '@/lib/home-copy';
import { kanaCounts } from '@/lib/kana';
import { KANA_COPY } from '@/lib/reference/kana-copy';
import { sampleByLevel } from '@/lib/select-words';
import { LEVEL_COLORS, LEVEL_LABELS, LEVELS, totalWordsLabel, WORD_COUNTS } from '@/lib/tokens';
import { WORDS } from '@/lib/words';

// N2's violet as text: a shade lighter, or it is too faint on the card.
const N2_TEXT = '#9A72F7';
const MAX = Math.max(...LEVELS.map((l) => WORD_COUNTS[l]));
const SAMPLES = sampleByLevel(WORDS, 22);
const ROWS = (['n5', 'n3', 'n1'] as const).map((l) => SAMPLES[l]);
const KANA = [
  ['あ', 'a'],
  ['い', 'i'],
  ['う', 'u'],
  ['え', 'e'],
  ['お', 'o'],
] as const;

const card = 'h-full rounded-3xl border border-line bg-surface p-7 shadow-soft';

/** Levels, kana and the dictionary: what there is to learn, in one place. */
export function LearnSection({
  locale,
  t,
  nf,
}: {
  locale: Locale;
  t: Pick<Dictionary, 'levels' | 'kana' | 'browse' | 'features'>;
  nf: Intl.NumberFormat;
}) {
  const c = HOME_COPY[locale].learn;
  const total = totalWordsLabel(nf);
  const counts = { total, n5: nf.format(WORD_COUNTS.n5) };
  const small = ['audio', 'favourites', 'languages']
    .map((id) => t.features.items.find((f) => f.id === id))
    .filter((f) => f !== undefined);

  return (
    <Section
      id="learn"
      eyebrow={c.eyebrow}
      title={
        <>
          {c.titleLead} <span className="font-sans font-semibold not-italic text-accent">{c.titleAccent}</span>
        </>
      }
      lede={fill(c.lede, { total })}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <div className={`${card} flex flex-col gap-4`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold">{c.levels}</h3>
              <span className="text-[13px] text-muted">{c.auto}</span>
            </div>
            <ul className="mt-1 flex flex-col gap-2.5">
              {LEVELS.map((level) => (
                <li key={level} className="flex items-center gap-3.5 text-[13px]">
                  <span className="w-8 font-semibold" style={{ color: level === 'n2' ? N2_TEXT : LEVEL_COLORS[level] }}>
                    {LEVEL_LABELS[level]}
                  </span>
                  <span className="h-2.5 flex-1 rounded-full bg-[#2e2e2b]">
                    <span
                      className="block h-full rounded-full"
                      style={{
                        width: `${(WORD_COUNTS[level] / MAX) * 100}%`,
                        background: level === 'n5' ? LEVEL_COLORS.n5 : `${LEVEL_COLORS[level]}80`,
                      }}
                    />
                  </span>
                  <span className={`w-28 text-right ${level === 'n5' ? 'text-accent' : 'text-muted'}`}>
                    {fill(t.levels.words, { n: nf.format(WORD_COUNTS[level]) })}
                    {level === 'n5' && ` · ${c.free}`}
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-[14px] leading-relaxed text-muted">{fill(t.levels.lede, counts)}</p>
            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-2">
              <Button href={localePath(locale, 'jlpt/n5')}>{t.levels.reference.cta}</Button>
              {locale === 'en' && (
                <Link href="/jlpt" className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
                  All levels, N5 to N1
                </Link>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="md:col-span-5">
          <div className={`${card} flex flex-col gap-4`}>
            <h3 className="text-lg font-semibold">{c.kana}</h3>
            <div className="grid grid-cols-5 gap-1.5 sm:gap-2" aria-hidden>
              {KANA.map(([kana, romaji], i) => (
                <span
                  key={kana}
                  className={`flex aspect-square flex-col items-center justify-center rounded-xl border ${
                    i === 2 ? 'border-accent/50 text-accent' : 'border-line'
                  }`}
                >
                  <span lang="ja" className="font-jp text-[22px] leading-none">
                    {kana}
                  </span>
                  <span className={`mt-1 text-[10px] ${i === 2 ? '' : 'text-muted'}`}>{romaji}</span>
                </span>
              ))}
            </div>
            <p className="text-[14px] leading-relaxed text-muted">{fill(t.kana.points[0].p, kanaCounts(locale))}</p>
            <p className="text-[14px] leading-relaxed text-muted">{t.kana.points[1].p}</p>
            <p className="mt-auto flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-medium">
              {(['hiragana', 'katakana'] as const).map((script) => (
                <a
                  key={script}
                  href={localePath(locale, script)}
                  className="text-accent underline-offset-4 hover:underline"
                >
                  {KANA_COPY[locale].h1[script]} →
                </a>
              ))}
            </p>
          </div>
        </Reveal>

        <Reveal className="md:col-span-7">
          <div className={`${card} flex flex-col gap-4`}>
            <h3 className="text-lg font-semibold">{c.dictionary}</h3>
            <div aria-hidden>
              <div className="flex items-center gap-2.5 rounded-2xl border border-line bg-[#0b0b0b] px-4 py-3 text-[14px] text-muted">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                {t.browse.searchPlaceholder}
              </div>
              <ul className="mt-1">
                {ROWS.map((w) => (
                  <li key={w.id} className="flex items-center gap-3 border-b border-[#1f1f1f] px-1 py-2.5">
                    <span lang="ja" className="w-16 shrink-0 font-jp text-[19px]">
                      {w.kanji}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[13px] text-muted">
                      <span lang="ja">{w.kana}</span> · {w.romaji} · {w.meaning[locale]}
                    </span>
                    <span
                      className="rounded-full px-1.5 py-0.5 text-[10px] font-bold text-black"
                      style={{ background: LEVEL_COLORS[w.level] }}
                    >
                      {LEVEL_LABELS[w.level]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-[14px] leading-relaxed text-muted">{fill(t.browse.points[0].p, counts)}</p>
            <p className="text-[14px] leading-relaxed text-muted">{fill(t.browse.points[1].p, counts)}</p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-4 md:col-span-5">
          {small.map((f, i) => (
            <Reveal key={f.id} delay={i * 0.06} className="flex-1">
              <div className="h-full rounded-3xl border border-line bg-surface px-7 py-6 shadow-soft">
                <h3 className="text-[16px] font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{f.body.replace(/&apos;/g, '’')}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
