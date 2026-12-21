import { LearnPage, learnMetadata } from '@/components/reference/LearnPage';

export const metadata = learnMetadata('en', 'anime-japanese-phrases');

export default function AnimeJapanesePhrasesENPage() {
  return <LearnPage locale="en" page="anime-japanese-phrases" />;
}
