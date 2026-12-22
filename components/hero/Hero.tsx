import type { Dictionary, Locale } from '@/lib/i18n';
import { APP_STORE_RATING, STORY_MAKER_LIVE, TRANSLATOR_LIVE } from '@/lib/site';
import { SentenceBox } from '@/components/ui/SentenceBox';
import { WEB_APP_LIVE } from '@/lib/web-app';
import { WEB_COPY } from '@/lib/web-copy';
import { FeatureFan } from './FeatureFan';

const SPARKS = [
  { left: '15%', top: 350, size: 14 },
  { left: '81%', top: 150, size: 16 },
  { left: '73%', top: 420, size: 11 },
];

export function Hero({ locale, t }: { locale: Locale; t: Dictionary['hero'] }) {
  // The entrance is plain CSS (hero-enter in globals.css), so the headline shows with the
  // first paint. Animated from JavaScript, it stayed invisible until the scripts had run:
  // 5 seconds on a slow phone, and it is what Google times (LCP).
  return (
    <header className="hero-stage relative -mt-[72px] overflow-hidden pt-[100px] md:pt-[104px]">
      {SPARKS.map((s) => (
        <svg
          key={s.left}
          aria-hidden
          viewBox="0 0 20 20"
          width={s.size}
          height={s.size}
          className="absolute hidden opacity-30 lg:block"
          style={{ left: s.left, top: s.top }}
        >
          <path d="M10 0Q10.5 9.5 20 10 10.5 10.5 10 20 9.5 10.5 0 10 9.5 9.5 10 0Z" fill="#fff" />
        </svg>
      ))}

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center">
        <p className="hero-enter flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[13px] md:text-[14px]">
          <span className="text-ink/85">
            <span aria-hidden className="text-accent">
              ★{' '}
            </span>
            <b className="font-medium text-ink">{APP_STORE_RATING}</b> {t.onStore}
          </span>
          {/* The newest feature takes the "New" line: the Translator once it
              is out, the story maker before it. */}
          {(TRANSLATOR_LIVE || STORY_MAKER_LIVE) && (
            <span aria-hidden className="text-ink/60">
              —
            </span>
          )}
          {TRANSLATOR_LIVE ? (
            <a href="#translator" className="font-medium text-ink underline-offset-4 hover:underline">
              {t.isNewTranslator}
            </a>
          ) : (
            STORY_MAKER_LIVE && <span>{t.isNew}</span>
          )}
        </p>

        <h1 className="hero-enter mt-2.5 text-[clamp(28px,calc((100vw-40px)/9.3),64px)] font-semibold leading-[1.06] tracking-[-0.035em] md:text-[74px]">
          {/* The brand and what it is, inside the H1: the page Google should
              show for "yumo" has to say Yumo in its main heading. Search
              Console showed /support taking that query, whose H1 did. */}
          <span className="mb-2.5 block text-[14px] font-medium leading-snug tracking-normal text-muted md:text-[15px]">
            {t.brandLine}
          </span>
          <span className="hero-title block pb-2">
            {t.titleLead}
            <br />
            {t.titleAccent}
          </span>
        </h1>

        <p className="hero-enter mt-2 max-w-[42rem] text-[16px] leading-normal text-muted md:text-[17px]">
          {WEB_APP_LIVE
            ? WEB_COPY[locale].heroLede
            : TRANSLATOR_LIVE
              ? t.ledeTranslator
              : STORY_MAKER_LIVE
                ? t.ledeWithShare
                : t.lede}
        </p>
        {WEB_APP_LIVE && (
          <div className="hero-enter mt-6 w-full max-w-[560px] [animation-delay:0.1s]">
            <SentenceBox locale={locale} compact />
          </div>
        )}
      </div>

      <FeatureFan locale={locale} />
    </header>
  );
}
