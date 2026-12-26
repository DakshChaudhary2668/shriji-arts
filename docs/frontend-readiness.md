# Frontend readiness: source refresh and client corrections

The subsequent [premium imagery pass](product-studio-review.md) adds original-photo studio views, coherent collection backdrops and current browser evidence. Source photographs remain intact; presentation backgrounds now differ from the import-stage descriptions below. No new performance score or backend completion is claimed.

26 December 2026. This record supersedes the earlier 24-product snapshot and the default public demo-screen behavior. The existing approved design is retained. This frontend pass did not start backend integration or install third-party software.

## Implemented

- Imported all 50 products returned by the public WooCommerce Store API. Their URLs exactly match the product sitemap. Prices, stock/purchasability, names, SKUs, descriptions, categories and original image URLs are retained in a dated raw source snapshot.
- Imported all 283 unique product gallery originals, covering 291 source references. The customer galleries display 290 references after removing one exact same-pixel duplicate on the orange Hanuman. All originals remain archived.
- Archived the entire publicly returned image library: 417 image records across all five advertised pages, including the 283 product originals. API headers report 422; the five-item discrepancy is documented, not treated as an inaccessible asset that was successfully downloaded.
- Preserved actual source image appearance: 275 files are byte-identical native originals, eight are native-size lossless WebP exports verified against decoded source pixels. Responsive product rendering uses quality 90. No product shape, color, material, background or engraving was regenerated.
- Client-selected collection photos: white Lakshmi product 3112, seven-horse product 3678, orange Hanuman product 3713. Gifting artwork, Krishna hero and the original Hindi emblem remain unchanged.
- Equal font-relative spacing between Shri, Ji and Art in one shared navbar/footer wordmark. Word gaps are measured in browser checks, including mobile. Accessible link names include the visible trademark; text stays fully opaque throughout scroll reveals so animation does not reduce reading contrast.
- Bulk enquiry heading and initial fields moved upward; the form precedes the longer introduction on mobile. Validation and email-draft behavior remain functional and honest.
- Photo-led choices now link to real separately priced pack/color/design listings. Royal Elephant single/pair, white/gold elephant single/pair, yellow/red Monk and multicolour/gold Guru options are real source products. Ganesh and Lakshmi/Ganesh alternatives are labelled as designs rather than misrepresented as identical-model color variants.
- Removed “Shown design” and the redundant single-option selector. No unpublished variant prices, stock, single/set mapping or photos were fabricated. Each selected option loads its own real product route, gallery, price and cart identity.
- Applied owner-approved Cash on Delivery, 7-day easy returns, Free Delivery and “Get it delivered in 4–7 days” labels beneath purchase controls. Promo strip now reads “Free shipping & 7-day easy returns.” Shipping/returns summary pages match those labels.
- Concise card/order-summary titles retain full original product names in the source data. Product detail copy uses paragraphs and source care instructions. Cards share a square contain frame, aligned information/actions and complete-product presentation.
- The source yellow Monk description contains copied red-product wording. That conflicting sentence is omitted from customer copy; the original response remains in the raw snapshot.
- Related rails now use category/deity relationships and exclude the current product and its displayed purchase options. This removes repetitive first-catalogue recommendations. Mixed Lakshmi/Ganesh items appear under both deity filters. Local frontend search matches individual words and real SKUs without requiring adjacent text; no search backend was added.
- Customer-facing checkout, account, authentication, confirmation and tracking routes present accurate unavailable-service states while their integrations are absent. They point to order assistance/the existing store and cannot create pretend confirmed orders or authenticated sessions.
- Existing mock checkout/account journeys are preserved behind the explicit `NEXT_PUBLIC_COMMERCE_DEMO=true` flag for development regression. The default example is false. Keep it false for a public deployment.
- Contact/bulk/update forms prepare explicit email drafts. No fake subscription, enquiry submission, payment or production Purchase event is generated. Optional analytics remains off.

## Evidence and tools

