import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('es', 'jlpt-preparation');

export default function JlptPreparationESPage() {
  return <LearnPage locale="es" page="jlpt-preparation" />;
}
