import { PricingPage, pricingMetadata } from '@/components/pricing/PricingPage';

export const metadata = pricingMetadata('de');

export default function PricingDEPage() {
  return <PricingPage locale="de" />;
}
