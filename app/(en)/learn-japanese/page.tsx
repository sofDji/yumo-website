import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('en', 'learn-japanese');

export default function LearnJapaneseENPage() {
  return <LearnPage locale="en" page="learn-japanese" />;
}
