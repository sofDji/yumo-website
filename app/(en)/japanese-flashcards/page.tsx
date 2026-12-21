import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('en', 'japanese-flashcards');

export default function JapaneseFlashcardsENPage() {
  return <LearnPage locale="en" page="japanese-flashcards" />;
}
