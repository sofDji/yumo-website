import { KanaPage, kanaMetadata } from '@/components/reference/RefPages';

export const metadata = kanaMetadata('vi', 'katakana');

export default function KatakanaVIPage() {
  return <KanaPage locale="vi" script="katakana" />;
}
