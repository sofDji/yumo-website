import { SourcePage } from '@/components/reference/SourcePage';
import { sourceMetadata } from '@/lib/reference/metadata';

export const metadata = sourceMetadata('ko', 'korean-to-japanese');

export default function Page() {
  return <SourcePage locale="ko" slug="korean-to-japanese" />;
}
