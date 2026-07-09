# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev              # start dev server (Turbopack)
npm run build             # production build
npm run start             # run production build
npm run lint               # next lint (must pass with zero warnings before considering work done)

npm run db:generate       # drizzle-kit generate — creates a migration from schema.js changes
npm run db:migrate        # drizzle-kit migrate — applies pending migrations to DATABASE_URL
npm run db:seed-products  # scripts/seed-products.mjs — seeds/upserts the product catalog
npm run db:seed-admin     # scripts/seed-admin.mjs — usage: npm run db:seed-admin -- <email> <password>
npm run db:seed-settings  # scripts/seed-settings.mjs — seeds the delivery_settings singleton + 4 payment_accounts rows
```

There is no test suite. Verification is done by running the dev server and hitting real routes/APIs (curl or a browser) against the real Supabase database — there is no mocking layer.

All `db:*` scripts and `scripts/*.mjs` files run outside Next.js's own env loading, so they're invoked with `node --env-file=.env.local` (see the `db:*` script definitions) and must use explicit `.js` extensions on relative imports (Node ESM requirement — Next's bundler tolerates extensionless imports, plain Node does not).

Required env vars (see `.env.example`): `DATABASE_URL` (Supabase Postgres, session pooler recommended for local/IPv4), `ADMIN_SESSION_SECRET`, `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` (Storage uploads — service role, not anon/publishable), `RESEND_API_KEY` + `NOTIFY_EMAIL_TO` (optional; order notification emails silently no-op if unset).

## Architecture

Next.js 15 App Router, plain JavaScript (no TypeScript), React 19, Tailwind v4 (CSS-first — no `tailwind.config.js`, theme lives in `src/app/globals.css`). Path alias `@/*` → `src/*` (`jsconfig.json`). Postgres via Supabase + Drizzle ORM using the `postgres` (postgres-js) driver — not `@neondatabase/serverless`, despite the DB being reachable via a Neon-style pooler URL.

**This is a Bengali-first, mobile-first storefront** (80% of traffic is mobile) for a mango/pickle business (mangoparkbd.com). `lang="bn"` in the root layout; new user-facing copy should default to Bengali to match existing pages. No component library — everything is hand-rolled Tailwind utility classes, emoji-as-icons, gradient/rounded-2xl card aesthetic.

### Data layer

- `src/lib/db/schema.js` — Drizzle schema: `products`, `orders`, `orderItems`, `adminUsers`, `cartonSizes`, `deliverySettings` (singleton row, id fixed at 1), `paymentAccounts`.
- `src/lib/db/client.js` — the Drizzle client; throws at import time if `DATABASE_URL` is unset.
- `src/lib/products.js`, `src/lib/orders.js`, `src/lib/settings.js` — all DB access goes through these data-access modules (never query `db` directly from route handlers or components). All money fields are integer cents (`priceCents`, `totalCents`, etc.) — `src/lib/format.js` `formatTaka()` is the only place that converts to a ৳ display string.

### Auth

Custom lightweight session auth — no NextAuth/Clerk. `src/lib/auth.js` signs/verifies an httpOnly JWT cookie (`mp_admin_session`, `jose`) and exports `requireAdminSession()`, which every `/api/admin/*` route calls first. `src/middleware.js` separately guards page access to `/admin/*` (redirects to `/admin/login`), but each API route must still call `requireAdminSession()` itself — middleware does not protect API routes.

### Image storage

`src/lib/storage.js` uploads to a public Supabase Storage bucket (`product-images`) using the service-role client (bypasses RLS). Only admin product create/edit routes touch this. `next.config.mjs` whitelists the Supabase storage domain via `images.remotePatterns` — required for `next/image` to render uploaded product photos. Local file previews (before upload, `blob:` URLs) use a plain `<img>`, not `next/image`, which cannot resolve `blob:` URLs.

### Cart → checkout → order pipeline

`src/lib/cart/CartContext.js` is a client-side React Context + `localStorage`-persisted cart, mounted in `src/app/layout.js` wrapping `<main>`, `<MobileBottomNavbar>`, and `<CartToast>`. Cart line items snapshot price, `minOrderQty`, `deliveryFee`, and `packagingFee` at add-time for display/estimation purposes only.

**Nothing from the client is trusted for money.** `src/app/api/orders/route.js` re-fetches every product server-side and recomputes price, stock, delivery fee, and packaging fee from scratch before writing an order — this is the pattern to follow for any new checkout-adjacent logic.

- Delivery fee is charged once per order (not per item) at the `hub` or `home` flat rate from `deliverySettings`, and is waived entirely only if *every* item in the order has `deliveryFee === 'free'`.
- Packaging fee only considers items where `packagingFee === 'paid'` **and** `unitLabel === 'কেজি'` (weight-based products) — their quantities sum into one order-wide kg total, run through `src/lib/packaging.js`'s `calculateCartonPacking(totalKg, cartonSizes)`. That function is a pure DP (no DB access) so it can run both server-side (authoritative) and client-side in `src/app/checkout/page.js` (live estimate) — keep it dependency-free if you touch it. It minimizes carton *count* first, total cost second, and allows overpacking when sizes don't evenly divide the target.
- Payment methods are dynamic, not hardcoded: `bkash`/`nagad`/`rocket`/`upay` are only offered at checkout if the admin has set a non-empty `receiveNumber` for that method in `payment_accounts` (`cod` is always available). `GET /api/checkout-config` is the single public endpoint the checkout page calls to get current fees/methods/carton sizes.

### Storefront product rendering

`MangoCard`, `PickleCard`, `OrganicProduct` (`src/app/components/`) are shared, reused as-is across the home page, `/products`, and the per-category pages — they accept a `products` prop (fetched server-side by the parent page via `src/lib/products.js`) rather than owning their own data. `src/app/components/ProductBadges.js` renders the quality/free-delivery/free-packaging/min-order badges on every card from the same product fields.

### Admin panel (`src/app/admin/*`, protected by middleware)

Four sections — Orders, Products, Cartons, Settings — each following the same shape: a server-component list page, `new/` and `[id]/edit/` pages sharing one client `*Form.js` component, and route handlers under `src/app/api/admin/<section>/`. Product/carton "delete" is a real hard delete but is blocked with a 409 if the row is FK-referenced (e.g. a product with order history) — the API route should catch and surface this rather than let it 500. Note: Drizzle + postgres-js wraps the underlying Postgres error under `err.cause`, so a foreign-key-violation check is `err.cause?.code === '23503'`, not `err.code`.

### Styling gotcha worth knowing

`globals.css` sets `body { color: var(--foreground) }`, and `--foreground` flips between near-black and near-white under `prefers-color-scheme: dark`. Any element without an explicit `text-gray-*`/`text-white` class inherits this and can go invisible on a white card in dark mode — every existing component sets colors explicitly for this reason; new form inputs/labels/table cells must do the same rather than relying on inheritance.
