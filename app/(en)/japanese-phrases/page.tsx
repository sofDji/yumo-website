import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('en', 'japanese-phrases');

export default function JapanesePhrasesENPage() {
  return <LearnPage locale="en" page="japanese-phrases" />;
}
