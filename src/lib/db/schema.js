import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  jsonb,
  timestamp,
} from 'drizzle-orm/pg-core';

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  category: text('category').notNull(), // 'mango' | 'pickle' | 'organic'
  nameBn: text('name_bn').notNull(),
  descriptionBn: text('description_bn'),
  imageUrl: text('image_url').notNull(),
  priceCents: integer('price_cents').notNull(),
  unitLabel: text('unit_label').notNull().default('কেজি'),
  variants: jsonb('variants'),
  stockQty: integer('stock_qty').notNull().default(0),
  isActive: boolean('is_active').notNull().default(true),
  sortOrder: integer('sort_order').notNull().default(0),
  deliveryFee: text('delivery_fee').notNull().default('paid'), // 'free' | 'paid'
  packagingFee: text('packaging_fee').notNull().default('paid'), // 'free' | 'paid'
  minOrderQty: integer('min_order_qty').notNull().default(1),
  quality: text('quality').notNull().default('standard'), // 'premium' | 'standard' | 'economy'
  galleryImageUrls: jsonb('gallery_image_urls').notNull().default([]),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  orderNumber: text('order_number').notNull().unique(),
  customerName: text('customer_name').notNull(),
  customerPhone: text('customer_phone').notNull(),
  customerAddress: text('customer_address').notNull(),
  district: text('district'),
  paymentMethod: text('payment_method').notNull(), // 'cod' | 'bkash' | 'nagad' | 'rocket' | 'upay'
  transactionId: text('transaction_id'),
  paymentVerified: boolean('payment_verified').notNull().default(false),
  status: text('status').notNull().default('pending'), // pending|confirmed|shipped|delivered|cancelled
  deliveryMethod: text('delivery_method').notNull().default('home'), // 'hub' | 'home'
  subtotalCents: integer('subtotal_cents').notNull(),
  deliveryFeeCents: integer('delivery_fee_cents').notNull().default(0),
  packagingFeeCents: integer('packaging_fee_cents').notNull().default(0),
  totalCents: integer('total_cents').notNull(),
  notes: text('notes'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export const orderItems = pgTable('order_items', {
  id: serial('id').primaryKey(),
  orderId: integer('order_id')
    .notNull()
    .references(() => orders.id, { onDelete: 'cascade' }),
  productId: integer('product_id').references(() => products.id),
  productNameSnapshot: text('product_name_snapshot').notNull(),
  unitLabelSnapshot: text('unit_label_snapshot'),
  qualitySnapshot: text('quality_snapshot'),
  unitPriceCents: integer('unit_price_cents').notNull(),
  quantity: integer('quantity').notNull(),
  lineTotalCents: integer('line_total_cents').notNull(),
});

export const adminUsers = pgTable('admin_users', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const cartonSizes = pgTable('carton_sizes', {
  id: serial('id').primaryKey(),
  capacityKg: integer('capacity_kg').notNull(),
  priceCents: integer('price_cents').notNull(),
  isActive: boolean('is_active').notNull().default(true),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export const deliverySettings = pgTable('delivery_settings', {
  id: integer('id').primaryKey().default(1),
  hubFeeCents: integer('hub_fee_cents').notNull().default(0),
  homeFeeCents: integer('home_fee_cents').notNull().default(0),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export const paymentAccounts = pgTable('payment_accounts', {
  id: serial('id').primaryKey(),
  method: text('method').notNull().unique(), // 'bkash' | 'nagad' | 'rocket' | 'upay'
  receiveNumber: text('receive_number'),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});
