import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth';
import { updateProduct, deleteProduct } from '@/lib/products';
import { uploadProductImage } from '@/lib/storage';

const VALID_CATEGORIES = ['mango', 'pickle', 'organic'];
const VALID_FEES = ['free', 'paid'];
const VALID_QUALITY = ['premium', 'standard', 'economy'];

export async function PATCH(request, { params }) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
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
  let imageUrl = formData.get('existingCoverUrl')?.toString() || '';
  if (coverFile && typeof coverFile !== 'string' && coverFile.size > 0) {
    imageUrl = await uploadProductImage(coverFile, category);
  }
  if (!imageUrl) {
    return NextResponse.json({ error: 'কভার ছবি আবশ্যক।' }, { status: 400 });
  }

  const keptGalleryUrls = JSON.parse(formData.get('existingGalleryUrls')?.toString() || '[]');
  const newGalleryFiles = formData.getAll('newGalleryImages').filter((f) => typeof f !== 'string' && f.size > 0);
  const newGalleryUrls = await Promise.all(newGalleryFiles.map((f) => uploadProductImage(f, category)));
  const galleryImageUrls = [...keptGalleryUrls, ...newGalleryUrls];

  const product = await updateProduct(Number(id), {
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

export async function DELETE(request, { params }) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  try {
    await deleteProduct(Number(id));
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err.message === 'HAS_ORDER_HISTORY') {
      return NextResponse.json(
        { error: 'এই পণ্যের অর্ডার হিস্ট্রি আছে, মুছে ফেলা যাবে না। এর বদলে নিষ্ক্রিয় করুন।' },
        { status: 409 }
      );
    }
    throw err;
  }
}
