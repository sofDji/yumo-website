import { PricingPage, pricingMetadata } from '@/components/pricing/PricingPage';

export const metadata = pricingMetadata('vi');

export default function PricingVIPage() {
  return <PricingPage locale="vi" />;
}
