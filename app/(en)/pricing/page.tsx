import { PricingPage, pricingMetadata } from '@/components/pricing/PricingPage';

export const metadata = pricingMetadata('en');

export default function PricingENPage() {
  return <PricingPage locale="en" />;
}
