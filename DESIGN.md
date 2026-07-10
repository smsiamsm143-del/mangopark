---
name: MangoPark
description: Orchard-direct storefront for mangoes, pickles, and organic products, sold straight to Bangladeshi shoppers
---

# Design System: MangoPark

<!-- SEED: re-run /impeccable document once the redesign is built, to capture the actual tokens and components. -->

## 1. Overview

**Creative North Star: "The Orchard Stand"**

MangoPark should feel like walking up to the family's own roadside stand at the edge of the orchard, not browsing a marketplace. The product is visible the moment you arrive — real mangoes, real pickles, real prices — and trust comes from that directness, not from a story you have to scroll through first. The system draws from JoyFood (clean white ground, product-forward grid, small confident color accents, minimal shadow) and from FruitShop's navigation pattern, where the active section reads as a solid rounded-full pill in the brand's leaf green against bold black uppercase labels — a small, deliberate signature rather than decoration.

Color carries the full brand identity here: mango-yellow warmth, orange as the call-to-action color, leaf-green for freshness and organic cues, used as three deliberate roles rather than one timid accent. Motion stays responsive, not choreographed — quick, honest feedback on tap and hover, nothing that makes a visitor on a slow connection wait for a show. This explicitly rejects the crowded multi-vendor marketplace feeling (Daraz-style dense grids, banner clutter, anonymous sellers) — MangoPark is one trusted orchard, not a bazaar.

**Key Characteristics:**
- Product-first layout: real products above the fold, everywhere
- Full three-color palette (mango-yellow / orange / leaf-green) used with intent, not restraint
- A confident active-state pill (rounded-full, solid leaf-green, bold uppercase label) as the nav's signature move
- Flat-by-default surfaces; shadow used sparingly, never as decoration
- Serif display type for warmth and craft on headlines, clean sans for body and UI
- Motion limited to responsive feedback — no scroll choreography

## 2. Colors

Full-palette strategy: three named roles, each with a real job, not a single-accent-on-neutral system.

**The Orchard Palette Rule.** Mango-yellow, orange, and leaf-green each carry a distinct meaning — warmth, action, freshness — and none of them is decorative. If a color appears, it's doing one of those three jobs.

- **Mango Yellow** (primary / warmth): the dominant identity color — hero surfaces, badges, brand warmth. `[exact hue to be resolved during implementation — anchor: ripe Himsagar mango skin, not lemon-yellow]`
- **Orchard Orange** (action / CTA): buttons, links, anything the visitor should tap. `[to be resolved during implementation — anchor: the orange already load-bearing across the current site's buttons]`
- **Leaf Green** (freshness / organic / active-state): the FruitShop-style active nav pill, organic-product cues, success states. `[to be resolved during implementation]`
- **Neutral ground**: clean white/near-white, JoyFood-style — the palette sits on a quiet ground, it doesn't compete with it. `[to be resolved during implementation]`

## 3. Typography

**Display Font:** Serif `[family to be chosen at implementation]` — warmth and craft on headlines, not corporate-sans anonymity.
**Body Font:** Sans-serif `[family to be chosen at implementation]` — clean and legible at small sizes on budget phones; must render Bengali well, not just Latin.

**Character:** A serif headline paired with a plain, honest sans body — the contrast of "a family recipe, written down properly" rather than "a startup pitch deck."

### Hierarchy
- **Display** (serif, large/clamp, tight but not cramped): product category headers, hero claims
- **Headline**: section titles
- **Body**: product descriptions, form labels — capped around 65-75ch where prose runs long
- **Label**: nav items, badges, buttons — bold, often uppercase for nav per the FruitShop reference

## 4. Elevation

Flat by default. Depth comes from color and generous white space, not drop shadows — matches the "responsive, not choreographed" motion energy and keeps things fast on slower connections. Shadow, if used at all, is a light, single-purpose lift under a floating action (like the WhatsApp button), never a decorative card treatment.

## 6. Do's and Don'ts

### Do:
- **Do** put real products in view immediately — the home page's first screen is product, not a story.
- **Do** use the rounded-full leaf-green pill for the active/selected nav state, bold uppercase label, echoing the FruitShop reference.
- **Do** let mango-yellow, orange, and leaf-green each do a distinct job (warmth / action / freshness) rather than treating one as "the brand color" and the others as filler.
- **Do** keep motion to responsive feedback (hover, tap, transitions) — nothing that delays a visitor on a slow connection.

### Don't:
- **Don't** build a dense, multi-vendor marketplace grid (Daraz-style clutter, banner-ad noise, anonymous seller cards). MangoPark is one orchard, not a bazaar.
- **Don't** default to the cream/sand/beige near-white "AI template" background — the neutral ground here is clean white or true off-white, not a warm-tinted placeholder.
- **Don't** bury the products under storytelling sections before a visitor sees anything for sale.
- **Don't** use gradient text, side-stripe card borders, or decorative glassmorphism — none of that reads as "family orchard," all of it reads as "generic SaaS template."
