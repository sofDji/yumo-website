import Image from 'next/image';
import type { ReactNode } from 'react';
import { Reveal } from '@/components/layout/Reveal';
import { Section } from '@/components/layout/Section';
import { fill, type Dictionary, type Locale } from '@/lib/i18n';
import { HOME_COPY } from '@/lib/home-copy';
import type { SiteWord } from '@/lib/select-words';
import { LEVEL_LABELS } from '@/lib/tokens';
import { SaasCta } from '@/components/reference/SaasCta';

// The quiz and the Lock Screen speak of the same word, so the four steps read
// as one word's way through the app. Spelled out: the site's word sample does
// not carry these three.
const MOVIE: SiteWord = {
  id: 0,
  kanji: '映画',
  kana: 'えいが',
  romaji: 'eiga',
  meaning: {
    en: 'movie',
    fr: 'film',
    de: 'Film',
    es: 'película',
    ko: '영화',
    vi: 'phim',
  },
  level: 'n5',
};
const DISTRACTORS = [
  { kanji: '友達', kana: 'ともだち', romaji: 'tomodachi' },
  { kanji: '料理', kana: 'りょうり', romaji: 'ryouri' },
];

/**
 * The whole app as one loop: translate, understand, practise, remember. Steps
 * one and two are the app's own screens; three and four are drawn, since the
 * site has no screenshot of a quiz and the Lock Screen is the widget's.
 */
export function HowItWorks({ locale, t }: { locale: Locale; t: Dictionary['translator'] }) {
  const c = HOME_COPY[locale].how;
  const visuals: ReactNode[] = [
    <Shot key="result" src="/translator/result.webp" alt={t.shots[0].alt} shift="-6%" />,
    <Shot key="breakdown" src="/translator/breakdown.webp" alt={t.shots[1].alt} shift="-5.5%" />,
    <Quiz key="quiz" locale={locale} />,
    <Lock key="lock" locale={locale} />,
  ];

  return (
    <Section
      id="how"
      eyebrow={c.eyebrow}
      title={
        <>
          {c.titleLead} <span className="font-sans font-semibold not-italic text-accent">{c.titleAccent}</span>
        </>
      }
      lede={c.lede}
    >
      <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {c.steps.map((step, i) => (
          <li key={step.title}>
            <Reveal delay={i * 0.06} className="h-full">
              <div
                className={`flex h-full flex-col overflow-hidden rounded-3xl border bg-[#111] ${
                  i === 3 ? 'border-accent/35' : 'border-line'
                }`}
              >
                <div className="relative h-[300px] overflow-hidden bg-[radial-gradient(120%_80%_at_50%_100%,rgba(233,236,165,0.16),rgba(233,236,165,0)_60%)]">
                  <div className="absolute inset-x-0 top-[30px] mx-auto h-[300px] w-[200px] overflow-hidden rounded-t-[28px] border-[5px] border-b-0 border-[#1f1f1f] bg-black shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
                    {visuals[i]}
                  </div>
                </div>
                <div className="px-6 pb-7 pt-6">
                  <p className="font-sans text-[22px] font-semibold not-italic text-accent" aria-hidden>
                    0{i + 1}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{step.body}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
      <p className="mt-6 inline-block rounded-full border border-line px-4 py-2 text-[13px] text-muted">{c.note}</p>
      <SaasCta locale={locale} />
    </Section>
  );
}

/** The top of one of the app's screenshots, framed as a phone. */
function Shot({ src, alt, shift }: { src: string; alt: string; shift: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={600}
      height={1298}
      sizes="200px"
      className="block h-auto w-full"
      style={{ marginTop: shift }}
    />
  );
}

/** A meaning quiz, drawn in the app's style. */
function Quiz({ locale }: { locale: Locale }) {
  const c = HOME_COPY[locale].how;
  const options = [{ ...MOVIE, right: true }, ...DISTRACTORS.map((d) => ({ ...d, right: false }))];
  return (
    <div className="flex h-full flex-col gap-3 bg-[#0a0a0a] px-3.5 py-4" aria-hidden>
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8a8a84]">{c.quizLabel} · 3 / 5</span>
        <span className="h-1 w-14 overflow-hidden rounded-full bg-[#2a2a2a]">
          <span className="block h-full w-3/5 bg-accent" />
        </span>
      </div>
      <span className="text-[13px] text-[#c9c9c2]">{fill(c.quiz, { word: MOVIE.meaning[locale] })}</span>
      <span className="flex flex-col gap-1.5">
        {options.map((o) => (
          <span
            key={o.kanji}
            className={`flex items-center justify-between rounded-xl border px-3 py-2 ${
              o.right ? 'border-accent bg-accent/10' : 'border-[#262626]'
            }`}
          >
            <span className="flex flex-col">
              <span lang="ja" className={`font-jp text-[16px] ${o.right ? 'text-accent' : ''}`}>
                {o.kanji}
              </span>
              <span className={`text-[10px] ${o.right ? 'text-[#c9c9a0]' : 'text-[#8a8a84]'}`}>
                <span lang="ja">{o.kana}</span> · {o.romaji}
              </span>
            </span>
            {o.right && (
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 text-accent"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
              >
                <path d="M5 12.5 9.5 17 19 7.5" />
              </svg>
            )}
          </span>
        ))}
      </span>
      <span className="mt-0.5 self-center rounded-full bg-accent px-4 py-2 text-[12px] font-semibold text-[#15160F]">
        {c.next} →
      </span>
    </div>
  );
}

/** The word again, on a Lock Screen, over the site's own wallpaper. */
function Lock({ locale }: { locale: Locale }) {
  return (
    <div className="relative h-full" aria-hidden>
      <Image src="/hero/n5.jpg" alt="" fill sizes="200px" className="object-cover" />
      <div className="relative flex flex-col items-center pt-7 text-white">
        <span className="text-[56px] font-semibold leading-none tracking-[-0.02em]">9:41</span>
        <span className="mt-3 flex w-[150px] flex-col gap-px rounded-2xl bg-white/20 px-3 py-2 backdrop-blur-sm">
          <span className="flex items-center gap-1.5">
            <span
              className="rounded-full bg-white px-1.5 text-[8px] font-bold"
              // N5's green, darkened to read on white.
              style={{ color: '#047857' }}
            >
              {LEVEL_LABELS[MOVIE.level]}
            </span>
            <span lang="ja" className="font-jp text-[17px] font-medium">
              {MOVIE.kanji}
            </span>
          </span>
          <span className="text-[10px] opacity-90">
            <span lang="ja">{MOVIE.kana}</span> · {MOVIE.romaji} · {MOVIE.meaning[locale]}
          </span>
        </span>
      </div>
    </div>
  );
}
