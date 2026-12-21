import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('de', 'japanese-flashcards');

export default function JapaneseFlashcardsDEPage() {
  return <LearnPage locale="de" page="japanese-flashcards" />;
}
