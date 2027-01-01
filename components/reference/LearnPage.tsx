import Link from 'next/link';
import { AppCta } from '@/components/ui/StoreCta';
import { plain } from '@/components/jlpt/Rich';
import { fill, getDictionary, localePath, numberFormat, type Locale } from '@/lib/i18n';
import { LEARN_COPY, type LearnPageKey } from '@/lib/reference/learn-copy';
import { jlptGraph } from '@/lib/schema';
import { FREE_TRANSLATIONS, PRO_PRICE_LABEL, PLAY_STORE_URL, WEB_APP_URL } from '@/lib/site';
import { LEVELS, LEVEL_LABELS, totalWordsLabel, WORD_COUNTS } from '@/lib/tokens';
import { AnimeShelf } from './AnimeVisuals';
import { exhibitsFor } from './Exhibits';
import { JpText } from './JpText';
import { PageArt } from './PageArt';
import { PhrasesSaas } from './PhrasesSaas';
import { SaasCta } from './SaasCta';
import { VerbsTable } from './VerbsTable';
import { AppAside, PriceText, RefShell } from './RefShell';

export { learnMetadata } from '@/lib/reference/metadata';

// ——— The discovery pages ———————————————————————————————————————————————————
// /learn-japanese, /japanese-vocabulary and /japanese-flashcards: the queries
// of someone who does not know Yumo yet. Same shell as the other references,
// with the AEO answer as the intro and the store CTA right under it.

const TABLE_COPY: Record<Locale, { title: string; level: string; words: string; access: string; free: string; pro: string }> = {
  en: { title: 'Words per JLPT level in Yumo', level: 'Level', words: 'Words', access: 'Access', free: 'Free', pro: 'Yumo Pro, one-time purchase' },
  fr: { title: 'Mots par niveau JLPT dans Yumo', level: 'Niveau', words: 'Mots', access: 'Accès', free: 'Gratuit', pro: 'Yumo Pro, achat unique' },
  de: { title: 'Wörter pro JLPT-Level in Yumo', level: 'Level', words: 'Wörter', access: 'Zugang', free: 'Kostenlos', pro: 'Yumo Pro, einmaliger Kauf' },
  es: { title: 'Palabras por nivel JLPT en Yumo', level: 'Nivel', words: 'Palabras', access: 'Acceso', free: 'Gratis', pro: 'Yumo Pro, compra única' },
  ko: { title: 'Yumo의 JLPT 레벨별 단어 수', level: '레벨', words: '단어 수', access: '이용', free: '무료', pro: 'Yumo Pro, 한 번 결제' },
  vi: { title: 'Số từ theo cấp độ JLPT trong Yumo', level: 'Cấp độ', words: 'Số từ', access: 'Quyền dùng', free: 'Miễn phí', pro: 'Yumo Pro, mua một lần' },
};

function learnValues(locale: Locale) {
  const nf = numberFormat(locale);
  return {
    n5: nf.format(WORD_COUNTS.n5),
    total: totalWordsLabel(nf),
    free: nf.format(FREE_TRANSLATIONS),
  };
}

