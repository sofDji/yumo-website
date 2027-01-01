import type { Dictionary, Locale } from '@/lib/i18n';
import { APP_STORE_URL, PLAY_STORE_URL, storeState } from '@/lib/site';
import { ON_STORE, ON_WEB, WEB_APP_LIVE, webAppLink } from '@/lib/web-app';
import { WEB_COPY } from '@/lib/web-copy';
import { Button } from './Button';

// One button per store that lists Yumo, driven by the listings in lib/site.
// While only one store does, a line underneath says which platform is still to
// come; with neither, it renders "coming soon" instead of a button linking
// nowhere.
//
// Once Yumo is on the web, whoever has no store of their own gets the web app
// first. `offers` is for the pricing section, whose cards already open it.
export function StoreCta({ locale, t, offers = false }: { locale: Locale; t: Dictionary['cta']; offers?: boolean }) {
  if (!WEB_APP_LIVE) return <Stores t={t} />;

  const copy = WEB_COPY[locale];
  return (
    <>
      <div className={ON_STORE}>
        <Stores t={t} />
      </div>
      <div className={ON_WEB}>
        <div data-store-cta className="flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {!offers && <Button href={webAppLink(locale)}>{copy.open}</Button>}
            {APP_STORE_URL !== '' && (
              <span className="on-desktop">
                <Button href={APP_STORE_URL} variant="ghost">
                  {t.iphone}
                </Button>
              </span>
            )}
          </div>
          {!offers && <p className="text-sm text-muted">{copy.noInstall}</p>}
        </div>
      </div>
    </>
  );
}

/**
 * For pages about what the iPhone app does, such as the widget's: the stores for
 * everyone, except an Android phone, which has no app to get yet and is offered the web.
 */
export function AppCta({ locale, t }: { locale: Locale; t: Dictionary['cta'] }) {
  if (!WEB_APP_LIVE || PLAY_STORE_URL !== '') return <Stores t={t} />;

  const copy = WEB_COPY[locale];
  return (
    <>
      <div className="on-desktop on-ios">
        <Stores t={t} />
      </div>
      <div className="on-android">
        <div data-store-cta className="flex flex-col items-center gap-3">
          <Button href={webAppLink(locale)}>{copy.open}</Button>
          <p className="text-sm text-muted">{copy.androidSoon}</p>
        </div>
      </div>
    </>
  );
}

/** The stores alone, whatever the device. */
export function Stores({ t }: { t: Dictionary['cta'] }) {
  const state = storeState();

  if (state === 'coming-soon') {
    return (
      <div data-store-cta className="flex flex-col items-center gap-3">
        <Button>{t.comingSoon}</Button>
        <p className="text-sm text-muted">{t.freeOn}</p>
      </div>
    );
  }

  // data-store-cta tells the floating AppBanner to step aside while this is on screen.
  return (
    <div data-store-cta className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-3">
        {APP_STORE_URL !== '' && <Button href={APP_STORE_URL}>{t.iphone}</Button>}
        {PLAY_STORE_URL !== '' && (
          <Button href={PLAY_STORE_URL} variant={state === 'live' ? 'ghost' : 'primary'}>
            {t.android}
          </Button>
        )}
      </div>
      {state === 'ios' && <p className="text-sm text-muted">{t.androidSoon}</p>}
      {state === 'android' && <p className="text-sm text-muted">{t.iphoneSoon}</p>}
    </div>
  );
}
