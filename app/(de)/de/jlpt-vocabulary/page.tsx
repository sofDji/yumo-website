import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('de', 'jlpt-vocabulary');

export default function JlptVocabularyDEPage() {
  return <LearnPage locale="de" page="jlpt-vocabulary" />;
}
