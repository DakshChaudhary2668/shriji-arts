# Frontend correction blueprint

The approved Shriji Art design is fixed. This pass supplies content and targeted refinements within it.

## P0 — Catalogue truth and customer state

Import every public product, all gallery originals and source category tags. Validate against the product sitemap and API pagination. Keep real product/variant IDs and prices authoritative within the static snapshot. Hide the mock checkout/account journey by default; show accurate service availability and routes to order assistance/existing store. Never claim a local demo is a confirmed purchase.

Affected: `scripts/refresh-catalogue.py`, `src/data/catalogue.json`, `src/lib/commerce.ts`, `src/config/store.ts`, `src/components/service-availability.tsx`, checkout/account/auth/confirmation/tracking boundaries.

## P1 — Client corrections

Use equal word gaps in the shared English wordmark; preserve the Hindi emblem. Move bulk form heading/fields upward and put the form first on mobile. Keep the approved gifting card and hero; change only Spiritual, Home Décor and Car Dashboard to the specified real products. Import real single/pair and finish/color listings and link them with photo-led controls. Use the owner's approved four trust promises and matching promo copy. Update shipping and returns summaries without inventing unspecified operational terms.

Affected: shared header/footer/logo, BulkEnquiry, collection definitions, ProductPurchase, product options, supporting policy content and scoped SCSS.

## P2 — Readability and repetition

Use concise display titles with full original names retained in data. Render source descriptions as paragraphs, extract exact care instructions and remove the known copied red-color sentence on the yellow Monk. Remove same-pixel gallery duplicates. Recommend related products by category/deity while excluding selected product/options. Keep the original color, shape, proportions and details of every photograph.

## Acceptance

- All 50 product routes, existing supporting routes and original-photo references resolve.
- Real pack/color selection loads the correct SKU listing, price, images and cart identity.
- Navbar/footer word gaps match at desktop/mobile widths; no overflow at supported breakpoints.
- Bulk enquiry heading and initial fields are visible higher on laptop/mobile; validation moves focus to the first invalid field.
- All four approved promises appear under purchase controls; promo and policy summaries agree.
- Public checkout/account/confirmation routes cannot create pretend orders or sessions.
- Existing mock journeys remain tested only under an explicit demo flag.
- Test keyboard/focus, reduced motion, image decoding/density, cart persistence, search/filter behavior and missing-product handling.
- Run lint, strict TypeScript, meaningful source/commerce tests, production build and browser accessibility checks. Record limits rather than claiming complete production readiness.
