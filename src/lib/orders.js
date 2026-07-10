import { eq, inArray, sql } from 'drizzle-orm';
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

export async function getAllOrdersWithItems() {
  const allOrders = await db.select().from(orders).orderBy(orders.createdAt);
  if (allOrders.length === 0) return [];

  const items = await db
    .select()
    .from(orderItems)
    .where(inArray(orderItems.orderId, allOrders.map((o) => o.id)));

  const itemsByOrderId = new Map();
  for (const item of items) {
    if (!itemsByOrderId.has(item.orderId)) itemsByOrderId.set(item.orderId, []);
    itemsByOrderId.get(item.orderId).push(item);
  }

  return allOrders.map((order) => ({ ...order, items: itemsByOrderId.get(order.id) || [] }));
}

export async function getOrderStatusCounts() {
  const rows = await db
    .select({ status: orders.status, count: sql`count(*)::int` })
    .from(orders)
    .groupBy(orders.status);
  return rows.reduce((acc, row) => {
    acc[row.status] = row.count;
    return acc;
  }, {});
}

export async function getOrderById(id) {
  const [order] = await db.select().from(orders).where(eq(orders.id, id)).limit(1);
  if (!order) return null;

  const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
  return { order, items };
}
