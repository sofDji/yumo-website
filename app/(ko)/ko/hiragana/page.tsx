import { KanaPage, kanaMetadata } from '@/components/reference/RefPages';

export const metadata = kanaMetadata('ko', 'hiragana');

export default function HiraganaKOPage() {
  return <KanaPage locale="ko" script="hiragana" />;
}
