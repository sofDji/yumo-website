import { Footer } from '@/components/chrome/Footer';
import { NavBar } from '@/components/chrome/NavBar';
import { Hero } from '@/components/hero/Hero';
import { BrowseSection } from '@/components/sections/BrowseSection';
import { Faq } from '@/components/sections/Faq';
import { DevicesSection } from '@/components/sections/DevicesSection';
import { Features } from '@/components/sections/Features';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { JlptLadder } from '@/components/sections/JlptLadder';
import { KanaSection } from '@/components/sections/KanaSection';
import { LockScreenSection } from '@/components/sections/LockScreenSection';
import { Pricing } from '@/components/sections/Pricing';
import { PrivacySection } from '@/components/sections/PrivacySection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { StorySection } from '@/components/sections/StorySection';
import { TranslatorSection } from '@/components/sections/TranslatorSection';
import { WidgetSection } from '@/components/sections/WidgetSection';
import { faqItems } from '@/lib/faq';
import { getDictionary, numberFormat, type Locale } from '@/lib/i18n';
import { WEB_APP_LIVE } from '@/lib/web-app';
import { STORY_MAKER_LIVE, TRANSLATOR_LIVE } from '@/lib/site';

// Every locale route renders this; the only difference is the dictionary and
// the number formatter, so the pages cannot drift structurally.
export function Landing({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const nf = numberFormat(locale);

  return (
    <>
      <NavBar locale={locale} t={t.nav} />
      {/* overflow-x: clip, because the illustrations' glow deliberately spills past
          their stages, beyond the right edge of the screen on a phone. body's overflow-x: hidden does not contain
          that on mobile: the browser widens the layout viewport to fit the spill
          (515px on a 390px iPhone) and the page pans sideways. Clipping here
          cuts at the same edge the screen already did, so nothing visible
          changes. `clip` rather than `hidden`, because hidden would make main a
          scroll container and break every position: sticky inside it. */}
      <main className="overflow-x-clip">
        <Hero locale={locale} t={t.hero} getApp={t.nav.getApp} />
        <ReviewsSection locale={locale} t={t.reviews} rated={t.hero.rated} onStore={t.hero.onStore} />
        {TRANSLATOR_LIVE && (
          <TranslatorSection locale={locale} t={t.translator} getApp={t.nav.getIphone} />
        )}
        {WEB_APP_LIVE && <DevicesSection locale={locale} />}
        <HowItWorks locale={locale} t={t.how} />
        <LockScreenSection locale={locale} t={t.lockScreen} guideLink />
        <WidgetSection locale={locale} t={t.homeScreen} />
        {STORY_MAKER_LIVE && <StorySection locale={locale} t={t.story} />}
        <Features t={t.features} />
        <KanaSection locale={locale} t={t.kana} />
        <JlptLadder locale={locale} t={t.levels} nf={nf} />
        <BrowseSection locale={locale} t={t.browse} nf={nf} />
        <Pricing locale={locale} t={t.pricing} cta={t.cta} nf={nf} words={t.levels.words} />
        <PrivacySection t={t.privacy} />
        {/* {price} stays a placeholder here: the FAQ fills it with the visitor's
            storefront price once it knows it. */}
        <Faq locale={locale} t={{ eyebrow: t.faq.eyebrow, title: t.faq.title, items: faqItems(locale, t.faq, '{price}') }} />
      </main>
      <Footer locale={locale} t={t.footer} />
    </>
  );
}
