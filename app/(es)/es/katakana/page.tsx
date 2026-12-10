import { KanaPage, kanaMetadata } from '@/components/reference/RefPages';

export const metadata = kanaMetadata('es', 'katakana');

export default function KatakanaESPage() {
  return <KanaPage locale="es" script="katakana" />;
}
