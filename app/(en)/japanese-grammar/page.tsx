import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('en', 'japanese-grammar');

export default function JapaneseGrammarENPage() {
  return <LearnPage locale="en" page="japanese-grammar" />;
}
