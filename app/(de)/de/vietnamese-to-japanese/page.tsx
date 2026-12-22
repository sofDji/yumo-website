import { SourcePage } from '@/components/reference/SourcePage';
import { sourceMetadata } from '@/lib/reference/metadata';

export const metadata = sourceMetadata('de', 'vietnamese-to-japanese');

export default function Page() {
  return <SourcePage locale="de" slug="vietnamese-to-japanese" />;
}
