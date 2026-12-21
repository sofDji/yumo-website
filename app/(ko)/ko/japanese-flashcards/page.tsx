import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('ko', 'japanese-flashcards');

export default function JapaneseFlashcardsKOPage() {
  return <LearnPage locale="ko" page="japanese-flashcards" />;
}
