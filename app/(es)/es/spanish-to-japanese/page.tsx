import { SourcePage } from '@/components/reference/SourcePage';
import { sourceMetadata } from '@/lib/reference/metadata';

export const metadata = sourceMetadata('es', 'spanish-to-japanese');

export default function Page() {
  return <SourcePage locale="es" slug="spanish-to-japanese" />;
}
