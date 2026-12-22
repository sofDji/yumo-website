import { SourcePage } from '@/components/reference/SourcePage';
import { sourceMetadata } from '@/lib/reference/metadata';

export const metadata = sourceMetadata('en', 'vietnamese-to-japanese');

export default function Page() {
  return <SourcePage locale="en" slug="vietnamese-to-japanese" />;
}
