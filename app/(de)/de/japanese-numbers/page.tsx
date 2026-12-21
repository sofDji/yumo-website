import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('de', 'japanese-numbers');

export default function JapaneseNumbersDEPage() {
  return <LearnPage locale="de" page="japanese-numbers" />;
}
