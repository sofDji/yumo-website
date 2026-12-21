import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('fr', 'japanese-for-beginners');

export default function JapaneseForBeginnersFRPage() {
  return <LearnPage locale="fr" page="japanese-for-beginners" />;
}
