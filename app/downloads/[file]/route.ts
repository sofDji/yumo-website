import { LOCALES } from '@/lib/i18n';
import { n5Csv, n5CsvName } from '@/lib/jlpt/csv';

// Written to out/downloads/ at build time: one N5 list per site language.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ file: n5CsvName(locale) }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const locale = LOCALES.find((l) => n5CsvName(l) === file) ?? 'en';
  return new Response(n5Csv(locale), { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
}
