import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('es', 'jlpt-vocabulary');

export default function JlptVocabularyESPage() {
  return <LearnPage locale="es" page="jlpt-vocabulary" />;
}
