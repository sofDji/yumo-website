import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('de', 'japanese-grammar');

export default function JapaneseGrammarDEPage() {
  return <LearnPage locale="de" page="japanese-grammar" />;
}
