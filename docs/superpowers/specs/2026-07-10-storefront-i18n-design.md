# Storefront Bangla/English toggle — design

## Goal

Add a two-language toggle (Bangla default, English optional) to the customer-facing storefront. Product names and descriptions are admin-entered content, not UI chrome, and always render exactly as entered (Bangla) regardless of the selected language. The admin panel is out of scope for the toggle — it becomes plain English throughout, unconditionally.

## Non-goals

- No URL-based locale routing (`/en/...`). Same URL serves both languages.
- No translation of `products.nameBn` / `products.descriptionBn` — these are never passed through the dictionary.
- No admin-panel language switching — admin is English-only, not tied to the locale cookie.
- No new npm dependency (no `next-intl` or similar) — matches the project's existing hand-rolled-Tailwind, no-component-library convention (see `CLAUDE.md`).

## Architecture

### Locale storage

A cookie, `mp_locale`, holds `'bn' | 'en'`. Absence of the cookie means Bangla (the default). No server-side validation beyond checking membership in `['bn', 'en']` — anything else falls back to `'bn'`.

### Dictionaries

`src/lib/i18n/dictionaries/bn.js` and `src/lib/i18n/dictionaries/en.js` export plain JS objects, namespaced by area:

```js
export default {
  nav: { products: '...', reviews: '...', activities: '...', ... },
  home: { ... },
  products: { ... },
  cart: { ... },
  checkout: { ... },
  reviews: { ... },
  activities: { ... },
  footer: { ... },
  common: { addToCart: '...', loading: '...', ... },
};
```

`src/lib/i18n/dictionaries/index.js` exports `getDictionary(locale)` returning the matching object (falls back to `bn`).

### Reading locale

- **Server Components**: `src/lib/i18n/getLocale.js` exports an async `getLocale()` that reads the `mp_locale` cookie via `next/headers` `cookies()`. Pages call `const locale = await getLocale(); const t = getDictionary(locale);` and pass `t` down as needed, or read it directly at the top of the page component.
- **Client Components**: `src/lib/i18n/LocaleProvider.js` is a `'use client'` context provider. The root layout (`src/app/layout.js`, a Server Component) resolves `locale` via `getLocale()` and renders `<LocaleProvider locale={locale}>{children}</LocaleProvider>`. Any client component calls `useLocale()` to get `{ locale, t, setLocale }`. `setLocale` is only meaningful for the toggle button itself.

This split avoids a hydration mismatch: the client provider's initial state comes from the server-resolved cookie value baked into the HTML, not read independently on mount.

### Switching language

The toggle button (client component) on click:
1. Sets `document.cookie = 'mp_locale=en; path=/; max-age=31536000'` (or `bn`) directly — this is a display preference, not sensitive, so no API round-trip is needed.
2. Calls the context's `setLocale(newLocale)` so already-mounted client components re-render immediately.
3. Calls `router.refresh()` so Server Components re-run and pick up the new cookie value.

### `<html lang>`

`src/app/layout.js` currently hardcodes `<html lang="bn">`. This becomes `<html lang={locale}>`, matching whichever language is actually being served.

## Scope of translation

Every piece of storefront UI chrome and static copy is translated: `Navbar.js`, `MobileBottomNavbar.js`, `Footer.js`, `CartToast.js`, `OrderCtaButtons.js`, `ProductBadges.js`, `MangoCard.js`/`PickleCard.js`/`OrganicProduct.js` (labels around the product, not the product's own name/description), and the pages: home, `/products`, `/products/mango`, `/products/mango-pickles`, `/cart`, `/checkout` (including client-side validation messages), `/reviews`, `/activities`, `/order-confirmation/[orderNumber]`.

**Explicitly excluded from translation**: `product.nameBn`, `product.descriptionBn` — rendered verbatim in both languages, sourced directly from the DB, never looked up in a dictionary.

### Existing inconsistency being fixed

`Navbar.js` currently hardcodes some labels in English already (e.g. "Products", "Customer Reviews") while `MobileBottomNavbar.js` hardcodes Bengali (হোম, পণ্য, ...). Both currently ignore any notion of a selected language. Both get rewired to pull from the dictionary so the toggle actually governs all nav chrome consistently, instead of half the nav being permanently English and half permanently Bangla.

### Admin panel cleanup (separate from the toggle)

Independent of the cookie/dictionary system above, remaining Bangla strings in the admin panel (e.g. `ProductForm.js` field labels like "ক্যাটাগরি", "মূল্য (৳)", and its Bangla validation messages) are translated to English inline, in place. Admin pages do **not** read `mp_locale` or the dictionaries — they're just permanently English now.

## Toggle UI

Replaces the phone/call button in `Navbar.js`'s icon row (`handleCallClick` and its `<button>` are removed). A small pill button shows both codes with the active one highlighted, e.g. **বাং** | EN — clearer at a glance than a bare globe icon, since it shows both the current state and the target of a tap. Lives in the same slot for both mobile and desktop (that icon row isn't currently breakpoint-hidden).

## Error handling / edge cases

- Cookie missing or holds an unrecognized value → treated as `'bn'`.
- `document.cookie` write in the toggle has no error path worth handling (browser API, not network).
- No SEO/hreflang tags are added — out of scope; this is a single-market storefront and the non-goal above already rules out URL-based locale routing that hreflang would pair with.

## Testing plan

No test suite exists in this project (per `CLAUDE.md` — verification is manual against the dev server). Verification: run the dev server, toggle language from a page with server-rendered content and confirm no flash/mismatch, click through every storefront page in both languages checking for un-translated strings, submit an actual checkout in each language to confirm validation messages and the confirmation page translate, and confirm product names/descriptions stay Bangla in English mode. Separately, click through the admin panel confirming no Bangla text remains.
