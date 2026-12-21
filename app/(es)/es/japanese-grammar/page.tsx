import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('es', 'japanese-grammar');

export default function JapaneseGrammarESPage() {
  return <LearnPage locale="es" page="japanese-grammar" />;
}
