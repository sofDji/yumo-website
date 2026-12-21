import { AppPopup } from '@/components/app-popup/AppPopup';
import { Footer } from '@/components/chrome/Footer';
import { NavBar } from '@/components/chrome/NavBar';
import { StickyCta } from '@/components/chrome/StickyCta';
import { Hero } from '@/components/hero/Hero';
import { Faq } from '@/components/sections/Faq';
import { DevicesSection } from '@/components/sections/DevicesSection';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { LearnSection } from '@/components/sections/LearnSection';
import { Pricing } from '@/components/sections/Pricing';
import { StoryMakerSection } from '@/components/sections/StoryMakerSection';
import { PrivacySection } from '@/components/sections/PrivacySection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { TranslatorSection } from '@/components/sections/TranslatorSection';
import { WidgetsSection } from '@/components/sections/WidgetsSection';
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
      <AppPopup locale={locale} />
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
        <HowItWorks locale={locale} t={t.translator} />
        <WidgetsSection
          locale={locale}
          lock={t.lockScreen}
          home={t.homeScreen}
          themes={themes(t)}
        />
        <LearnSection locale={locale} t={t} nf={nf} />
        {WEB_APP_LIVE && <DevicesSection locale={locale} />}
        {WEB_APP_LIVE && STORY_MAKER_LIVE && <StoryMakerSection locale={locale} story={t.story} />}
        <Pricing locale={locale} t={t.pricing} cta={t.cta} nf={nf} words={t.levels.words} />
        <PrivacySection locale={locale} t={t.privacy} />
        {/* {price} stays a placeholder here: the FAQ fills it with the visitor's
            storefront price once it knows it. */}
        <Faq locale={locale} t={{ eyebrow: t.faq.eyebrow, title: t.faq.title, items: faqItems(locale, t.faq, '{price}') }} />
      </main>
      <Footer locale={locale} t={t.footer} />
      <StickyCta locale={locale} />
    </>
  );
}

/** The features grid's Themes card, as a point of the Home Screen tab. */
function themes(t: ReturnType<typeof getDictionary>) {
  const f = t.features.items.find((item) => item.id === 'themes');
  return f ? { h: f.title, p: f.body } : t.homeScreen.points[0];
}
