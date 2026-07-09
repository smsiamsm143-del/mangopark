import { eq } from 'drizzle-orm';
import { db } from './db/client.js';
import { orders, orderItems } from './db/schema.js';

export async function getOrderByNumber(orderNumber) {
  const [order] = await db.select().from(orders).where(eq(orders.orderNumber, orderNumber)).limit(1);
  if (!order) return null;

  const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
  return { order, items };
}

export async function getAllOrders() {
  return db.select().from(orders).orderBy(orders.createdAt);
}

export async function getOrderById(id) {
  const [order] = await db.select().from(orders).where(eq(orders.id, id)).limit(1);
  if (!order) return null;

  const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
  return { order, items };
}
