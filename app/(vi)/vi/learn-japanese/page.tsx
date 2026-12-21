import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('vi', 'learn-japanese');

export default function LearnJapaneseVIPage() {
  return <LearnPage locale="vi" page="learn-japanese" />;
}
