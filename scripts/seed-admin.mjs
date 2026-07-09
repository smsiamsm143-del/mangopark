// Run with: npm run db:seed-admin -- owner@example.com "some-password"
import bcrypt from 'bcryptjs';
import { db } from '../src/lib/db/client.js';
import { adminUsers } from '../src/lib/db/schema.js';
import { sql } from 'drizzle-orm';

const [, , email, password] = process.argv;

if (!email || !password) {
  console.error('Usage: npm run db:seed-admin -- <email> <password>');
  process.exit(1);
}

async function main() {
  const passwordHash = await bcrypt.hash(password, 10);

  await db
    .insert(adminUsers)
    .values({ email, passwordHash })
    .onConflictDoUpdate({
      target: adminUsers.email,
      set: { passwordHash },
    });

  console.log(`Admin user ready: ${email}`);
}

main().then(() => process.exit(0)).catch((err) => {
  console.error('Failed to seed admin user:', err);
  process.exit(1);
});
