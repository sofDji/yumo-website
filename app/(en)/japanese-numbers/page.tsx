import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('en', 'japanese-numbers');

export default function JapaneseNumbersENPage() {
  return <LearnPage locale="en" page="japanese-numbers" />;
}
