import { SITE_URL } from '@/lib/site';

// A sitemap index pointing at /sitemap.xml. Search Console kept reporting
// /sitemap.xml as "Couldn't fetch" for three months, with no date read, while
// the file served 200 application/xml, parsed cleanly, and the live URL test
// fetched it. Submitting this index at a URL Search Console has no history for
// gives it a fresh entry to process; it changes nothing about the pages.
export const dynamic = 'force-static';

export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<sitemap>
<loc>${SITE_URL}/sitemap.xml</loc>
<lastmod>${new Date().toISOString()}</lastmod>
</sitemap>
</sitemapindex>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
