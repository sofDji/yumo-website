import { KanaPage, kanaMetadata } from '@/components/reference/RefPages';

export const metadata = kanaMetadata('vi', 'hiragana');

export default function HiraganaVIPage() {
  return <KanaPage locale="vi" script="hiragana" />;
}
