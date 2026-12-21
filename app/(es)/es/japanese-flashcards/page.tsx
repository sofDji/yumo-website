import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('es', 'japanese-flashcards');

export default function JapaneseFlashcardsESPage() {
  return <LearnPage locale="es" page="japanese-flashcards" />;
}
