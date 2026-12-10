import { TranslatorPage, translatorMetadata } from '@/components/reference/TranslatorPage';

export const metadata = translatorMetadata('fr');

export default function TranslatorFRPage() {
  return <TranslatorPage locale="fr" />;
}
