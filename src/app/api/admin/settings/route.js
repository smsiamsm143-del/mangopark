import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth';
import { updateDeliverySettings, updatePaymentAccounts } from '@/lib/settings';

const VALID_METHODS = ['bkash', 'nagad', 'rocket', 'upay'];

export async function PATCH(request) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid request' }, { status: 400 });

  const hubFeeCents = Math.round(Number(body.hubFeeTaka) * 100) || 0;
  const homeFeeCents = Math.round(Number(body.homeFeeTaka) * 100) || 0;

  await updateDeliverySettings({ hubFeeCents, homeFeeCents });

  const accounts = Array.isArray(body.paymentAccounts) ? body.paymentAccounts : [];
  const filtered = accounts.filter((a) => VALID_METHODS.includes(a.method));
  await updatePaymentAccounts(filtered);

  return NextResponse.json({ ok: true });
}
