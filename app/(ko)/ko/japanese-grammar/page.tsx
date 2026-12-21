import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('ko', 'japanese-grammar');

export default function JapaneseGrammarKOPage() {
  return <LearnPage locale="ko" page="japanese-grammar" />;
}
