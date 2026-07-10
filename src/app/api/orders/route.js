import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { db } from '@/lib/db/client';
import { orders, orderItems, products } from '@/lib/db/schema';
import { getProductsByIds } from '@/lib/products';
import { getDeliverySettings, getEnabledPaymentAccounts, getActiveCartonSizes } from '@/lib/settings';
import { calculateCartonPacking } from '@/lib/packaging';
import { sendNewOrderEmail } from '@/lib/notifications';

const VALID_DELIVERY_METHODS = ['hub', 'home'];

function generateOrderNumber() {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `MP-${Date.now().toString(36).toUpperCase()}${rand}`;
}

export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: 'অকার্যকর রিকোয়েস্ট।' }, { status: 400 });
  }

  const { items, customer, deliveryMethod, paymentMethod, transactionId } = body;

  if (!Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: 'কার্ট খালি।' }, { status: 400 });
  }
  if (!customer?.name?.trim() || !customer?.phone?.trim() || !customer?.address?.trim()) {
    return NextResponse.json({ error: 'নাম, ফোন ও ঠিকানা আবশ্যক।' }, { status: 400 });
  }
  if (!VALID_DELIVERY_METHODS.includes(deliveryMethod)) {
    return NextResponse.json({ error: 'অকার্যকর ডেলিভারি পদ্ধতি।' }, { status: 400 });
  }

  const enabledAccounts = await getEnabledPaymentAccounts();
  const validPaymentMethods = ['cod', ...enabledAccounts.map((a) => a.method)];
  if (!validPaymentMethods.includes(paymentMethod)) {
    return NextResponse.json({ error: 'অকার্যকর পেমেন্ট পদ্ধতি।' }, { status: 400 });
  }
  if (paymentMethod !== 'cod' && !transactionId?.trim()) {
    return NextResponse.json({ error: 'ট্রানজেকশন আইডি আবশ্যক।' }, { status: 400 });
  }

  // Never trust client-sent prices — look products up server-side.
  const requestedIds = items.map((i) => i.productId);
  const dbProducts = await getProductsByIds(requestedIds);
  const productById = new Map(dbProducts.map((p) => [p.id, p]));

  const resolvedItems = [];
  for (const { productId, quantity } of items) {
    const product = productById.get(productId);
    const qty = Number(quantity);

    if (!product || !product.isActive) {
      return NextResponse.json({ error: `পণ্য পাওয়া যায়নি: ${productId}` }, { status: 400 });
    }
    if (!Number.isInteger(qty) || qty <= 0) {
      return NextResponse.json({ error: 'অকার্যকর পরিমাণ।' }, { status: 400 });
    }
    if (product.stockQty < qty) {
      return NextResponse.json(
        { error: `${product.nameBn} এর পর্যাপ্ত স্টক নেই।` },
        { status: 400 }
      );
    }

    resolvedItems.push({
      productId: product.id,
      nameSnapshot: product.nameBn,
      unitLabelSnapshot: product.unitLabel,
      qualitySnapshot: product.quality,
      unitPriceCents: product.priceCents,
      quantity: qty,
      lineTotalCents: product.priceCents * qty,
    });
  }

  const subtotalCents = resolvedItems.reduce((sum, i) => sum + i.lineTotalCents, 0);

  // Delivery fee: waived only if every item in the order is free-delivery.
  const allFreeDelivery = resolvedItems.every(
    (i) => productById.get(i.productId).deliveryFee === 'free'
  );
  const delivery = await getDeliverySettings();
  const deliveryFeeCents = allFreeDelivery
    ? 0
    : deliveryMethod === 'hub'
    ? delivery.hubFeeCents
    : delivery.homeFeeCents;

  // Packaging fee: carton-pack the combined kg of paid-packaging, কেজি-unit items only.
  const totalKg = resolvedItems.reduce((sum, i) => {
    const product = productById.get(i.productId);
    return product.packagingFee === 'paid' && product.unitLabel === 'কেজি' ? sum + i.quantity : sum;
  }, 0);
  const cartonSizes = await getActiveCartonSizes();
  const packagingFeeCents = calculateCartonPacking(totalKg, cartonSizes).totalCostCents;

  const totalCents = subtotalCents + deliveryFeeCents + packagingFeeCents;
  const orderNumber = generateOrderNumber();

  const [orderRow] = await db
    .insert(orders)
    .values({
      orderNumber,
      customerName: customer.name.trim(),
      customerPhone: customer.phone.trim(),
      customerAddress: customer.address.trim(),
      district: customer.district || null,
      deliveryMethod,
      paymentMethod,
      transactionId: transactionId?.trim() || null,
      subtotalCents,
      deliveryFeeCents,
      packagingFeeCents,
      totalCents,
      notes: customer.note?.trim() || null,
    })
    .returning();

  await db.insert(orderItems).values(
    resolvedItems.map((i) => ({
      orderId: orderRow.id,
      productId: i.productId,
      productNameSnapshot: i.nameSnapshot,
      unitLabelSnapshot: i.unitLabelSnapshot,
      qualitySnapshot: i.qualitySnapshot,
      unitPriceCents: i.unitPriceCents,
      quantity: i.quantity,
      lineTotalCents: i.lineTotalCents,
    }))
  );

  // Decrement stock at order creation (restock manually on cancellation).
  for (const item of resolvedItems) {
    const product = productById.get(item.productId);
    await db
      .update(products)
      .set({ stockQty: product.stockQty - item.quantity })
      .where(eq(products.id, item.productId));
  }

  // Fire-and-forget — never block order creation on notification failure.
  sendNewOrderEmail(orderRow, resolvedItems.map((i) => ({
    productNameSnapshot: i.nameSnapshot,
    quantity: i.quantity,
    lineTotalCents: i.lineTotalCents,
  }))).catch(() => {});

  return NextResponse.json({ orderNumber: orderRow.orderNumber, orderId: orderRow.id });
}
