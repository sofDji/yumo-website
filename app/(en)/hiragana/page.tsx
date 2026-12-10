import { KanaPage, kanaMetadata } from '@/components/reference/RefPages';

export const metadata = kanaMetadata('en', 'hiragana');

export default function HiraganaENPage() {
  return <KanaPage locale="en" script="hiragana" />;
}
