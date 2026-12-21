import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('fr', 'japanese-phrases');

export default function JapanesePhrasesFRPage() {
  return <LearnPage locale="fr" page="japanese-phrases" />;
}
