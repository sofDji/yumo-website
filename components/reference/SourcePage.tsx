import Link from 'next/link';
import { SentenceBox } from '@/components/ui/SentenceBox';
import { StoreCta } from '@/components/ui/StoreCta';
import { fill, getDictionary, localePath, numberFormat, type Locale } from '@/lib/i18n';
import { jlptGraph } from '@/lib/schema';
import { sourceLinks, sourcePair, type SourceSlug } from '@/lib/reference/source-pairs';
import { FREE_TRANSLATIONS } from '@/lib/site';
import { ON_STORE, ON_WEB, WEB_APP_LIVE } from '@/lib/web-app';
import { RefShell } from './RefShell';

// One "X to Japanese" page: the sentences a reader in that language is likely
// to need, each with its Japanese, its reading and the one thing to know about
// it. The box at the top is the Translator itself, as on the Translator page.

export function SourcePage({ locale, slug }: { locale: Locale; slug: SourceSlug }) {
  const pair = sourcePair(locale, slug);
  const t = getDictionary(locale);
  const free = numberFormat(locale).format(FREE_TRANSLATIONS);
  const faq = pair.faq.map((item) => ({ q: item.q, a: fill(item.a, { free }) }));

  return (
    <RefShell
      locale={locale}
      navPath={slug}
      current={slug}
      graph={jlptGraph({
        locale,
        path: localePath(locale, slug),
        name: pair.h1,
        description: pair.description,
        faq,
      })}
      eyebrow="Yumo Translator"
      h1={pair.h1}
      intro={
        <>
          <p className="max-w-prose text-[17px]">{pair.lede}</p>
          <div className="pt-4">
            {WEB_APP_LIVE ? (
              <>
                <div className={ON_WEB}>
                  <SentenceBox locale={locale} />
                </div>
                <div className={ON_STORE}>
                  <StoreCta locale={locale} t={t.cta} />
                </div>
              </>
            ) : (
              <StoreCta locale={locale} t={t.cta} />
            )}
          </div>
        </>
      }
      faqTitle={pair.faqTitle}
      faq={faq}
    >
      <section className="mt-24">
        <h2 className="text-[28px] font-semibold leading-tight tracking-tight text-ink md:text-[32px]">
          {pair.examplesTitle}
        </h2>
        <ol className="mt-10 space-y-8">
          {pair.examples.map((example) => (
            <li key={example.source} className="rounded-2xl border border-line bg-surface p-6 shadow-soft">
              <p className="text-[14px] text-muted">{example.source}</p>
              <p lang="ja" className="font-jp mt-2 text-[22px] text-ink">
                {example.ja}
              </p>
              <p className="mt-1 text-[13px] text-muted">{example.romaji}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{example.note}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-20">
        <h2 className="text-[28px] font-semibold leading-tight tracking-tight text-ink md:text-[32px]">{pair.toneTitle}</h2>
        <p className="mt-4 max-w-prose text-[16px] leading-relaxed text-muted">{pair.toneNote}</p>
      </section>

      <SourceLinks locale={locale} current={slug} />
    </RefShell>
  );
}

/** The other "X to Japanese" pages, and the Translator itself. */
export function SourceLinks({ locale, current }: { locale: Locale; current?: SourceSlug }) {
  const links = sourceLinks(locale, current);
  return (
    <nav aria-label={links.title} className="mt-20 border-t border-line pt-12">
      <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">{links.title}</h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {links.pages.map((page) => (
          <li key={page.slug}>
            <Link href={localePath(locale, page.slug)} className="text-[15px] text-ink underline-offset-4 hover:underline">
              {page.label}
            </Link>
          </li>
        ))}
        {current && (
          <li>
            <Link href={localePath(locale, 'japanese-translator')} className="text-[15px] text-ink underline-offset-4 hover:underline">
              {links.translator}
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
