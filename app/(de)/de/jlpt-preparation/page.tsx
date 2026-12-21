import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('de', 'jlpt-preparation');

export default function JlptPreparationDEPage() {
  return <LearnPage locale="de" page="jlpt-preparation" />;
}
