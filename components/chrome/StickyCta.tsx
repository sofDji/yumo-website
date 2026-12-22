import type { Locale } from '@/lib/i18n';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/site';
import { webAppLink } from '@/lib/web-app';
import { WEB_COPY } from '@/lib/web-copy';
import { AfterHero } from './AfterHero';

/**
 * The one action of the page, kept under the thumb on a phone: the homepage
 * is long, and the hero button is several screens up by the time a visitor
 * is convinced. iPhone gets the App Store, Android the web app (or Play
 * once it lists). Desktop already has the nav button, so nothing shows.
 * White, so it does not compete with the lime buttons in the page.
 */
export function StickyCta({ locale }: { locale: Locale }) {
  const t = WEB_COPY[locale];
  const cls =
    'fixed inset-x-4 bottom-4 z-40 flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-[#15160F] shadow-lift md:hidden';
  return (
    <>
      <AfterHero>
        {APP_STORE_URL !== '' && (
          <span className="on-ios">
            <a href={APP_STORE_URL} data-store-cta className={cls} style={{ marginBottom: 'env(safe-area-inset-bottom)' }}>
              {t.download}
            </a>
          </span>
        )}
        <span className="on-android">
          <a
            href={PLAY_STORE_URL || webAppLink(locale)}
            data-store-cta
            className={cls}
            style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
          >
            {PLAY_STORE_URL === '' ? t.open : t.downloadAndroid}
          </a>
        </span>
      </AfterHero>
      {/* Keeps the footer clear of the bar on a phone. */}
      <div aria-hidden className="h-20 md:hidden" />
    </>
  );
}
