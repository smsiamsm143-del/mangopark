// Run with: npm run db:seed-settings
import { db } from '../src/lib/db/client.js';
import { deliverySettings, paymentAccounts } from '../src/lib/db/schema.js';

async function seed() {
  await db
    .insert(deliverySettings)
    .values({ id: 1, hubFeeCents: 0, homeFeeCents: 0 })
    .onConflictDoNothing();

  for (const method of ['bkash', 'nagad', 'rocket', 'upay']) {
    await db.insert(paymentAccounts).values({ method, receiveNumber: null }).onConflictDoNothing();
  }

  console.log('Seeded delivery_settings singleton and 4 payment_accounts rows.');
}

seed().then(() => process.exit(0)).catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
