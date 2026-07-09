import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth';
import { createCartonSize } from '@/lib/settings';

export async function POST(request) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const capacityKg = Number(body?.capacityKg);
  const priceTaka = Number(body?.priceTaka);

  if (!Number.isFinite(capacityKg) || capacityKg <= 0 || !Number.isFinite(priceTaka) || priceTaka < 0) {
    return NextResponse.json({ error: 'অকার্যকর তথ্য।' }, { status: 400 });
  }

  const carton = await createCartonSize({
    capacityKg,
    priceCents: Math.round(priceTaka * 100),
    isActive: body.isActive !== false,
    sortOrder: Number(body.sortOrder) || 0,
  });

  return NextResponse.json({ carton });
}
