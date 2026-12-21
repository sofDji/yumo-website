import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('es', 'learn-japanese');

export default function LearnJapaneseESPage() {
  return <LearnPage locale="es" page="learn-japanese" />;
}
