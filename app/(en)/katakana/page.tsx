import { KanaPage, kanaMetadata } from '@/components/reference/RefPages';

export const metadata = kanaMetadata('en', 'katakana');

export default function KatakanaENPage() {
  return <KanaPage locale="en" script="katakana" />;
}
