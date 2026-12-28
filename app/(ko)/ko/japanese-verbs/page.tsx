import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('ko', 'japanese-verbs');

export default function JapaneseVerbsKOPage() {
  return <LearnPage locale="ko" page="japanese-verbs" />;
}