- [Website DNA and source screenshots](../website-dna-output/shrijiart.com/DESIGN_DNA.md).
- [Raw catalogue](catalogue-source.json), [product image manifest](catalogue-assets.json), [public image-library manifest](store-image-library.json), [source-data issues](catalogue-data-issues.json).
- Public storefront browser runner: `npm run test:browser`; full source-photo/client checks: `node scripts/paras-iterations-qa.mjs`.
- Source import tools: `scripts/refresh-catalogue.py` and `scripts/archive-store-images.py`. Both use public read-only endpoints; no source-site form/cart/account action is called. Cached raw data/originals are local in `tmp/store-refresh/`.
- Original-image/source parser tests: `python3 tests/catalogue_import_test.py`.
- Before/after comparison viewer: local ignored `test-results/store-refresh/index.html`; final captures under `test-results/store-refresh/final/` and reports in `test-results/store-refresh/report.json`.

## Verification

- Lint, strict TypeScript, 16 TypeScript unit tests, four Python source/image checks and production build pass.
- Default public browser suite: 81 successful route checks plus explicit not-found checks; 18 desktop/mobile captures, six flow checks and ten axe audits with zero detected violations or page errors.
- Existing client-iteration suite: 12 desktop/mobile layout captures, four functional journeys and six axe audits pass.
- Existing homepage suite: seven widths (1920, 1440, 1280, 1024, 768, 390, 360), two motion journeys pass. Spiritual-category suite: 14 checks pass. Existing interaction suite: 14 normal/reduced-motion checks pass.
- Opt-in demo regression: 82 route checks, 13 functional journeys, 16 overflow checks and nine axe states pass. Includes guest checkout, editing shipping, saved addresses, demo confirmation/history/tracking and wishlist persistence.
- All 417 archived image-library paths decode as images and all 290 displayed product-gallery references resolve. Hindi-logo files, approved hero source and gifting image match the previous committed bytes.

Local mobile Lighthouse against the final production build at 127.0.0.1:3006 scored Performance 99, Accessibility 100, Best Practices 100 and SEO 100. LCP: 1.9 seconds; CLS: 0; total blocking time: 10 ms. This is a local lab measurement (raw JSON: test-results/store-refresh/lighthouse.json), not a deployed/field guarantee. Text remains fully opaque during reveals and accessible brand labels include the visible trademark.

These are automated Chrome and emulated-mobile checks; they do not establish complete accessibility, real-device behavior or production transaction readiness.

## Remaining inputs and launch dependencies

1. Five Khatu Shyam product 3651 photos are only 500×500. Larger originals are needed for genuinely sharp large/retina zoom; no invented detail was generated.
2. Five media records advertised by the API are not exposed in its public responses. An authorized media export can reconcile this source discrepancy. No access controls were bypassed.
3. The source exposes 50 simple products and no WooCommerce variation arrays. Additional same-model single/set/color combinations need an approved SKU/pack/finish/photo mapping; do not infer a bundle merely because two different statues appear in a photo.
4. The owner explicitly approved the four trust labels during this conversation, superseding the older conflicting badges/policy wording for this frontend. Exact return eligibility, exclusions, dispatch-vs-delivery definitions, calendar/working days, refund processing and shipping operations still need a complete approved policy/fulfilment specification. None were invented.
5. Complete legal privacy/terms text remains unfinished and noindexed. The current pages describe actual frontend behavior and provide contact assistance; they are not represented as finalized legal policies.
6. Authentication, server-authoritative pricing/stock/taxes/coupons, production orders, Razorpay, shipping/tracking, communications and enquiry submission require backend integration. The frontend now exposes those limits accurately.
7. Physical-device and screen-reader checks, real email-client delivery, deployment/field performance and end-to-end live transactions remain unverified.
8. Existing-store handoff links assume the WordPress store remains available at shrijiart.com. Connect the commerce services or revise that handoff before moving this frontend onto the same domain, to avoid a circular shopping link.

No backend readiness or live checkout completion is claimed. The next phase can connect the existing typed service boundaries after the catalogue/policy inputs are agreed.
