import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('ko', 'jlpt-preparation');

export default function JlptPreparationKOPage() {
  return <LearnPage locale="ko" page="jlpt-preparation" />;
}
