import QRCode from 'qrcode';
import { AppPopupDialog } from '@/components/app-popup/AppPopupDialog';
import { HOME_COPY } from '@/lib/home-copy';
import type { Locale } from '@/lib/i18n';
import { APP_STORE_URL } from '@/lib/site';

/**
 * Invites the visitor to get the iPhone app. The QR code is drawn here, at
 * build time, so the page ships an SVG and no QR library. Nothing shows
 * when the App Store link is not live yet.
 */
export async function AppPopup({ locale }: { locale: Locale }) {
  if (APP_STORE_URL === '') return null;
  const qr = await QRCode.toString(APP_STORE_URL, {
    type: 'svg',
    margin: 1,
    color: { dark: '#050505', light: '#F5F5F2' },
  });
  return <AppPopupDialog url={APP_STORE_URL} qr={qr} t={HOME_COPY[locale].appPopup} />;
}
