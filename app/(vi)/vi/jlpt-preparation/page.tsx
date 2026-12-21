import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('vi', 'jlpt-preparation');

export default function JlptPreparationVIPage() {
  return <LearnPage locale="vi" page="jlpt-preparation" />;
}
