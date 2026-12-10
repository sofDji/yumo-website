import Image from 'next/image';
import { Reveal } from '@/components/layout/Reveal';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { fill, localePath, LOCALE_NAME, LOCALES, type Dictionary, type Locale } from '@/lib/i18n';
import { TRANSLATOR_COPY } from '@/lib/reference/translator-copy';
import { APP_STORE_URL, FREE_TRANSLATIONS } from '@/lib/site';

// The app's own screens, from the translator mockups on its
// yumo-translatooooor branch: a result, one word of the breakdown, the tones.
const SHOTS = ['result', 'breakdown', 'tone'] as const;

/**
 * The Translator, app 1.4.1. Sits right after the reviews: it is the one thing
 * the other Lock Screen word apps do not have, so it is the second thing a
 * visitor should learn about Yumo, after the widget the hero already shows.
 */
export function TranslatorSection({
  locale,
  t,
  getApp,
}: {
  locale: Locale;
  t: Dictionary['translator'];
  getApp: string;
}) {
  return (
    <Section
      id="translator"
      eyebrow={t.eyebrow}
      title={
        <>
          {t.titleLead} <span className="font-serif font-normal italic text-accent">{t.titleAccent}</span>
        </>
      }
      lede={t.lede}
    >
      {/* The languages it translates from, each in its own language, and back. */}
      <ul className="-mt-8 mb-14 flex flex-wrap gap-2 text-[13px]">
        {LOCALES.map((l) => (
          <li key={l} lang={l} className="rounded-full border border-line px-3.5 py-1.5 text-muted">
            {LOCALE_NAME[l]}
          </li>
        ))}
        <li lang="ja" className="rounded-full border border-accent/40 px-3.5 py-1.5 text-accent">
          ⇄ 日本語
        </li>
      </ul>

      <div className="flex items-end justify-center gap-4 sm:gap-6">
        {SHOTS.map((shot, i) => (
          <Reveal
            key={shot}
            delay={i * 0.08}
            // The middle screen leads; on phones the two beside it step back.
            className={i === 1 ? 'w-[46%] max-w-[270px]' : 'hidden w-[30%] max-w-[230px] sm:block'}
          >
            <figure>
              <div className="overflow-hidden rounded-[28px] border-[5px] border-[#1c1c1c] bg-black shadow-lift">
                <Image
                  src={`/translator/${shot}.webp`}
                  alt={t.shots[i].alt}
                  width={600}
                  height={1298}
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-center text-[13px] text-muted">{t.shots[i].caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {t.cards.map((card, i) => (
          <Reveal key={card.title} delay={i * 0.08}>
            <div className="h-full rounded-2xl border border-line bg-surface p-7 shadow-soft">
              <h3 className="text-[15px] font-semibold">{card.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{card.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
        {APP_STORE_URL !== '' && <Button href={APP_STORE_URL}>{getApp}</Button>}
        <span className="rounded-full border border-accent/35 px-3.5 py-1.5 text-sm text-accent">
          {fill(t.free, { n: String(FREE_TRANSLATIONS) })}
        </span>
        <span className="text-[13px] text-muted">{t.fine}</span>
      </div>
      <p className="mt-6 text-[15px]">
        <a
          href={localePath(locale, 'japanese-translator')}
          className="font-medium text-accent underline-offset-4 hover:underline"
        >
          {TRANSLATOR_COPY[locale].examplesTitle} →
        </a>
      </p>
    </Section>
  );
}
