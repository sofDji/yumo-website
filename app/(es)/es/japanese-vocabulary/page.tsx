import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('es', 'japanese-vocabulary');

export default function JapaneseVocabularyESPage() {
  return <LearnPage locale="es" page="japanese-vocabulary" />;
}
