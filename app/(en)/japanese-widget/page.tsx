import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/chrome/Footer';
import { NavBar } from '@/components/chrome/NavBar';
import { JsonLd } from '@/components/seo/JsonLd';
import { LockScreenSection } from '@/components/sections/LockScreenSection';
import { WidgetSection } from '@/components/sections/WidgetSection';
import { StoreCta } from '@/components/ui/StoreCta';
import { getDictionary, numberFormat } from '@/lib/i18n';
import { shareMetadata } from '@/lib/metadata';
import { jlptGraph } from '@/lib/schema';
import { PRO_PRICE_LABEL } from '@/lib/site';
import { totalWordsLabel, WORD_COUNTS } from '@/lib/tokens';

// The page for people who search for the widget without knowing Yumo:
// "japanese lock screen widget", "japanese word of the day widget". Search
// Console showed the home page already ranking for those, with no page that
// answers them directly. Every claim here is one the home page also makes.

const PATH = '/japanese-widget';
const TITLE = 'Japanese Word Widget for your iPhone Lock Screen — Yumo';
const DESCRIPTION =
  'A Japanese word of the day widget for the iPhone Lock Screen and Home Screen: kanji, reading and meaning, a new word every few hours, JLPT N5 to N1. Free to start.';

const nf = numberFormat('en');
const N5 = nf.format(WORD_COUNTS.n5);
const TOTAL = totalWordsLabel(nf);

const FAQ = [
  {
    q: 'Is there a Japanese word of the day widget for iPhone?',
    a: `Yes. Yumo puts a Japanese word on your iPhone Lock Screen or Home Screen, with its kanji, its reading and its meaning, and changes it on a rhythm you choose: every 6, 12 or 24 hours for free, or every 1 to 4 hours with Yumo Pro.`,
  },
  {
    q: 'Is the Japanese widget free?',
    a: `Yes. The widget, the ${N5} JLPT N5 words and the hiragana and katakana chart are free. A one-time ${PRO_PRICE_LABEL} Yumo Pro purchase unlocks all ${TOTAL} words from N5 to N1 and a faster rhythm. There is no subscription for the words.`,
  },
  {
    q: 'Can I choose my JLPT level?',
    a: 'Yes, with Yumo Pro, which opens N4 to N1. Each widget has its own level and rhythm, so you can run N5 on the Lock Screen and N3 on the Home Screen at the same time, or follow the Auto path from N5 to N1. The free version shows N5.',
  },
  {
    q: 'Does the widget need an internet connection?',
    a: 'No. Every word ships inside the app, and the word shown is worked out from the time and your settings on the phone, so the widget works in aeroplane mode. Only the example sentence on the Lock Screen and the Translator go online.',
  },
  {
    q: 'Is there a Japanese widget for Android?',
    a: 'Android phones have no Lock Screen widgets, so on Android Yumo is a resizable Home Screen widget. The Android app is not on Google Play yet.',
  },
];

const STEPS = [
  {
    h: 'On the Lock Screen',
    p: 'Install Yumo, then touch and hold your Lock Screen, tap Customize, choose the Lock Screen and tap the widget area under the time. Pick Yumo: the rectangular widget shows kanji, reading and meaning, the inline one is a single line above the clock.',
  },
  {
    h: 'On the Home Screen',
    p: 'Touch and hold an empty spot on your Home Screen, tap Edit, then Add Widget, and search for Yumo. Choose the small or medium size.',
  },
  {
    h: 'Pick a level and a rhythm',
    p: 'Open the widget’s settings to choose the JLPT level and how often the word changes. That is the whole setup: after that, you learn from screens you already look at.',
  },
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  ...shareMetadata({ locale: 'en', path: PATH, title: TITLE, description: DESCRIPTION }),
};

export default function JapaneseWidgetPage() {
  const t = getDictionary('en');

  return (
    <>
      <NavBar locale="en" t={t.nav} />

      <main>
        <JsonLd
          data={jlptGraph({
            path: PATH,
            name: 'Japanese word widget for iPhone',
            description: DESCRIPTION,
            faq: FAQ,
          })}
        />

        <header className="mx-auto w-full max-w-4xl px-6 pt-20">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            iPhone widget
          </p>
          <h1 className="text-[34px] font-semibold leading-tight tracking-tight md:text-[46px]">
            A Japanese word widget for your Lock Screen
          </h1>
          <p className="mt-6 max-w-prose text-[17px] leading-relaxed text-muted">
            Yumo puts a new Japanese word on your iPhone Lock Screen and Home Screen every few
            hours: the kanji, how to read it and what it means. You read it each time you check
            your phone, without opening an app or deciding to study. {N5} JLPT N5 words are free,
            and all {TOTAL} words from N5 to N1 come with Yumo Pro.
          </p>
          <div className="mt-10 flex justify-start">
            <StoreCta t={t.cta} />
          </div>
        </header>

        <LockScreenSection locale="en" t={t.lockScreen} />
        <WidgetSection locale="en" t={t.homeScreen} />

        <section className="mx-auto w-full max-w-4xl px-6 pb-8">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">How to add the widget</h2>
          <ol className="mt-8 space-y-7">
            {STEPS.map((step, i) => (
              <li key={step.h} className="flex gap-4">
                <span className="mt-0.5 font-serif text-lg italic text-accent">{i + 1}</span>
                <div>
                  <h3 className="text-[15px] font-medium text-ink">{step.h}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{step.p}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto w-full max-w-4xl px-6 py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">Questions about the widget</h2>
          <dl className="mt-8 space-y-7">
            {FAQ.map((item) => (
              <div key={item.q}>
                <dt className="text-[15px] font-medium text-ink">{item.q}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-muted">{item.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 text-[15px] text-muted">
            Studying for the JLPT? The{' '}
            <Link href="/jlpt/n5" className="text-accent underline-offset-4 hover:underline">
              full N5 word list
            </Link>{' '}
            is free to read, and{' '}
            <Link href="/" className="text-accent underline-offset-4 hover:underline">
              the Yumo app
            </Link>{' '}
            also has a translator that explains any sentence word by word.
          </p>
        </section>
      </main>

      <Footer locale="en" t={t.footer} />
    </>
  );
}
