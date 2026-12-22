import { SourcePage } from '@/components/reference/SourcePage';
import { sourceMetadata } from '@/lib/reference/metadata';

export const metadata = sourceMetadata('vi', 'korean-to-japanese');

export default function Page() {
  return <SourcePage locale="vi" slug="korean-to-japanese" />;
}
