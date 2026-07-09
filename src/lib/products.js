import { and, asc, eq, inArray } from 'drizzle-orm';
import { db } from './db/client.js';
import { products } from './db/schema.js';

export async function getAllActiveProducts() {
  return db
    .select()
    .from(products)
    .where(eq(products.isActive, true))
    .orderBy(asc(products.sortOrder));
}

export async function getProductsByCategory(category) {
  return db
    .select()
    .from(products)
    .where(and(eq(products.category, category), eq(products.isActive, true)))
    .orderBy(asc(products.sortOrder));
}

export async function getProductBySlug(slug) {
  const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getProductsByIds(ids) {
  if (ids.length === 0) return [];
  return db.select().from(products).where(inArray(products.id, ids));
}

export async function getAllProducts() {
  return db.select().from(products).orderBy(asc(products.category), asc(products.sortOrder));
}

export async function getProductById(id) {
  const rows = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function createProduct(data) {
  const slug = `${data.category}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const [row] = await db.insert(products).values({ ...data, slug }).returning();
  return row;
}

export async function updateProduct(id, data) {
  const [row] = await db
    .update(products)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(products.id, id))
    .returning();
  return row;
}

export async function deleteProduct(id) {
  try {
    await db.delete(products).where(eq(products.id, id));
  } catch (err) {
    if (err.code === '23503' || err.cause?.code === '23503') {
      throw new Error('HAS_ORDER_HISTORY');
    }
    throw err;
  }
}
