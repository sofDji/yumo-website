import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('es', 'japanese-phrases');

export default function JapanesePhrasesESPage() {
  return <LearnPage locale="es" page="japanese-phrases" />;
}
