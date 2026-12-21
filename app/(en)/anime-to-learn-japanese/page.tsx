import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('en', 'anime-to-learn-japanese');

export default function AnimeToLearnJapaneseENPage() {
  return <LearnPage locale="en" page="anime-to-learn-japanese" />;
}
