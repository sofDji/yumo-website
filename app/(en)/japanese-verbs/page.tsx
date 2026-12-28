import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('en', 'japanese-verbs');

export default function JapaneseVerbsENPage() {
  return <LearnPage locale="en" page="japanese-verbs" />;
}
