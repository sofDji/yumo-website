import Image from 'next/image';
import { Fragment } from 'react';
import { StoreCta } from '@/components/ui/StoreCta';
import { LocalPrice } from '@/components/ui/LocalPrice';
import { fill, getDictionary, localePath, numberFormat, type Locale } from '@/lib/i18n';
import { defaultPrice, formatPrice, type StoreProduct } from '@/lib/local-price';
import { TRANSLATOR_COPY } from '@/lib/reference/translator-copy';
import { EXAMPLES, THANKS, TONES, type Tone } from '@/lib/reference/translator-ja';
import { jlptGraph } from '@/lib/schema';
import { FREE_TRANSLATIONS } from '@/lib/site';
import { WEB_APP_LIVE } from '@/lib/web-app';
import { RefShell } from './RefShell';
import { ExampleTabs } from './ExampleTabs';
import { FixDemo } from './FixDemo';
import { ToneDemo } from './ToneDemo';
import { SaasCta } from './SaasCta';
import { SourceLinks } from './SourcePage';
import { TranslatorBox } from './TranslatorBox';

export { translatorMetadata } from '@/lib/reference/metadata';

// The Translator's own page. Whoever searched for a translator lands on the
// tool: a short title, one sentence for readers and answer engines, then the
// same input card as the web app. Everything that explains it comes after.
// Below, what it does, shown with the kind of sentences it explains. The demos are drawn like the app's screens and work like them (tap
// a word, switch the tone, fix a sentence), so what a visitor tries here is
// what they get after installing.

/** The prices the copy names, as placeholders. */
const PRICES: Record<string, StoreProduct> = { plus: 'plusMonthly', credits: 'credits10' };
const TONE_ORDER: Tone[] = ['casual', 'polite', 'formal'];
const SHOTS = ['result', 'breakdown', 'tone'] as const;

/** The top of the page: as little as needed above the box. */
const HERO: Record<Locale, { h1: string; lede: string; aboutTitle: string }> = {
  en: {
    h1: 'Japanese Translator',
    lede: 'Free. Write a sentence in English or Japanese and get natural Japanese with kanji, kana and romaji, every word explained.',
    aboutTitle: 'How Yumo Translator works',
  },
  fr: {
    h1: 'Traducteur japonais',
    lede: 'Gratuit. Écris une phrase en français ou en japonais et obtiens du japonais naturel avec kanji, kana et romaji, chaque mot expliqué.',
    aboutTitle: 'Comment marche Yumo Translator',
  },
  de: {
    h1: 'Japanisch-Übersetzer',
    lede: 'Kostenlos. Schreib einen Satz auf Deutsch oder Japanisch und bekomm natürliches Japanisch mit Kanji, Kana und Romaji, jedes Wort erklärt.',
    aboutTitle: 'So funktioniert Yumo Translator',
  },
  es: {
    h1: 'Traductor de japonés',
    lede: 'Gratis. Escribe una frase en español o en japonés y obtén japonés natural con kanji, kana y romaji, cada palabra explicada.',
    aboutTitle: 'Cómo funciona Yumo Translator',
  },
  ko: {
    h1: '일본어 번역기',
    lede: '무료. 한국어나 일본어로 문장을 쓰면 한자, 가나, 로마자로 된 자연스러운 일본어와 단어 하나하나의 설명을 받아요.',
    aboutTitle: 'Yumo Translator 사용법',
  },
  vi: {
    h1: 'Dịch tiếng Nhật',
    lede: 'Miễn phí. Viết một câu bằng tiếng Việt hoặc tiếng Nhật để nhận tiếng Nhật tự nhiên với kanji, kana, romaji và giải thích từng từ.',
    aboutTitle: 'Yumo Translator hoạt động thế nào',
  },
};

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
  const hero = HERO[locale];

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
      h1={hero.h1}
      intro={
        <>
          <p className="max-w-prose text-[17px]">{hero.lede}</p>
          {/* The tool, right under the title, on every device: Translate opens Yumo on
              the web, which asks for a free sign-in, then translates the sentence. */}
          <div className="pt-2">{WEB_APP_LIVE ? <TranslatorBox locale={locale} /> : <StoreCta locale={locale} t={t.cta} />}</div>
        </>
      }
      faqTitle={copy.faqTitle}
      faq={faq}
      after={<SourceLinks locale={locale} />}
    >
      <Section title={hero.aboutTitle}>
        <div className="mt-6 space-y-5 text-[16px] leading-relaxed text-muted">
          {copy.intro.map((p) => (
            <p key={p} className="max-w-prose text-[17px]">
              <Copy text={withFree(p)} locale={locale} />
            </p>
          ))}
        </div>
      </Section>

      {/* The app's own screens, as they are: a result, one word of the breakdown, the tones. */}
      <div className="mt-14 flex items-end justify-center gap-4 sm:gap-6">
        {SHOTS.map((shot, i) => (
          <figure
            key={shot}
            className={i === 1 ? 'w-[60%] max-w-[270px] sm:w-[34%]' : 'hidden w-[30%] max-w-[230px] sm:block'}
          >
            <div className="overflow-hidden rounded-2xl">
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
        <div className="mt-10">
          <ExampleTabs examples={EXAMPLES} ui={copy.ui} copy={copy.examples} />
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
