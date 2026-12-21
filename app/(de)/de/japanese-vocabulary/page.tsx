import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('de', 'japanese-vocabulary');

export default function JapaneseVocabularyDEPage() {
  return <LearnPage locale="de" page="japanese-vocabulary" />;
}
