import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth';
import { updateCartonSize, deleteCartonSize } from '@/lib/settings';

export async function PATCH(request, { params }) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json().catch(() => null);
  const capacityKg = Number(body?.capacityKg);
  const priceTaka = Number(body?.priceTaka);

  if (!Number.isFinite(capacityKg) || capacityKg <= 0 || !Number.isFinite(priceTaka) || priceTaka < 0) {
    return NextResponse.json({ error: 'অকার্যকর তথ্য।' }, { status: 400 });
  }

  const carton = await updateCartonSize(Number(id), {
    capacityKg,
    priceCents: Math.round(priceTaka * 100),
    isActive: body.isActive !== false,
    sortOrder: Number(body.sortOrder) || 0,
  });

  return NextResponse.json({ carton });
}

export async function DELETE(request, { params }) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  await deleteCartonSize(Number(id));
  return NextResponse.json({ ok: true });
}
