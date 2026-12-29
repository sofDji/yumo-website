import Link from 'next/link';
import { StoreCta } from '@/components/ui/StoreCta';
import { fill, getDictionary, localePath, numberFormat, type Locale } from '@/lib/i18n';
import { ANALYZER_COPY, PARTICLES, VERB } from '@/lib/reference/analyzer-copy';
import { TRANSLATOR_COPY } from '@/lib/reference/translator-copy';
import { jlptGraph } from '@/lib/schema';
import { FREE_TRANSLATIONS } from '@/lib/site';
import { WEB_APP_LIVE } from '@/lib/web-app';
import { Analysis, Pieces } from './Analysis';
import { RefShell } from './RefShell';
import { TranslatorBox } from './TranslatorBox';

export { analyzerMetadata } from '@/lib/reference/metadata';

// For someone with a Japanese sentence in front of them who wants to understand it.
// The box opens Yumo on the web with the sentence, like the Translator page's; right
// below it, a sentence already analyzed shows what comes out. Translating into
// Japanese is the Translator page's subject, so nothing here repeats it.

const SLUG = 'japanese-sentence-analyzer';
const H2 = 'text-balance text-[28px] font-semibold leading-tight tracking-tight text-ink md:text-[32px]';

function Section({ title, lede, children }: { title: string; lede?: string; children: React.ReactNode }) {
  return (
    <section className="mt-20 md:mt-24">
      <h2 className={H2}>{title}</h2>
      {lede && <p className="mt-4 max-w-prose text-[16px] leading-relaxed text-muted">{lede}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}

export function AnalyzerPage({ locale }: { locale: Locale }) {
  const copy = ANALYZER_COPY[locale];
  const free = numberFormat(locale).format(FREE_TRANSLATIONS);
  const faq = copy.faq.map((item) => ({ q: item.q, a: fill(item.a, { free }) }));
  const box = WEB_APP_LIVE ? (
    <TranslatorBox locale={locale} analyze={{ label: copy.boxLabel, placeholder: copy.placeholder, button: copy.analyze }} />
  ) : (
    <StoreCta locale={locale} t={getDictionary(locale).cta} />
  );

  return (
    <RefShell
      locale={locale}
      navPath={SLUG}
      current={SLUG}
      graph={jlptGraph({
        locale,
        path: localePath(locale, SLUG),
        name: copy.h1,
        description: copy.description,
        faq,
      })}
      eyebrow={TRANSLATOR_COPY[locale].eyebrow}
      h1={copy.h1}
      intro={
        <>
          <p className="max-w-prose text-balance text-[17px]">{copy.lede}</p>
          <div className="pt-2">{box}</div>
        </>
      }
      faqTitle={copy.faqTitle}
      faq={faq}
    >
      <div data-no-banner className="mt-10">
        <Analysis locale={locale} />
      </div>

      <Section title={copy.particlesTitle} lede={copy.particlesLede}>
        <ul className="border-t border-line">
          {PARTICLES.map((particle, i) => (
            <li
              key={particle.ja}
              className="grid grid-cols-[72px_1fr] items-start gap-x-4 gap-y-2 border-b border-line py-5 md:grid-cols-[90px_1fr_1.1fr]"
            >
              <span>
                <span lang="ja" className="font-jp block text-[30px] font-bold leading-none text-ink">
                  {particle.ja}
                </span>
                <span className="mt-1.5 block text-[14px] text-accent">{particle.romaji}</span>
              </span>
              <span className="pt-1 text-[16px] text-ink">{copy.particles[i][0]}</span>
              <span className="max-md:col-start-2">
                <span lang="ja" className="font-jp block text-[19px] text-ink">
                  {particle.example}
                </span>
                <span className="block text-[14px] text-muted">{particle.exampleRomaji}</span>
                <span className="block text-[15px] text-ink/90">{copy.particles[i][1]}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={copy.verbTitle} lede={copy.verbLede}>
        <p lang="ja" className="font-jp text-[34px] font-bold leading-tight text-accent md:text-[44px]">
          {VERB.ja}
        </p>
        <p className="mt-1 text-[15px] text-muted">{VERB.romaji}</p>
        <p className="mt-1 text-[18px] text-ink">{copy.verbMeaning}</p>
        <div className="mt-8">
          <Pieces big parts={VERB.parts} meanings={copy.verbParts} />
        </div>
      </Section>

      <Section title={copy.againTitle}>
        {box}
        <p className="mt-6 text-[15px] text-muted">
          {copy.other}{' '}
          <Link
            href={localePath(locale, 'japanese-translator')}
            className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
          >
            {copy.otherLink}
          </Link>
        </p>
      </Section>
    </RefShell>
  );
}
