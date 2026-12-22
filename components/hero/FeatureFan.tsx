import Image from 'next/image';
import type { CSSProperties } from 'react';
import { HERO_CARDS, HERO_CARD_COPY, HERO_CARD_WORDS, heroCardImage } from '@/lib/hero-cards';
import type { Locale } from '@/lib/i18n';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/site';
import { webAppLink } from '@/lib/web-app';
import { WEB_COPY } from '@/lib/web-copy';

// Sideways step, tilt and drop of each card, left to right. The stylesheet
// scales the whole fan for narrower screens.
const PLACES = [
  { x: -440, r: -11, y: 98, z: 1 },
  { x: -228, r: -5.5, y: 44, z: 2 },
  { x: 0, r: 0, y: 0, z: 5 },
  { x: 228, r: 5.5, y: 44, z: 2 },
  { x: 440, r: 11, y: 98, z: 1 },
];

function Cta({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} data-store-cta className="fan-cta">
      {label}
      <span aria-hidden className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#15160F]">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#fff" strokeWidth="2.6">
          <path d="M7 17 17 7M9 7h8v8" />
        </svg>
      </span>
    </a>
  );
}

/**
 * What Yumo does, as five Japanese verbs explained the way the app explains a
 * word: kanji, kana, romaji, meaning. They are fanned out and cut off by the
 * bottom of the hero.
 */
export function FeatureFan({ locale }: { locale: Locale }) {
  const t = WEB_COPY[locale];
  return (
    <div className="feature-fan">
      <ul>
        {HERO_CARDS.map((card, i) => {
          const place = PLACES[i];
          const side = Math.abs(i - 2);
          const word = HERO_CARD_WORDS[card];
          const copy = HERO_CARD_COPY[locale][card];
          return (
            <li
              key={card}
              className={`feature-card ${['feature-card-main', 'feature-card-side', 'feature-card-outer'][side]} ${
                i > 2 ? 'text-right' : ''
              }`}
              style={
                {
                  '--x': `${place.x}px`,
                  '--r': `${place.r}deg`,
                  '--y': `${place.y}px`,
                  '--delay': `${0.2 + side * 0.08}s`,
                  zIndex: place.z,
                } as CSSProperties
              }
            >
              <Image
                src={heroCardImage(card)}
                alt=""
                fill
                sizes="286px"
                priority={side === 0}
                className="object-cover"
              />
              <div className="feature-word">
                <p
                  lang="ja"
                  className={`feature-word-kanji font-jp ${word.kanji.length > 3 ? 'feature-word-long' : ''}`}
                >
                  {word.kanji}
                </p>
                <p lang="ja" className="feature-word-kana font-jp">
                  {word.kana}
                </p>
                <p lang="ja-Latn" className="feature-word-romaji">
                  {word.romaji}
                </p>
                <p className="feature-word-meaning">{copy.meaning}</p>
                <p className="feature-word-definition">{copy.definition}</p>
              </div>
            </li>
          );
        })}
      </ul>
      {/* An Android phone cannot install the iPhone app: it gets the web app,
          or Google Play once it lists Yumo. */}
      {APP_STORE_URL !== '' && (
        <>
          <span className="on-desktop">
            <Cta href={APP_STORE_URL} label={t.forIphone} />
          </span>
          <span className="on-ios">
            <Cta href={APP_STORE_URL} label={t.forIphone} />
          </span>
        </>
      )}
      <span className="on-android">
        <Cta
          href={PLAY_STORE_URL || webAppLink(locale)}
          label={PLAY_STORE_URL === '' ? t.open : t.downloadAndroid}
        />
      </span>
    </div>
  );
}
