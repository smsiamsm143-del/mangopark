import { NextResponse } from 'next/server';
import { getDeliverySettings, getEnabledPaymentAccounts, getActiveCartonSizes } from '@/lib/settings';

const METHOD_LABELS = { bkash: 'বিকাশ', nagad: 'নগদ', rocket: 'রকেট', upay: 'উপায়' };

export async function GET() {
  const [delivery, accounts, cartons] = await Promise.all([
    getDeliverySettings(),
    getEnabledPaymentAccounts(),
    getActiveCartonSizes(),
  ]);

  return NextResponse.json({
    hubFeeCents: delivery.hubFeeCents,
    homeFeeCents: delivery.homeFeeCents,
    paymentAccounts: accounts.map((a) => ({
      method: a.method,
      label: METHOD_LABELS[a.method] || a.method,
      receiveNumber: a.receiveNumber,
    })),
    cartonSizes: cartons.map((c) => ({ capacityKg: c.capacityKg, priceCents: c.priceCents })),
  });
}
