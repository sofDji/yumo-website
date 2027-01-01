import { LockScreenSection } from '@/components/sections/LockScreenSection';
import { WidgetSection } from '@/components/sections/WidgetSection';
import { AppCta } from '@/components/ui/StoreCta';
import { plain } from '@/components/jlpt/Rich';
import { fill, getDictionary, localePath, numberFormat, type Locale } from '@/lib/i18n';
import { WIDGET_COPY } from '@/lib/reference/widget-copy';
import { jlptGraph } from '@/lib/schema';
import { FREE_TRANSLATIONS, PRO_PRICE_LABEL } from '@/lib/site';
import { totalWordsLabel, WORD_COUNTS } from '@/lib/tokens';
import { PriceText, RefShell } from './RefShell';

export { widgetMetadata } from '@/lib/reference/metadata';

// ——— The widget guide ————————————————————————————————————————————————————————

function widgetValues(locale: Locale) {
  const nf = numberFormat(locale);
  return {
    n5: nf.format(WORD_COUNTS.n5),
    total: totalWordsLabel(nf),
    free: nf.format(FREE_TRANSLATIONS),
  };
}

export function WidgetPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const copy = WIDGET_COPY[locale];
  const values = widgetValues(locale);
  // On the page {price} becomes the visitor's own App Store price; in the
  // JSON-LD it is the US price, like the rest of the structured data.
  const faq = copy.faq.map((item) => ({ q: item.q, a: fill(item.a, values) }));
  const graphFaq = faq.map((item) => ({ q: item.q, a: fill(item.a, { price: PRO_PRICE_LABEL }) }));

  return (
    <RefShell
      locale={locale}
      navPath="japanese-widget"
      current="japanese-widget"
      graph={jlptGraph({
        locale,
        path: localePath(locale, 'japanese-widget'),
        name: copy.h1,
        description: copy.description,
        faq: graphFaq,
      })}
      eyebrow={copy.eyebrow}
      h1={copy.h1}
      intro={
        <>
          <p className="max-w-prose text-[17px]">{plain(fill(copy.intro, values))}</p>
          <div className="pt-4">
            <AppCta locale={locale} t={t.cta} />
          </div>
        </>
      }
      faqTitle={copy.faqTitle}
      faq={faq}
    >
      <div className="-mx-6 mt-4 max-md:overflow-x-clip">
        <LockScreenSection locale={locale} t={t.lockScreen} />
        <WidgetSection locale={locale} t={t.homeScreen} />
      </div>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">{copy.stepsTitle}</h2>
        <ol className="mt-8 space-y-7">
          {copy.steps.map((step, i) => (
            <li key={step.h} className="flex gap-4">
              <span className="mt-0.5 font-sans text-lg font-semibold not-italic text-accent">{i + 1}</span>
              <div>
                <h3 className="text-[15px] font-medium text-ink">{step.h}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{step.p}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-20">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">{copy.glanceTitle}</h2>
        <p className="mt-2 text-xs text-muted">{copy.updated}</p>
        <dl className="mt-6 divide-y divide-line rounded-2xl border border-line bg-surface">
          {copy.glance.map(([label, value]) => (
            <div key={label} className="grid gap-1 px-5 py-3 text-[14px] md:grid-cols-[200px_1fr] md:gap-4">
              <dt className="font-medium text-ink">{label}</dt>
              <dd className="text-muted">
                <PriceText text={fill(value, values)} locale={locale} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-20">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">{copy.compareTitle}</h2>
        <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-muted">{copy.compareLede}</p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-line">
                <td className="py-3 pr-4" />
                {copy.compareCols.map((col, i) => (
                  <th
                    key={col}
                    scope="col"
                    className={`py-3 pr-4 font-medium ${i === 0 ? 'text-accent' : 'text-ink'}`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {copy.compare.map(([label, ...cells]) => (
                <tr key={label} className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-medium text-ink">
                    {label}
                  </th>
                  {cells.map((cell, i) => (
                    <td key={i} className="py-3 pr-4 text-muted">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </RefShell>
  );
}
