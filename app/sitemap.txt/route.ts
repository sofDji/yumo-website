import { ROUTES } from '@/lib/routes';
import { SITE_URL } from '@/lib/site';

// The same pages as /sitemap.xml, as a plain-text sitemap: one absolute URL
// per line, a format Google accepts. Search Console has never read the XML
// sitemap ("Couldn't fetch", no date read since September 2026) although it
// serves 200 application/xml and the live URL test fetches it. On another
// Vercel site with the same symptom, the text sitemap was read while the XML
// one stayed stuck. Listed in robots.txt next to the XML one.
export const dynamic = 'force-static';

export function GET() {
  const body = ROUTES.map((route) => `${SITE_URL}${route.path}`).join('\n') + '\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
