import Image from 'next/image';
import { Reveal } from '@/components/layout/Reveal';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { fill, JAPANESE_NAME, localePath, LOCALE_NAME, LOCALES, type Dictionary, type Locale } from '@/lib/i18n';
import { TRANSLATOR_COPY } from '@/lib/reference/translator-copy';
import { SentenceBox } from '@/components/ui/SentenceBox';
import { APP_STORE_URL, FREE_TRANSLATIONS, WEB_APP_URL } from '@/lib/site';
import { ON_STORE, ON_WEB, WEB_APP_LIVE, webAppLink } from '@/lib/web-app';
import { WEB_COPY } from '@/lib/web-copy';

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
  const appStore = APP_STORE_URL !== '' && <Button href={APP_STORE_URL}>{getApp}</Button>;

  return (
    <Section
      id="translator"
      eyebrow={t.eyebrow}
      title={
        <>
          {t.titleLead} <span className="font-sans font-semibold not-italic text-accent">{t.titleAccent}</span>
        </>
      }
      lede={t.lede}
      action={
        WEB_APP_LIVE ? (
          <>
            <span className={ON_STORE}>{appStore}</span>
            <span className={ON_WEB}>
              <Button href={webAppLink(locale)}>{WEB_COPY[locale].open}</Button>
            </span>
          </>
        ) : (
          appStore
        )
      }
    >
      {/* The languages it translates from, each in its own language, and back. */}
      <ul className="-mt-4 mb-8 flex flex-wrap gap-2 text-[13px]">
        {LOCALES.map((l) => (
          <li key={l} lang={l} className="rounded-full border border-line px-3.5 py-1.5 text-muted">
            {LOCALE_NAME[l]}
          </li>
        ))}
        <li className="rounded-full border border-accent/40 px-3.5 py-1.5 text-accent">⇄ {JAPANESE_NAME[locale]}</li>
      </ul>

      {WEB_APP_LIVE ? (
        <>
          <div className={ON_STORE}>
            <PhoneShots t={t} />
          </div>
          <div className={ON_WEB}>
            {/* On a computer the hero already has the box. */}
            <span className="on-android">
              <div className="mb-8">
                <SentenceBox locale={locale} />
              </div>
            </span>
            <WebShot locale={locale} phoneAlt={t.shots[1].alt} />
          </div>
        </>
      ) : (
        <PhoneShots t={t} />
      )}

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {t.cards.map((card, i) => (
          <Reveal key={card.title} delay={i * 0.08}>
            <div className="h-full rounded-2xl border border-line bg-surface p-7 shadow-soft">
              <h3 className="text-[15px] font-semibold">{card.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{card.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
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

/** The app on a phone: the one way to see it until the web app is out, and still what an iPhone sees. */
function PhoneShots({ t }: { t: Dictionary['translator'] }) {
  return (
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
  );
}

/** Yumo in a browser window, in the reader's language, with the iPhone beside it. */
function WebShot({ locale, phoneAlt }: { locale: Locale; phoneAlt: string }) {
  const t = WEB_COPY[locale];
  return (
    <Reveal>
      <figure>
        <div className="relative pb-8 pr-[7%]">
          <div className="overflow-hidden rounded-xl border border-line bg-black shadow-lift md:rounded-2xl">
            <div aria-hidden className="flex items-center gap-1.5 border-b border-line bg-surface px-3.5 py-2.5">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-2.5 w-2.5 rounded-full bg-white/15" />
              ))}
              <span className="mx-auto pr-10 text-[12px] text-muted">{WEB_APP_URL.replace(/^https?:\/\//, '')}</span>
            </div>
            <Image
              src={`/translator/web-${locale}.webp`}
              alt={t.shotAlt}
              width={1600}
              height={1000}
              className="block h-auto w-full"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-[21%] overflow-hidden rounded-[14px] border-[3px] border-[#1c1c1c] bg-black shadow-lift ring-1 ring-white/10 md:rounded-[28px] md:border-[5px]">
            <Image src="/translator/breakdown.webp" alt={phoneAlt} width={600} height={1298} className="block h-auto w-full" />
          </div>
        </div>
        <figcaption className="mt-4 text-center text-[14px] text-muted">{t.shotCaption}</figcaption>
      </figure>
    </Reveal>
  );
}
