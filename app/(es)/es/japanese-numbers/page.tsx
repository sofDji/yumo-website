import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('es', 'japanese-numbers');

export default function JapaneseNumbersESPage() {
  return <LearnPage locale="es" page="japanese-numbers" />;
}
