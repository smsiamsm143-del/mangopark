import { asc, eq, sql } from 'drizzle-orm';
import { db } from './db/client.js';
import { cartonSizes, deliverySettings, paymentAccounts } from './db/schema.js';

export async function getDeliverySettings() {
  const [row] = await db.select().from(deliverySettings).where(eq(deliverySettings.id, 1)).limit(1);
  return row || { id: 1, hubFeeCents: 0, homeFeeCents: 0 };
}

export async function updateDeliverySettings({ hubFeeCents, homeFeeCents }) {
  const [row] = await db
    .insert(deliverySettings)
    .values({ id: 1, hubFeeCents, homeFeeCents })
    .onConflictDoUpdate({
      target: deliverySettings.id,
      set: { hubFeeCents, homeFeeCents, updatedAt: sql`now()` },
    })
    .returning();
  return row;
}

export async function getPaymentAccounts() {
  return db.select().from(paymentAccounts).orderBy(asc(paymentAccounts.method));
}

export async function getEnabledPaymentAccounts() {
  const all = await getPaymentAccounts();
  return all.filter((a) => a.receiveNumber && a.receiveNumber.trim() !== '');
}

export async function updatePaymentAccounts(list) {
  for (const { method, receiveNumber } of list) {
    await db
      .insert(paymentAccounts)
      .values({ method, receiveNumber: receiveNumber || null })
      .onConflictDoUpdate({
        target: paymentAccounts.method,
        set: { receiveNumber: receiveNumber || null, updatedAt: sql`now()` },
      });
  }
}

export async function getActiveCartonSizes() {
  return db
    .select()
    .from(cartonSizes)
    .where(eq(cartonSizes.isActive, true))
    .orderBy(asc(cartonSizes.sortOrder));
}

export async function getAllCartonSizes() {
  return db.select().from(cartonSizes).orderBy(asc(cartonSizes.sortOrder));
}

export async function getCartonSizeById(id) {
  const [row] = await db.select().from(cartonSizes).where(eq(cartonSizes.id, id)).limit(1);
  return row ?? null;
}

export async function createCartonSize(data) {
  const [row] = await db.insert(cartonSizes).values(data).returning();
  return row;
}

export async function updateCartonSize(id, data) {
  const [row] = await db
    .update(cartonSizes)
    .set({ ...data, updatedAt: sql`now()` })
    .where(eq(cartonSizes.id, id))
    .returning();
  return row;
}

export async function deleteCartonSize(id) {
  await db.delete(cartonSizes).where(eq(cartonSizes.id, id));
}
