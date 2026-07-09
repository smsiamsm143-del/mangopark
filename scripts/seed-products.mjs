// Run with: npm run db:seed-products
// PLACEHOLDER PRICES: every priceCents below is a guess so the site can launch with a working
// checkout. The owner MUST confirm real prices before going live (update the `products` table,
// e.g. via a DB client, or ask the developer to bulk-update).
import { db } from '../src/lib/db/client.js';
import { products } from '../src/lib/db/schema.js';
import { sql } from 'drizzle-orm';

// Canonical mango list reconciled from the two drifted lists found in the codebase
// (MangoCard.js had 9 items, products/mango/page.js had only 6 of them).
const mangoes = [
  { slug: 'himsagor', nameBn: 'হিমসাগর', image: '/mango/himsagor.png' },
  { slug: 'amropali', nameBn: 'আম্রপালি', image: '/mango/amropali.png' },
  { slug: 'harivanga', nameBn: 'হাড়িভাঙ্গা', image: '/mango/harivanga.png' },
  { slug: 'katimon', nameBn: 'কাটিমন', image: '/mango/katimon.png' },
  { slug: 'gourmoti', nameBn: 'গৌড়মতি', image: '/mango/gourmoti.png' },
  { slug: 'nak-fazli', nameBn: 'নাক ফজলি', image: '/mango/nak-fazli.png' },
  { slug: 'banana-mango', nameBn: 'ব্যানানা ম্যাংগো', image: '/mango/banana-mango.png' },
  { slug: 'bari-4', nameBn: 'বারি-4', image: '/mango/bari-4.png' },
  { slug: 'gopalvog', nameBn: 'গোপালভোগ', image: '/mango/gopalvog.png' },
];

const pickles = [
  { slug: 'amer-ghati-achar', nameBn: 'আমের ঘাটি আচার', image: '/pickle/amer-ghati-achar.png' },
  { slug: 'amer-jhiri-achar', nameBn: 'আমের ঝিরি আচার', image: '/pickle/amer-jhiri.png' },
  { slug: 'tok-misti-jhiri-achar', nameBn: 'টক মিষ্টি ঝিরি আচার', image: '/pickle/tok-misti-jhiri.png' },
  { slug: 'aam-piyaji-achar', nameBn: 'আম পিয়াজি আচার', image: '/pickle/am-piyaji.png' },
  { slug: 'tok-misti-aam-piyaji-achar', nameBn: 'টক মিষ্টি আম পিয়াজী আচার', image: '/pickle/tok-mishti-aam-piyaji-achar.png' },
];

const organic = [
  { slug: 'amsotto', nameBn: 'আমসত্ত্ব', image: '/organic/amsotto.png', unitLabel: 'কেজি' },
  { slug: 'modhu', nameBn: 'প্রাকৃতিক চাকের মধু', image: '/organic/modhu.jpeg', unitLabel: 'কেজি' },
  { slug: 'gur', nameBn: 'খেজুরের গুড়', image: '/organic/gur.jpeg', unitLabel: 'কেজি' },
];

const rows = [
  ...mangoes.map((m, i) => ({
    ...m,
    category: 'mango',
    unitLabel: 'কেজি',
    priceCents: 50000, // PLACEHOLDER: ৳500/kg
    stockQty: 100,
    sortOrder: i,
  })),
  ...pickles.map((p, i) => ({
    ...p,
    category: 'pickle',
    unitLabel: 'কৌটা (৫০০ গ্রাম)',
    priceCents: 30000, // PLACEHOLDER: ৳300/jar
    stockQty: 100,
    sortOrder: i,
  })),
  ...organic.map((o, i) => ({
    ...o,
    category: 'organic',
    priceCents: 40000, // PLACEHOLDER: ৳400/kg
    stockQty: 100,
    sortOrder: i,
  })),
];

async function seed() {
  for (const row of rows) {
    await db
      .insert(products)
      .values({
        slug: row.slug,
        category: row.category,
        nameBn: row.nameBn,
        imageUrl: row.image,
        priceCents: row.priceCents,
        unitLabel: row.unitLabel,
        stockQty: row.stockQty,
        sortOrder: row.sortOrder,
      })
      .onConflictDoUpdate({
        target: products.slug,
        set: {
          category: row.category,
          nameBn: row.nameBn,
          imageUrl: row.image,
          unitLabel: row.unitLabel,
          sortOrder: row.sortOrder,
          updatedAt: sql`now()`,
        },
      });
  }

  console.log(`Seeded ${rows.length} products (${mangoes.length} mango, ${pickles.length} pickle, ${organic.length} organic).`);
  console.warn(
    '\n⚠️  PLACEHOLDER PRICES were used (৳500/kg mango, ৳300/jar pickle, ৳400/kg organic).\n' +
    '   The owner MUST confirm real prices before launch — update the products.price_cents column.\n'
  );
}

seed().then(() => process.exit(0)).catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
