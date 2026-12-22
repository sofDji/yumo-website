import { SourcePage } from '@/components/reference/SourcePage';
import { sourceMetadata } from '@/lib/reference/metadata';

export const metadata = sourceMetadata('en', 'spanish-to-japanese');

export default function Page() {
  return <SourcePage locale="en" slug="spanish-to-japanese" />;
}
