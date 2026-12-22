import { SourcePage } from '@/components/reference/SourcePage';
import { sourceMetadata } from '@/lib/reference/metadata';

export const metadata = sourceMetadata('en', 'korean-to-japanese');

export default function Page() {
  return <SourcePage locale="en" slug="korean-to-japanese" />;
}
