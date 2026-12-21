import Link from 'next/link';
import { Stores } from '@/components/ui/StoreCta';
import { plain } from '@/components/jlpt/Rich';
import { fill, getDictionary, localePath, numberFormat, type Locale } from '@/lib/i18n';
import { LEARN_COPY, type LearnPageKey } from '@/lib/reference/learn-copy';
import { jlptGraph } from '@/lib/schema';
import { FREE_TRANSLATIONS, PRO_PRICE_LABEL, WEB_APP_URL } from '@/lib/site';
import { LEVELS, LEVEL_LABELS, totalWordsLabel, WORD_COUNTS } from '@/lib/tokens';
import { PageVisual } from './PageVisuals';
import { PhrasesSaas } from './PhrasesSaas';
import { SaasCta } from './SaasCta';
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
      intro={
        <>
          <p className="max-w-prose text-[17px]">{plain(fill(copy.intro, values))}</p>
          <div className="flex flex-col items-start gap-3 pt-4">
            <Stores t={t.cta} />
            {WEB_APP_URL !== '' && (
              <Link
                href={WEB_APP_URL}
                className="text-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                {copy.webCta}
              </Link>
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
      <PageVisual locale={locale} page={page} />

      {copy.sections.map((section, i) => (
        <section
          key={section.h}
          className={
            i % 2 === 1
              ? 'mt-10 rounded-2xl border border-line bg-surface p-6 sm:p-8'
              : 'mt-14'
          }
        >
          <p aria-hidden="true" className="font-sans text-lg font-semibold not-italic text-accent">
            {String(i + 1).padStart(2, '0')}
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">{section.h}</h2>
          <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-muted">
            <PriceText text={fill(section.p, values)} locale={locale} />
          </p>
        </section>
      ))}

      {(page === 'japanese-grammar' || page === 'japanese-for-travel' || page === 'read-manga-in-japanese' || page === 'anime-to-learn-japanese') && (
        <SaasCta locale={locale} />
      )}

      {page === 'japanese-phrases' && <PhrasesSaas locale={locale} />}

      {(page === 'japanese-vocabulary' || page === 'jlpt-vocabulary') && (
        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">{table.title}</h2>
          <div className="mt-6 overflow-x-auto">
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
