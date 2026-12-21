import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('ko', 'jlpt-vocabulary');

export default function JlptVocabularyKOPage() {
  return <LearnPage locale="ko" page="jlpt-vocabulary" />;
}
