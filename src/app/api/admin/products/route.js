import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth';
import { createProduct } from '@/lib/products';
import { uploadProductImage } from '@/lib/storage';

const VALID_CATEGORIES = ['mango', 'pickle', 'organic'];
const VALID_FEES = ['free', 'paid'];
const VALID_QUALITY = ['premium', 'standard', 'economy'];

export async function POST(request) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const formData = await request.formData();

  const category = formData.get('category');
  const nameBn = formData.get('nameBn')?.toString().trim();
  const priceTaka = Number(formData.get('priceTaka'));
  const deliveryFee = formData.get('deliveryFee') || 'paid';
  const packagingFee = formData.get('packagingFee') || 'paid';
  const quality = formData.get('quality') || 'standard';

  if (!VALID_CATEGORIES.includes(category) || !nameBn || !Number.isFinite(priceTaka) || priceTaka <= 0) {
    return NextResponse.json({ error: 'অকার্যকর তথ্য।' }, { status: 400 });
  }
  if (!VALID_FEES.includes(deliveryFee) || !VALID_FEES.includes(packagingFee)) {
    return NextResponse.json({ error: 'অকার্যকর ফি অপশন।' }, { status: 400 });
  }
  if (!VALID_QUALITY.includes(quality)) {
    return NextResponse.json({ error: 'অকার্যকর কোয়ালিটি অপশন।' }, { status: 400 });
  }

  const coverFile = formData.get('coverImage');
  if (!coverFile || typeof coverFile === 'string' || coverFile.size === 0) {
    return NextResponse.json({ error: 'কভার ছবি আবশ্যক।' }, { status: 400 });
  }
  const imageUrl = await uploadProductImage(coverFile, category);

  const galleryFiles = formData.getAll('galleryImages').filter((f) => typeof f !== 'string' && f.size > 0);
  const galleryImageUrls = await Promise.all(galleryFiles.map((f) => uploadProductImage(f, category)));

  const product = await createProduct({
    category,
    nameBn,
    descriptionBn: formData.get('descriptionBn')?.toString().trim() || null,
    imageUrl,
    galleryImageUrls,
    priceCents: Math.round(priceTaka * 100),
    unitLabel: formData.get('unitLabel')?.toString().trim() || 'কেজি',
    stockQty: Number(formData.get('stockQty')) || 0,
    minOrderQty: Math.max(1, Number(formData.get('minOrderQty')) || 1),
    deliveryFee,
    packagingFee,
    quality,
    isActive: formData.get('isActive') === 'true',
    sortOrder: Number(formData.get('sortOrder')) || 0,
  });

  return NextResponse.json({ product });
}