export function LearnPage({ locale, page }: { locale: Locale; page: LearnPageKey }) {
  const t = getDictionary(locale);
  const copy = LEARN_COPY[locale][page];
  const values = learnValues(locale);
  const faq = copy.faq.map((item) => ({ q: item.q, a: fill(item.a, values) }));
  const graphFaq = faq.map((item) => ({ q: item.q, a: fill(item.a, { price: PRO_PRICE_LABEL }) }));
  const table = TABLE_COPY[locale];
  const nf = numberFormat(locale);
  const exhibits = exhibitsFor(page, locale);

  return (
    <RefShell
      locale={locale}
      navPath={page}
      current={page}
      graph={jlptGraph({
        locale,
        path: localePath(locale, page),
        name: copy.h1,
        description: fill(copy.description, values),
        faq: graphFaq,
      })}
      eyebrow={copy.eyebrow}
      h1={copy.h1}
      art={<PageArt locale={locale} page={page} />}
      intro={
        <>
          <p className="max-w-prose text-[17px]"><JpText text={plain(fill(copy.intro, values))} /></p>
          <div className="flex flex-col items-start gap-3 pt-4 [&_[data-store-cta]>div]:justify-start [&_[data-store-cta]]:items-start">
            <AppCta locale={locale} t={t.cta} />
            {WEB_APP_URL !== '' && (
              // On an Android phone the button above already opens the web app.
              <span className={PLAY_STORE_URL === '' ? 'on-desktop on-ios' : ''}>
                <Link
                  href={WEB_APP_URL}
                  className="text-sm font-medium text-accent underline-offset-4 hover:underline"
                >
                  {copy.webCta}
                </Link>
              </span>
            )}
          </div>
        </>
      }
      faqTitle={copy.faqTitle}
      faq={faq}
      after={
        <AppAside
          locale={locale}
          app={{ title: copy.app.title, body: fill(copy.app.body, values), cta: copy.app.cta }}
        />
      }
    >
      {/* Which anime to watch is the question of that page, so its shelf comes first. */}
      {page === 'anime-to-learn-japanese' && <AnimeShelf locale={locale} page={page} />}

      {/* Text on the left, the Japanese it talks about on the right. */}
      {copy.sections.map((section, i) => {
        const text = (
          <p className="max-w-prose text-[16px] leading-relaxed text-muted">
            <PriceText text={fill(section.p, values)} locale={locale} />
          </p>
        );
        const exhibit = exhibits[i];
        return (
          <section
            key={section.h}
            className="mt-14 grid gap-6 border-t border-line pt-12 lg:mt-20 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:pt-16"
          >
            <div>
              <h2 className="text-[26px] font-semibold leading-tight tracking-tight text-ink md:text-[30px]">{section.h}</h2>
              {exhibit && <div className="mt-4">{text}</div>}
            </div>
            {exhibit ? <div className="mt-2 min-w-0">{exhibit}</div> : text}
          </section>
        );
      })}

      {(page === 'read-manga-in-japanese' || page === 'anime-japanese-phrases') && <AnimeShelf locale={locale} page={page} />}

      {(page === 'japanese-grammar' || page === 'japanese-for-travel' || page === 'read-manga-in-japanese' || page === 'anime-to-learn-japanese') && (
        <SaasCta locale={locale} />
      )}

      {page === 'japanese-phrases' && <PhrasesSaas locale={locale} />}

      {page === 'japanese-verbs' && <VerbsTable locale={locale} />}

      {(page === 'japanese-vocabulary' || page === 'jlpt-vocabulary') && (
        <section className="mt-14 grid gap-6 border-t border-line pt-12 lg:mt-20 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:pt-16">
          <h2 className="text-[26px] font-semibold leading-tight tracking-tight text-ink md:text-[30px]">{table.title}</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="py-3 pr-4 font-medium text-ink">{table.level}</th>
                  <th scope="col" className="py-3 pr-4 font-medium text-ink">{table.words}</th>
                  <th scope="col" className="py-3 pr-4 font-medium text-ink">{table.access}</th>
                </tr>
              </thead>
              <tbody>
                {LEVELS.map((level) => (
                  <tr key={level} className="border-b border-line">
                    <th scope="row" className="py-3 pr-4 font-medium text-ink">
                      <Link
                        href={level === 'n5' ? localePath(locale, 'jlpt/n5') : locale === 'en' ? `/jlpt/${level}` : localePath(locale, 'japanese-vocabulary')}
                        className="underline-offset-4 hover:underline"
                      >
                        JLPT {LEVEL_LABELS[level]}
                      </Link>
                    </th>
                    <td className="py-3 pr-4 text-muted">{nf.format(WORD_COUNTS[level])}</td>
                    <td className="py-3 pr-4 text-muted">{level === 'n5' ? table.free : table.pro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </RefShell>
  );
}
