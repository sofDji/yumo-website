import type { ReactNode } from 'react';
import { HomeScreen } from '@/components/illustrations/HomeScreen';
import { LockScreen } from '@/components/illustrations/LockScreen';
import { Section } from '@/components/layout/Section';
import { Tabs } from '@/components/ui/Tabs';
import { localePath, type Dictionary, type Locale } from '@/lib/i18n';
import { HOME_COPY } from '@/lib/home-copy';
import { WIDGET_COPY } from '@/lib/reference/widget-copy';
import type { SiteWord } from '@/lib/select-words';
import { WORDS } from '@/lib/words';

// The Lock Screen card is about Mondays, so its word is spelled out; the two
// home screens take theirs from the site's sample, with a fallback.
const MONDAY: SiteWord = {
  id: 239,
  kanji: '月曜日',
  kana: 'げつようび',
  romaji: 'getsuyoubi',
  meaning: { en: 'Monday', fr: 'lundi', de: 'Montag', es: 'lunes', ko: '월요일', vi: 'thứ hai' },
  level: 'n5',
};
const n5 = WORDS.filter((w) => w.level === 'n5');
const TOMORROW = WORDS.find((w) => w.kanji === '明日') ?? n5[0];
const RAIN = WORDS.find((w) => w.kanji === '雨') ?? n5[1];

type Point = { h: string; p: string };

/**
 * The Lock Screen and Home Screen sections, as one: a tab per place the
 * widget goes. Every claim is the old sections' own copy, regrouped.
 */
export function WidgetsSection({
  locale,
  lock,
  home,
  themes,
}: {
  locale: Locale;
  lock: Dictionary['lockScreen'];
  home: Dictionary['homeScreen'];
  themes: Point;
}) {
  const c = HOME_COPY[locale].widgets;
  const guide = (
    <a
      href={localePath(locale, 'japanese-widget')}
      className="inline-block text-[15px] font-medium text-accent underline-offset-4 hover:underline"
    >
      {WIDGET_COPY[locale].stepsTitle} →
    </a>
  );

  const panel = (art: ReactNode, points: Point[]) => (
    <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
      <div>{art}</div>
      <div className="space-y-6">
        {points.map((pt) => (
          <div key={pt.h} className="border-b border-[#1f1f1f] pb-6">
            <h3 className="text-lg font-semibold">{pt.h}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{pt.p}</p>
          </div>
        ))}
        <p className="flex flex-wrap gap-2 text-[13px]" aria-hidden>
          <span className="rounded-full bg-accent px-3 py-1.5 font-semibold text-[#15160F]">6 h</span>
          <span className="rounded-full border border-line px-3 py-1.5">12 h</span>
          <span className="rounded-full border border-line px-3 py-1.5">24 h</span>
          <span className="rounded-full border border-dashed border-[#3a3a3a] px-3 py-1.5 text-muted">
            {c.proRhythm}
          </span>
        </p>
        {guide}
      </div>
    </div>
  );

  return (
    <Section
      id="widgets"
      eyebrow={c.eyebrow}
      title={
        <>
          {c.titleLead} <span className="font-sans font-semibold not-italic text-accent">{c.titleAccent}</span>
        </>
      }
      lede={c.lede}
    >
      <Tabs
        label={c.tabsLabel}
        tabs={[
          {
            id: 'lock',
            label: c.tabs.lock,
            panel: panel(<LockScreen word={MONDAY} locale={locale} t={lock} />, lock.points.slice(0, 3)),
          },
          {
            id: 'home',
            label: c.tabs.home,
            panel: panel(<HomeScreen word={TOMORROW} locale={locale} />, [home.points[0], themes, home.points[2]]),
          },
          {
            id: 'android',
            label: c.tabs.android,
            panel: panel(<HomeScreen word={RAIN} locale={locale} />, [home.points[1], lock.points[3]]),
          },
        ]}
      />
    </Section>
  );
}
