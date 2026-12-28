import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('de', 'japanese-verbs');

export default function JapaneseVerbsDEPage() {
  return <LearnPage locale="de" page="japanese-verbs" />;
}
