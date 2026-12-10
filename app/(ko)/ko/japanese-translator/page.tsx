import { TranslatorPage, translatorMetadata } from '@/components/reference/TranslatorPage';

export const metadata = translatorMetadata('ko');

export default function TranslatorKOPage() {
  return <TranslatorPage locale="ko" />;
}
