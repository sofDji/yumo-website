import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('ko', 'japanese-for-beginners');

export default function JapaneseForBeginnersKOPage() {
  return <LearnPage locale="ko" page="japanese-for-beginners" />;
}
