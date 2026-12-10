import { TranslatorPage, translatorMetadata } from '@/components/reference/TranslatorPage';

export const metadata = translatorMetadata('es');

export default function TranslatorESPage() {
  return <TranslatorPage locale="es" />;
}
