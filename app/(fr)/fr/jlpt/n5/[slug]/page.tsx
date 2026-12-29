import { N5WordPage } from '@/components/jlpt/N5Pages';
import { WORD_ENTRIES, wordMetadata } from '@/lib/reference/n5-pages';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => WORD_ENTRIES.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => wordMetadata('fr', (await params).slug);

export default async function Page({ params }: Props) {
  return <N5WordPage locale="fr" slug={(await params).slug} />;
}
