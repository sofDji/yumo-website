import { KanaPage, kanaMetadata } from '@/components/reference/RefPages';

export const metadata = kanaMetadata('de', 'katakana');

export default function KatakanaDEPage() {
  return <KanaPage locale="de" script="katakana" />;
}
