import Link from 'next/link';
import { Reveal } from '@/components/layout/Reveal';
import type { Dictionary, Locale } from '@/lib/i18n';
import { HOME_COPY } from '@/lib/home-copy';

/** Privacy as one short band before the questions, not a full section. */
export function PrivacySection({ locale, t }: { locale: Locale; t: Dictionary['privacy'] }) {
  return (
    <section id="privacy" className="mx-auto w-full max-w-6xl px-6 py-8 md:py-12">
      <Reveal>
        <div className="grid grid-cols-1 gap-6 rounded-[26px] border border-line bg-[#0c0c0c] p-6 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-12 md:p-11">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent">{t.eyebrow}</p>
            <h2 className="text-[30px] font-semibold leading-[1.15] tracking-tight md:text-[34px]">
              {t.titleLead} <span className="font-sans font-semibold not-italic text-accent">{t.titleAccent}</span>
            </h2>
            {/* Always the English policy: it is the binding version and the one
                the App Store listing cites. */}
            <Link href="/privacy" className="mt-4 inline-block text-[14px] text-accent underline-offset-4 hover:underline">
              {HOME_COPY[locale].readPolicy} →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            {t.claims.map((c) => (
              <div key={c.title}>
                <h3 className="text-[16px] font-semibold">{c.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
      <p className="mt-5 text-[13px] leading-relaxed text-muted">
        {t.exceptionBefore}
        <Link href="/privacy" className="text-accent underline underline-offset-2">
          {t.exceptionLink}
        </Link>
        {t.exceptionAfter}
      </p>
    </section>
  );
}
