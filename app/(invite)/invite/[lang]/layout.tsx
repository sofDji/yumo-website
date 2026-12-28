import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { LOCALES, type Locale } from '@/lib/i18n';
import { INVITE_COPY } from '@/lib/invite';
import { shareMetadata } from '@/lib/metadata';
import { SITE_URL } from '@/lib/site';
import { deviceScript } from '@/lib/web-app';
import '../../../globals.css';

const sans = Inter({ subsets: ['latin', 'vietnamese'], variable: '--font-sans', display: 'swap' });

type Props = { params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

// Its own root layout, without the site's banner and menu: one message, one
// button. A page per language, so a shared link also previews in the right one.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).lang as Locale;
  const { title, description } = INVITE_COPY[locale];
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    robots: { index: false, follow: false },
    ...shareMetadata({ locale, path: `/invite/${locale}`, title, description }),
  };
}

export default async function InviteLayout({ children, params }: Props & { children: React.ReactNode }) {
  return (
    <html lang={(await params).lang} className={sans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: deviceScript() }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
