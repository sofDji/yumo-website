import { SourcePage } from '@/components/reference/SourcePage';
import { sourceMetadata } from '@/lib/reference/metadata';

export const metadata = sourceMetadata('ko', 'english-to-japanese');

export default function Page() {
  return <SourcePage locale="ko" slug="english-to-japanese" />;
}
