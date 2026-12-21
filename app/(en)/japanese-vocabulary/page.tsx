import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('en', 'japanese-vocabulary');

export default function JapaneseVocabularyENPage() {
  return <LearnPage locale="en" page="japanese-vocabulary" />;
}
