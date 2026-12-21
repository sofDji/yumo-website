import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('fr', 'japanese-numbers');

export default function JapaneseNumbersFRPage() {
  return <LearnPage locale="fr" page="japanese-numbers" />;
}
