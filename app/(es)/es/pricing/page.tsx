import { PricingPage, pricingMetadata } from '@/components/pricing/PricingPage';

export const metadata = pricingMetadata('es');

export default function PricingESPage() {
  return <PricingPage locale="es" />;
}
