import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('vi', 'japanese-grammar');

export default function JapaneseGrammarVIPage() {
  return <LearnPage locale="vi" page="japanese-grammar" />;
}
