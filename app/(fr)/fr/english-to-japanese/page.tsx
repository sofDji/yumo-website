import { SourcePage } from '@/components/reference/SourcePage';
import { sourceMetadata } from '@/lib/reference/metadata';

export const metadata = sourceMetadata('fr', 'english-to-japanese');

export default function Page() {
  return <SourcePage locale="fr" slug="english-to-japanese" />;
}
