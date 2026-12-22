import { SourcePage } from '@/components/reference/SourcePage';
import { sourceMetadata } from '@/lib/reference/metadata';

export const metadata = sourceMetadata('de', 'korean-to-japanese');

export default function Page() {
  return <SourcePage locale="de" slug="korean-to-japanese" />;
}
