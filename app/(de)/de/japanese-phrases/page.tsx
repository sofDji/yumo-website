import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('de', 'japanese-phrases');

export default function JapanesePhrasesDEPage() {
  return <LearnPage locale="de" page="japanese-phrases" />;
}
