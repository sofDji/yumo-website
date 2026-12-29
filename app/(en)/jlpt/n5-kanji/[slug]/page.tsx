import { N5KanjiPage } from '@/components/jlpt/N5Pages';
import { KANJI_ENTRIES, kanjiPageMetadata } from '@/lib/reference/n5-pages';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => KANJI_ENTRIES.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => kanjiPageMetadata('en', (await params).slug);

export default async function Page({ params }: Props) {
  return <N5KanjiPage locale="en" slug={(await params).slug} />;
}
