import { KanaPage, kanaMetadata } from '@/components/reference/RefPages';

export const metadata = kanaMetadata('de', 'hiragana');

export default function HiraganaDEPage() {
  return <KanaPage locale="de" script="hiragana" />;
}
