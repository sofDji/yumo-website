import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('fr', 'jlpt-vocabulary');

export default function JlptVocabularyFRPage() {
  return <LearnPage locale="fr" page="jlpt-vocabulary" />;
}
