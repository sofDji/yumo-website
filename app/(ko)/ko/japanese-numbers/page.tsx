import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('ko', 'japanese-numbers');

export default function JapaneseNumbersKOPage() {
  return <LearnPage locale="ko" page="japanese-numbers" />;
}
