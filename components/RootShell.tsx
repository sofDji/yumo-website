import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';
import { AppBanner } from '@/components/chrome/AppBanner';
import { getDictionary, type Locale } from '@/lib/i18n';
import { redirectScript } from '@/lib/i18n/detect';
import { WEB_APP_LIVE, deviceScript } from '@/lib/web-app';

// One clean sans for headings and body in every locale. Inter covers Latin
// and Vietnamese; Korean falls back to the platform sans in globals.css,
// avoiding a heavy CJK webfont. No decorative serif or italic accent face.
const sans = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-sans',
  display: 'swap',
});

// One <html> per locale is why the app uses a root layout per locale rather
// than one: a French page served as lang="en" makes screen readers pronounce it with an
// English voice, and Next only lets the root layout own the html element.
export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html
      lang={locale}
      // deviceScript adds data-device before React starts.
      suppressHydrationWarning={WEB_APP_LIVE}
      className={sans.variable}
    >
      {/* English is the unprefixed default every visitor lands on, so only its
          pages carry the script that moves a first visit to the visitor's own
          language. Inline and in the head, so it runs before anything paints.
          See lib/i18n/detect.ts. */}
      {(locale === 'en' || WEB_APP_LIVE) && (
        <head>
          {locale === 'en' && <script dangerouslySetInnerHTML={{ __html: redirectScript() }} />}
          {WEB_APP_LIVE && <script dangerouslySetInnerHTML={{ __html: deviceScript() }} />}
        </head>
      )}
      <body>
        {children}

        {/* Here rather than per page, so every page, legal ones included, offers the app. */}
        <AppBanner locale={locale} t={getDictionary(locale).appBanner} />

        {/*
          Vercel Web Analytics, as the script tag rather than @vercel/analytics.
          The package will not install here: it declares an optional peer on
          @sveltejs/kit, npm tries to satisfy it anyway, and SvelteKit's
          toolchain wants vite@8 while vitest holds vite@5. Forcing past that
          locally would leave Vercel's own `npm install` resolving the same
          impossible tree at build time.

          Nothing is lost. This is the file the package injects, and it is
          already served from the project. The package's one real advantage is
          reporting route patterns (/blog/[slug]) in place of raw paths, which
          needs dynamic segments to mean anything — this site has six static
          routes. The script patches the history API itself, so client-side
          navigation between them is still counted.
        */}
        <script defer src="/_vercel/insights/script.js" />
      </body>
    </html>
  );
}
