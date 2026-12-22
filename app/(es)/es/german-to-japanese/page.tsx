import { SourcePage } from '@/components/reference/SourcePage';
import { sourceMetadata } from '@/lib/reference/metadata';

export const metadata = sourceMetadata('es', 'german-to-japanese');

export default function Page() {
  return <SourcePage locale="es" slug="german-to-japanese" />;
}
