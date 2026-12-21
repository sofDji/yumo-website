import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('vi', 'japanese-numbers');

export default function JapaneseNumbersVIPage() {
  return <LearnPage locale="vi" page="japanese-numbers" />;
}
