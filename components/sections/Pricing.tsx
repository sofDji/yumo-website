import type { ReactNode } from 'react';
import { Reveal } from '@/components/layout/Reveal';
import { Section } from '@/components/layout/Section';
import { LevelStrip } from '@/components/pricing/LevelStrip';
import { StoreCta } from '@/components/ui/StoreCta';
import { LocalPrice } from '@/components/ui/LocalPrice';
import { fill, type Dictionary, type Locale } from '@/lib/i18n';
import { CREDIT_PACKS, FREE_TRANSLATIONS, TRANSLATOR_LIVE } from '@/lib/site';
import { cumulativeWords, LEVEL_COLORS, totalWordsLabel, WORD_COUNTS } from '@/lib/tokens';

// Every claim below is taken from resolveFrequency and resolveLevelForWindow
// in the app's src/lib/scheduler.ts. Do not adjust without re-reading them —
// an earlier design doc described Browse as fully free and the code does not.


function Tier({
  name,
  price,
  suffix,
  strip,
  items,
  featured = false,
}: {
  name: string;
  price: ReactNode;
  suffix?: string;
  strip: ReactNode;
  items: string[];
  featured?: boolean;
}) {
  return (
    <div
      className={`flex h-full flex-col rounded-2xl bg-surface p-8 ${
        featured ? 'border-2 border-accent/30 shadow-lift' : 'border border-line shadow-soft'
      }`}
    >
      <p
        className={`text-sm font-semibold uppercase tracking-wider ${
          featured ? 'text-accent' : 'text-muted'
        }`}
      >
        {name}
      </p>

      <p className="mt-2 text-4xl font-semibold">
        {price}
        {/* "once" is the whole argument against every subscription this app
            sits beside, so it wears the page's accent voice rather than the
            small grey type it used to. */}
        {suffix && (
          <span className="ml-2 font-serif text-2xl font-normal italic text-accent">{suffix}</span>
        )}
      </p>

      <div className="mt-7">{strip}</div>

      <ul className="mt-7 space-y-3 border-t border-line pt-7 text-[15px] text-muted">
        {items.map((f) => (
          <li key={f} className="flex gap-3">
            <span aria-hidden className="text-accent">
              ·
            </span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Pricing({
  locale,
  t,
  cta,
  nf,
  words,
}: {
  locale: Locale;
  t: Dictionary['pricing'];
  cta: Dictionary['cta'];
  nf: Intl.NumberFormat;
  /** The levels section's "{n} words" template, reused rather than translated
   *  a second time so the strip reads the same in both locales. */
  words: string;
}) {
  const total = totalWordsLabel(nf);
  const n5 = nf.format(WORD_COUNTS.n5);

  // Formatted here: Intl.NumberFormat is a class instance, and only plain
  // values cross into a client component.
  const counts = cumulativeWords().map((n) => fill(words, { n: nf.format(n) }));

  return (
    <Section
      id="pricing"
      eyebrow={t.eyebrow}
      title={
        <>
          {t.titleLead} <span className="font-serif font-normal italic">{t.titleAccent}</span>
        </>
      }
      lede={t.lede}
    >
      <div className={`grid gap-5 md:grid-cols-2 ${TRANSLATOR_LIVE ? 'lg:grid-cols-3' : ''}`}>
        <Reveal>
          <Tier
            name={t.freeName}
            price={<LocalPrice locale={locale} free />}
            strip={<LevelStrip counts={counts} />}
            items={t.free
              // The weekly translations line belongs to the Translator.
              .filter((s) => TRANSLATOR_LIVE || !s.includes('{free}'))
              .map((s) => fill(s, { n5, total, free: String(FREE_TRANSLATIONS) }))}
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative h-full">
            {/* Static washes, never animated — the same rule the hero's blooms
                follow. They are what makes the paid card the warm one without
                resorting to a badge. Deliberately NOT clipped: bounding the
                glow draws a faint rectangle behind the card, which is the one
                thing a bloom must never look like. body has overflow-x hidden,
                so the spill costs nothing. */}
            <div aria-hidden className="pointer-events-none absolute -inset-4">
              <div
                className="absolute -left-8 top-2 h-56 w-56 rounded-full opacity-[0.20] blur-[90px]"
                style={{ background: LEVEL_COLORS.n5 }}
              />
              <div
                className="absolute -right-6 bottom-0 h-52 w-52 rounded-full opacity-[0.16] blur-[100px]"
                style={{ background: LEVEL_COLORS.n2 }}
              />
            </div>

            <div className="relative h-full">
              <Tier
                name={t.proName}
                // The visitor's own storefront price, from the App Store
                // Connect schedule in lib/app-store-prices.
                price={<LocalPrice locale={locale} />}
                suffix={t.once}
                strip={<LevelStrip counts={counts} pro />}
                items={t.pro.map((s) => fill(s, { n5, total }))}
                featured
              />
            </div>
          </div>
        </Reveal>

        {TRANSLATOR_LIVE && (
          <Reveal delay={0.16} className="md:col-span-2 lg:col-span-1">
            <PlusTier locale={locale} t={t.plus} />
          </Reveal>
        )}
      </div>

      <div className="mt-12 flex justify-center">
        <StoreCta t={cta} />
      </div>
    </Section>
  );
}

/**
 * Pro+, the Translator's subscription, with the credit packs under it for
 * whoever would rather not subscribe. Every price is the visitor's own
 * storefront's, from data/prices through lib/app-store-prices.
 */
function PlusTier({ locale, t }: { locale: Locale; t: Dictionary['pricing']['plus'] }) {
  const packs = { 10: 'credits10', 30: 'credits30', 100: 'credits100' } as const;

  return (
    <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-8 shadow-soft">
      <p className="text-sm font-semibold uppercase tracking-wider text-muted">
        {t.name} <span className="font-normal normal-case tracking-normal text-accent">· {t.tag}</span>
      </p>

      <p className="mt-2 text-4xl font-semibold">
        <LocalPrice locale={locale} product="plusMonthly" />
        <span className="ml-2 text-base font-normal text-muted">{t.month}</span>
      </p>
      <p className="mt-2 text-[14px] text-muted">
        <FillPrice template={t.orYearly} locale={locale} product="plusYearly" />
      </p>

      <ul className="mt-7 space-y-3 border-t border-line pt-7 text-[15px] text-muted">
        {t.items.map((f) => (
          <li key={f} className="flex gap-3">
            <span aria-hidden className="text-accent">
              ·
            </span>
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-7">
        <p className="text-[13px] text-muted">{t.creditsLead}</p>
        <ul className="mt-3 grid grid-cols-3 gap-2 text-center">
          {CREDIT_PACKS.map((n) => (
            <li key={n} className="rounded-xl border border-line px-2 py-2.5">
              <span className="block text-[12px] text-muted">{fill(t.credits, { n: String(n) })}</span>
              <span className="mt-0.5 block text-[15px] font-semibold text-ink">
                <LocalPrice locale={locale} product={packs[n]} />
              </span>
              <span className="block text-[11px] text-muted">
                <FillPrice template={t.each} locale={locale} product={packs[n]} per={n} />
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[12px] text-muted">{t.cancel}</p>
      </div>
    </div>
  );
}

/** A sentence with a {price} in it, the price localised like the others. */
function FillPrice({
  template,
  ...price
}: { template: string } & Parameters<typeof LocalPrice>[0]) {
  const [before, after = ''] = template.split('{price}');
  return (
    <>
      {before}
      <LocalPrice {...price} />
      {after}
    </>
  );
}
