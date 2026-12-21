import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('vi', 'japanese-vocabulary');

export default function JapaneseVocabularyVIPage() {
  return <LearnPage locale="vi" page="japanese-vocabulary" />;
}
