import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('en', 'jlpt-preparation');

export default function JlptPreparationENPage() {
  return <LearnPage locale="en" page="jlpt-preparation" />;
}
