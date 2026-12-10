import { TranslatorPage, translatorMetadata } from '@/components/reference/TranslatorPage';

export const metadata = translatorMetadata('de');

export default function TranslatorDEPage() {
  return <TranslatorPage locale="de" />;
}
