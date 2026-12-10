'use client';

import { useEffect, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import {
  browserPrice,
  defaultPrice,
  formatPrice,
  type StorePrice,
  type StoreProduct,
} from '@/lib/local-price';

/**
 * The visitor's App Store price. Starts on the US price so the server render
 * and the first client render agree, then switches once mounted.
 */
export function useLocalPrice(product: StoreProduct = 'pro'): StorePrice {
  const [price, setPrice] = useState(() => defaultPrice(product));
  useEffect(() => setPrice(browserPrice(product)), [product]);
  return price;
}

/**
 * A product's price, Yumo Pro by default. With `free`, a zero in the same
 * currency; with `per`, the price of one of that many units (a credit pack's
 * price per credit), rounded to the cent.
 */
export function LocalPrice({
  locale,
  free = false,
  product = 'pro',
  per,
}: {
  locale: Locale;
  free?: boolean;
  product?: StoreProduct;
  per?: number;
}) {
  const price = useLocalPrice(product);
  const amount = free ? 0 : per ? Math.round((price.amount / per) * 100) / 100 : price.amount;
  return <>{formatPrice({ ...price, amount }, locale)}</>;
}
