import Image from 'next/image';
import type { ReactNode } from 'react';
import { Section } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import type { Dictionary, Locale } from '@/lib/i18n';
import { APP_STORE_URL, WEB_SALES } from '@/lib/site';
import { webAppLink } from '@/lib/web-app';
import { WEB_COPY } from '@/lib/web-copy';

/**
 * What each version of Yumo does, once there are two. Only claims the web app
 * backs up today (Yumo-SaaS, docs/yumo-web-spec.md): saved words and practice
 * progress still live in the browser, so the lede promises translations, and
 * purchases once the web sells (WEB_SALES).
 */
export function DevicesSection({ locale, story }: { locale: Locale; story?: Dictionary['story'] }) {
  const t = WEB_COPY[locale];
  const rows: [string, ReactNode, ReactNode][] = [
    [t.rTranslator, true, true],
    [t.rDictionary, true, true],
    [t.rPractice, true, true],
    [t.rKana, t.kanaBoth, t.kanaCharts],
    [t.rWidget, true, false],
    [t.rKeyboard, false, true],
  ];

  const cell = (value: ReactNode) =>
    value === true ? (
      <>
        <svg viewBox="0 0 24 24" aria-hidden className="mx-auto h-5 w-5 text-accent" fill="none" stroke="currentColor" strokeWidth="2.4">
          <path d="M5 12.5 9.5 17 19 7.5" />
        </svg>
        <span className="sr-only">{t.yes}</span>
      </>
    ) : value === false ? (
      <>
        <span aria-hidden>–</span>
        <span className="sr-only">{t.no}</span>
      </>
    ) : (
      value
    );

  return (
    <Section
      id="devices"
      eyebrow={t.dEyebrow}
      title={
        <>
          {t.dLead} <span className="font-serif font-normal italic text-accent">{t.dAccent}</span>
        </>
      }
      lede={WEB_SALES ? t.dLedeSales : t.dLede}
    >
      <table className="w-full table-fixed border-collapse text-[15px] md:text-base">
        <thead>
          <tr className="text-[17px] md:text-lg">
            <th scope="col" className="w-[44%] pb-5 text-left">
              <span className="sr-only">{t.feature}</span>
            </th>
            <th scope="col" className="pb-5 font-semibold">
              iPhone
            </th>
            <th scope="col" className="pb-5 font-semibold">
              {t.web}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, iphone, web]) => (
            <tr key={name} className="border-t border-line">
              <th scope="row" className="py-4 pr-3 text-left font-normal">
                {name}
              </th>
              <td className="px-1 py-4 text-center text-[13px] text-muted md:text-sm">{cell(iphone)}</td>
              <td className="px-1 py-4 text-center text-[13px] text-muted md:text-sm">{cell(web)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div data-store-cta className="flex flex-wrap justify-center gap-3 border-t border-line pt-8 md:justify-end">
        {APP_STORE_URL !== '' && (
          <span className="on-desktop on-ios">
            <Button href={APP_STORE_URL} variant="ghost">
              {t.download}
            </Button>
          </span>
        )}
        <Button href={webAppLink(locale)}>{t.open}</Button>
      </div>

      {/* The Story maker, once a section of its own: an iPhone extra, so it
          sits here as one card. */}
      {story && (
        <div id="share" className="mt-14 flex flex-col items-start gap-6 rounded-3xl border border-line bg-surface p-7 shadow-soft sm:flex-row sm:items-center md:p-8">
          <div className="relative aspect-[9/16] w-24 shrink-0 overflow-hidden rounded-xl border border-line">
            <Image src="/story/story-2.jpg" alt="" fill sizes="96px" className="object-cover" />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-accent">{story.eyebrow}</p>
            <h3 className="mt-1.5 text-[22px] font-semibold leading-tight tracking-tight">
              {story.titleLead}{' '}
              <span className="font-serif font-normal italic text-accent">{story.titleAccent}</span>
            </h3>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">{story.lede}</p>
            <ul className="mt-3 flex flex-wrap gap-2 text-[12px]">
              {['9:16', '3:4', '4:5', '1:1'].map((r) => (
                <li key={r} className="rounded-full border border-line px-3 py-1">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </Section>
  );
}
