import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('fr', 'learn-japanese');

export default function LearnJapaneseFRPage() {
  return <LearnPage locale="fr" page="learn-japanese" />;
}
