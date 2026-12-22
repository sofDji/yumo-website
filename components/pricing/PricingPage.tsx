import { Footer } from '@/components/chrome/Footer';
import { NavBar } from '@/components/chrome/NavBar';
import { Faq } from '@/components/sections/Faq';
import { Pricing } from '@/components/sections/Pricing';
import { JsonLd } from '@/components/seo/JsonLd';
import { getDictionary, localePath, numberFormat, type Locale } from '@/lib/i18n';
import { PRICING_COPY, pricingFaq } from '@/lib/pricing-copy';
import { pageGraph } from '@/lib/schema';

export { pricingMetadata } from '@/lib/reference/metadata';

/** The home page's pricing section as a page of its own, with the questions
 *  people ask before paying. */
export function PricingPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const copy = PRICING_COPY[locale];

  return (
    <>
      <NavBar locale={locale} t={t.nav} path="pricing" />
      <main className="overflow-x-clip">
        <JsonLd
          data={pageGraph({ locale, path: localePath(locale, 'pricing'), name: copy.h1, description: copy.description })}
        />
        <Pricing
          locale={locale}
          t={t.pricing}
          cta={t.cta}
          nf={numberFormat(locale)}
          words={t.levels.words}
          h1={copy.h1}
        />
        <Faq
          locale={locale}
          t={{ eyebrow: t.faq.eyebrow, title: copy.faqTitle, items: pricingFaq(locale, t.faq, '{price}') }}
        />
      </main>
      <Footer locale={locale} t={t.footer} />
    </>
  );
}
