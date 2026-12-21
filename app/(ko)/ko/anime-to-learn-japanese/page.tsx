import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('ko', 'anime-to-learn-japanese');

export default function AnimeToLearnJapaneseKOPage() {
  return <LearnPage locale="ko" page="anime-to-learn-japanese" />;
}
