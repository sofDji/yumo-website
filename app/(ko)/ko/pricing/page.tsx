import { PricingPage, pricingMetadata } from '@/components/pricing/PricingPage';

export const metadata = pricingMetadata('ko');

export default function PricingKOPage() {
  return <PricingPage locale="ko" />;
}
