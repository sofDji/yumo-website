import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('vi', 'japanese-flashcards');

export default function JapaneseFlashcardsVIPage() {
  return <LearnPage locale="vi" page="japanese-flashcards" />;
}
