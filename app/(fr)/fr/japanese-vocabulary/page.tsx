import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('fr', 'japanese-vocabulary');

export default function JapaneseVocabularyFRPage() {
  return <LearnPage locale="fr" page="japanese-vocabulary" />;
}
