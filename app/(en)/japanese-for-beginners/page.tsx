import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('en', 'japanese-for-beginners');

export default function JapaneseForBeginnersENPage() {
  return <LearnPage locale="en" page="japanese-for-beginners" />;
}
