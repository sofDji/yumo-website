import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('fr', 'japanese-grammar');

export default function JapaneseGrammarFRPage() {
  return <LearnPage locale="fr" page="japanese-grammar" />;
}
