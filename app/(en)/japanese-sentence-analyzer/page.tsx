import { AnalyzerPage, analyzerMetadata } from '@/components/reference/AnalyzerPage';

export const metadata = analyzerMetadata('en');

export default function AnalyzerENPage() {
  return <AnalyzerPage locale="en" />;
}
