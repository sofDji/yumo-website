import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('de', 'japanese-for-beginners');

export default function JapaneseForBeginnersDEPage() {
  return <LearnPage locale="de" page="japanese-for-beginners" />;
}
