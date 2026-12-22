import { SourcePage } from '@/components/reference/SourcePage';
import { sourceMetadata } from '@/lib/reference/metadata';

export const metadata = sourceMetadata('de', 'german-to-japanese');

export default function Page() {
  return <SourcePage locale="de" slug="german-to-japanese" />;
}
