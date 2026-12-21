import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('fr', 'japanese-flashcards');

export default function JapaneseFlashcardsFRPage() {
  return <LearnPage locale="fr" page="japanese-flashcards" />;
}
