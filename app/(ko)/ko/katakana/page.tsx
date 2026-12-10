import { KanaPage, kanaMetadata } from '@/components/reference/RefPages';

export const metadata = kanaMetadata('ko', 'katakana');

export default function KatakanaKOPage() {
  return <KanaPage locale="ko" script="katakana" />;
}
