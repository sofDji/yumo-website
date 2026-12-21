import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('ko', 'japanese-phrases');

export default function JapanesePhrasesKOPage() {
  return <LearnPage locale="ko" page="japanese-phrases" />;
}
