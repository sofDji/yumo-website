import { TranslatorPage, translatorMetadata } from '@/components/reference/TranslatorPage';

export const metadata = translatorMetadata('en');

export default function TranslatorENPage() {
  return <TranslatorPage locale="en" />;
}
