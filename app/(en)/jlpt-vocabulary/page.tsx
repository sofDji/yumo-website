import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('en', 'jlpt-vocabulary');

export default function JlptVocabularyENPage() {
  return <LearnPage locale="en" page="jlpt-vocabulary" />;
}
