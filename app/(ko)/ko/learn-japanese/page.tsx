import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('ko', 'learn-japanese');

export default function LearnJapaneseKOPage() {
  return <LearnPage locale="ko" page="learn-japanese" />;
}
