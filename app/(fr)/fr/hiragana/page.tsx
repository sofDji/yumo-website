import { KanaPage, kanaMetadata } from '@/components/reference/RefPages';

export const metadata = kanaMetadata('fr', 'hiragana');

export default function HiraganaFRPage() {
  return <KanaPage locale="fr" script="hiragana" />;
}
