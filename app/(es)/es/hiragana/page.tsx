import { KanaPage, kanaMetadata } from '@/components/reference/RefPages';

export const metadata = kanaMetadata('es', 'hiragana');

export default function HiraganaESPage() {
  return <KanaPage locale="es" script="hiragana" />;
}
