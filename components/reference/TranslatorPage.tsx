import Image from 'next/image';
import { Fragment } from 'react';
import { SentenceBox } from '@/components/ui/SentenceBox';
import { StoreCta } from '@/components/ui/StoreCta';
import { LocalPrice } from '@/components/ui/LocalPrice';
import { fill, getDictionary, localePath, numberFormat, type Locale } from '@/lib/i18n';
import { defaultPrice, formatPrice, type StoreProduct } from '@/lib/local-price';
import { TRANSLATOR_COPY } from '@/lib/reference/translator-copy';
import { EXAMPLES, THANKS, TONES, type Tone } from '@/lib/reference/translator-ja';
import { jlptGraph } from '@/lib/schema';
import { FREE_TRANSLATIONS } from '@/lib/site';
import { ON_STORE, WEB_APP_LIVE } from '@/lib/web-app';
import { RefShell } from './RefShell';
import { ExampleCard } from './ExampleCard';
import { FixDemo } from './FixDemo';
import { ToneDemo } from './ToneDemo';
import { SaasCta } from './SaasCta';

export { translatorMetadata } from '@/lib/reference/metadata';

// The Translator's own page: what it does, shown with the kind of sentences it
// explains. The demos are drawn like the app's screens and work like them (tap
// a word, switch the tone, fix a sentence), so what a visitor tries here is
// what they get after installing.

/** The prices the copy names, as placeholders. */
const PRICES: Record<string, StoreProduct> = { plus: 'plusMonthly', credits: 'credits10' };
const TONE_ORDER: Tone[] = ['casual', 'polite', 'formal'];
const SHOTS = ['result', 'breakdown', 'tone'] as const;

/**
 * Copy with **bold** runs and price placeholders: on the page each price is
 * the visitor's own App Store price.
 */
function Copy({ text, locale }: { text: string; locale: Locale }) {
  let bold = false;
  return (
    <>
      {text.split(/(\*\*|\{\w+\})/).map((part, i) => {
        if (part === '**') {
          bold = !bold;
          return null;
        }
        const product = PRICES[part.slice(1, -1)];
        const node = product && part.startsWith('{') ? <LocalPrice locale={locale} product={product} /> : part;
        return bold ? (
          <strong key={i} className="text-ink">
            {node}
          </strong>
        ) : (
          <Fragment key={i}>{node}</Fragment>
        );
      })}
    </>
  );
}

/** The same copy for JSON-LD: US prices, no markup. */
function usText(text: string): string {
  const prices = Object.fromEntries(
    Object.entries(PRICES).map(([key, product]) => [key, formatPrice(defaultPrice(product), 'en')]),
  );
  return fill(text, prices).replace(/\*\*/g, '');
}

function Section({ title, lede, children }: { title: string; lede?: string; children: React.ReactNode }) {
  return (
    <section className="mt-24">
      <h2 className="text-[28px] font-semibold leading-tight tracking-tight text-ink md:text-[32px]">{title}</h2>
      {lede && <p className="mt-4 max-w-prose text-[16px] leading-relaxed text-muted">{lede}</p>}
      {children}
    </section>
  );
}

// ——— The page ————————————————————————————————————————————————————————————————

