import { KanaPage, kanaMetadata } from '@/components/reference/RefPages';

export const metadata = kanaMetadata('fr', 'katakana');

export default function KatakanaFRPage() {
  return <KanaPage locale="fr" script="katakana" />;
}
