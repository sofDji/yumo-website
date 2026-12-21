import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('fr', 'jlpt-preparation');

export default function JlptPreparationFRPage() {
  return <LearnPage locale="fr" page="jlpt-preparation" />;
}
