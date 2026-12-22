import { PricingPage, pricingMetadata } from '@/components/pricing/PricingPage';

export const metadata = pricingMetadata('fr');

export default function PricingFRPage() {
  return <PricingPage locale="fr" />;
}