export function TranslatorPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const copy = TRANSLATOR_COPY[locale];
  const free = numberFormat(locale).format(FREE_TRANSLATIONS);
  const withFree = (text: string) => fill(text, { free });
  const faq = copy.faq.map((item) => ({ q: item.q, a: withFree(item.a) }));

  return (
    <RefShell
      locale={locale}
      navPath="japanese-translator"
      current="japanese-translator"
      graph={jlptGraph({
        locale,
        path: localePath(locale, 'japanese-translator'),
        name: copy.h1,
        description: copy.description,
        faq: faq.map((item) => ({ q: item.q, a: usText(item.a) })),
      })}
      eyebrow={copy.eyebrow}
      h1={copy.h1}
      intro={
        <>
          {copy.intro.map((p) => (
            <p key={p} className="max-w-prose text-[17px]">
              <Copy text={withFree(p)} locale={locale} />
            </p>
          ))}
          {/* Whoever searched for a translator gets one, right here, on every device:
              they came to translate a sentence now. iPhones also get the App Store
              below it, for the app and its widget. */}
          <div className="pt-4">
            {WEB_APP_LIVE ? (
              <>
                <SentenceBox locale={locale} />
                <div className={`${ON_STORE} pt-5`}>
                  <StoreCta locale={locale} t={t.cta} />
                </div>
              </>
            ) : (
              <StoreCta locale={locale} t={t.cta} />
            )}
          </div>
        </>
      }
      faqTitle={copy.faqTitle}
      faq={faq}
    >
      {/* The app's own screens: a result, one word of the breakdown, the tones. */}
      <div className="mt-14 flex items-end justify-center gap-4 sm:gap-6">
        {SHOTS.map((shot, i) => (
          <figure
            key={shot}
            className={i === 1 ? 'w-[60%] max-w-[270px] sm:w-[34%]' : 'hidden w-[30%] max-w-[230px] sm:block'}
          >
            <div className="overflow-hidden rounded-[28px] border-[5px] border-[#1c1c1c] bg-black shadow-lift">
              <Image
                src={`/translator/${shot}.webp`}
                alt={t.translator.shots[i].alt}
                width={600}
                height={1298}
                priority={i === 1}
                className="block h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-center text-[13px] text-muted">{t.translator.shots[i].caption}</figcaption>
          </figure>
        ))}
      </div>

      <Section title={copy.examplesTitle} lede={copy.examplesLede}>
        <div className="mt-10 space-y-8">
          {EXAMPLES.map((example) => (
            <ExampleCard key={example.id} example={example} ui={copy.ui} c={copy.examples[example.id]} />
          ))}
        </div>
        <SaasCta locale={locale} />
      </Section>

      <Section title={copy.toneTitle} lede={copy.toneLede}>
        <div className="mt-10 grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <ToneDemo
            labels={copy.ui.tone}
            label={copy.ui.toneLabel}
            whenToUse={copy.ui.whenToUse}
            translation={copy.toneSentence}
            lines={TONES}
            when={copy.toneWhen}
          />
          <div className="space-y-6">
            <div className="rounded-2xl border border-accent/25 bg-accent/[0.06] p-6">
              <p className="text-[13px] font-semibold text-accent">{copy.ui.didYouKnow}</p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink/90">{copy.toneInsight}</p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="text-[15px] font-semibold text-ink">{copy.thanksTitle}</h3>
              <dl className="mt-4 space-y-3">
                {TONE_ORDER.map((tone) => (
                  <div key={tone} className="grid grid-cols-[90px_1fr] items-baseline gap-3">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                      {copy.ui.tone[tone]}
                    </dt>
                    <dd>
                      <span lang="ja" className="font-jp text-[17px] text-ink">
                        {THANKS[tone].ja}
                      </span>
                      <span className="block text-[13px] text-muted">{THANKS[tone].romaji}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Section>

      <Section title={copy.fixTitle} lede={copy.fixLede}>
        <FixDemo
          youWrote={copy.ui.youWrote}
          fixed={copy.ui.fixed}
          fixIt={copy.ui.fixIt}
          again={copy.ui.again}
          translation={copy.fixTranslation}
          why={copy.fixWhy}
        />
      </Section>

      <Section title={copy.featuresTitle}>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {copy.features.map((f) => (
            <div key={f.h} className="rounded-2xl border border-line bg-surface p-6 shadow-soft">
              <h3 className="text-[15px] font-semibold text-ink">{f.h}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{f.p}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title={copy.pricingTitle}>
        <ul className="mt-6 space-y-3 text-[16px] leading-relaxed text-muted">
          {copy.pricing.map((line) => (
            <li key={line}>
              <Copy text={withFree(line)} locale={locale} />
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <StoreCta locale={locale} t={t.cta} />
        </div>
      </Section>
    </RefShell>
  );
}
