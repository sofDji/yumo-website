import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('ko', 'japanese-vocabulary');

export default function JapaneseVocabularyKOPage() {
  return <LearnPage locale="ko" page="japanese-vocabulary" />;
}
