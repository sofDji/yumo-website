import { SourcePage } from '@/components/reference/SourcePage';
import { sourceMetadata } from '@/lib/reference/metadata';

export const metadata = sourceMetadata('fr', 'vietnamese-to-japanese');

export default function Page() {
  return <SourcePage locale="fr" slug="vietnamese-to-japanese" />;
}
