import { SourcePage } from '@/components/reference/SourcePage';
import { sourceMetadata } from '@/lib/reference/metadata';

export const metadata = sourceMetadata('vi', 'vietnamese-to-japanese');

export default function Page() {
  return <SourcePage locale="vi" slug="vietnamese-to-japanese" />;
}
