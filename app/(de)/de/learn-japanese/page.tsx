import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('de', 'learn-japanese');

export default function LearnJapaneseDEPage() {
  return <LearnPage locale="de" page="learn-japanese" />;
}
