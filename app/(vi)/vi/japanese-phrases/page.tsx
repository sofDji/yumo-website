import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('vi', 'japanese-phrases');

export default function JapanesePhrasesVIPage() {
  return <LearnPage locale="vi" page="japanese-phrases" />;
}
