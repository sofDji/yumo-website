import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('vi', 'jlpt-vocabulary');

export default function JlptVocabularyVIPage() {
  return <LearnPage locale="vi" page="jlpt-vocabulary" />;
}
