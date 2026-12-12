'use client';

import { motion } from 'framer-motion';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import type { Dictionary, Locale } from '@/lib/i18n';
import { DURATION, EASE } from '@/lib/motion';
import { APP_STORE_RATING, APP_STORE_URL, PLAY_STORE_URL, STORY_MAKER_LIVE, TRANSLATOR_LIVE } from '@/lib/site';
import { AppleLogo } from '@/components/ui/AppleLogo';
import { Button } from '@/components/ui/Button';
import { SentenceBox } from '@/components/ui/SentenceBox';
import { WEB_APP_LIVE, webAppLink } from '@/lib/web-app';
import { WEB_COPY } from '@/lib/web-copy';
import { WordFan } from './WordFan';

const LEDE = 'mx-auto mt-6 max-w-[38rem] text-[17px] leading-relaxed text-muted';
const UNDER = 'mt-4 text-[14px] text-muted';

/**
 * Under the headline once the web app is out, one version per device: a
 * computer writes its first sentence right here, an iPhone gets the App Store,
 * an Android phone the web app (or Google Play once it lists the app).
 */
function WebEntry({ locale, lede }: { locale: Locale; lede: string }) {
  const t = WEB_COPY[locale];
  return (
    <>
      <div className="on-desktop">
        <p className={LEDE}>{t.heroLede}</p>
        <div className="mx-auto mt-7 max-w-[640px]">
          <SentenceBox locale={locale} />
        </div>
        {APP_STORE_URL !== '' && (
          <p className={UNDER}>
            {t.lockScreenLead}{' '}
            <a href={APP_STORE_URL} className="whitespace-nowrap text-accent underline-offset-4 hover:underline">
              <AppleLogo className="-mt-1 mr-1 inline h-4 w-4" />
              {t.forIphone} →
            </a>
          </p>
        )}
      </div>

      <div className="on-ios">
        <p className={LEDE}>{lede}</p>
        {APP_STORE_URL !== '' && (
          <p data-store-cta className="mt-7">
            <Button href={APP_STORE_URL}>{t.download}</Button>
          </p>
        )}
        <p className={UNDER}>
          <a href={webAppLink(locale)} className="text-ink underline underline-offset-4">
            {t.orBrowser}
          </a>
        </p>
      </div>

      <div className="on-android">
        <p className={LEDE}>{PLAY_STORE_URL === '' ? t.androidLede : lede}</p>
        <p data-store-cta className="mt-7">
          <Button href={PLAY_STORE_URL || webAppLink(locale)}>{PLAY_STORE_URL === '' ? t.open : t.downloadAndroid}</Button>
        </p>
        {PLAY_STORE_URL === '' && <p className={UNDER}>{t.androidSoon}</p>}
      </div>
    </>
  );
}

export function Hero({
  locale,
  t,
  getApp,
}: {
  locale: Locale;
  t: Dictionary['hero'];
  getApp: string;
}) {
  const reduced = useReducedMotion();

  const enter = (delay: number) =>
    reduced
      ? // Not {}: the static HTML starts hidden, so the resting state has to be
        // set here or the text would stay invisible.
        { animate: { opacity: 1, y: 0, filter: 'blur(0px)' }, transition: { duration: 0 } }
      : {
          initial: { opacity: 0, y: 16, filter: 'blur(8px)' },
          animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
          transition: { duration: DURATION.slow, ease: EASE, delay },
        };

  return (
    <header className="hero-glow relative -mt-[72px] overflow-hidden pt-[112px] md:pt-[128px]">
      <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-6 text-center">
        <motion.p {...enter(0)} className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[13px] text-muted">
          <span aria-hidden className="tracking-[0.1em] text-accent">
            ★★★★★
          </span>
          <span>
            <b className="font-semibold text-ink">{APP_STORE_RATING}</b> {t.onStore}
          </span>
          {/* The newest feature takes the "New" line: the Translator once it
              is out, the story maker before it. */}
          {TRANSLATOR_LIVE ? (
            <>
              <span aria-hidden className="opacity-40">
                —
              </span>
              <a href="#translator" className="text-accent underline-offset-4 hover:underline">
                {t.isNewTranslator} →
              </a>
            </>
          ) : (
            STORY_MAKER_LIVE && (
              <>
                <span aria-hidden className="opacity-40">
                  —
                </span>
                <span>{t.isNew}</span>
              </>
            )
          )}
        </motion.p>

        <motion.h1
          {...enter(0.05)}
          className="mt-5 text-[44px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[76px]"
        >
          {/* The brand and what it is, inside the H1: the page Google should
              show for "yumo" has to say Yumo in its main heading. Search
              Console showed /support taking that query, whose H1 did. */}
          <span className="mb-4 block text-[15px] font-medium leading-snug tracking-normal text-muted md:text-[17px]">
            {t.brandLine}
          </span>
          {t.titleLead}
          <br />
          <span className="font-serif text-[1.1em] font-normal italic tracking-[-0.01em] text-accent">
            {t.titleAccent}
          </span>
        </motion.h1>

        {WEB_APP_LIVE ? (
          <motion.div {...enter(0.15)} className="w-full">
            <WebEntry locale={locale} lede={t.ledeTranslator} />
          </motion.div>
        ) : (
          <motion.p {...enter(0.15)} className={LEDE}>
            {TRANSLATOR_LIVE ? t.ledeTranslator : STORY_MAKER_LIVE ? t.ledeWithShare : t.lede}
          </motion.p>
        )}
      </div>

      {/* With the web app out, the buttons above replace the one on the card. */}
      <WordFan locale={locale} getApp={WEB_APP_LIVE ? null : getApp} />
    </header>
  );
}
