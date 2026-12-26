# Backend integration contract

This frontend is a functional development preview, not a live ordering system.

## Data boundaries
- `src/types/commerce.ts`: stable Product, Variant, CartLine, DemoOrder and Address shapes.
- `src/lib/api/catalogue.ts`: async typed catalogue service. Replace the local implementation with Express requests; product and collection view components retain their props.
- `src/lib/services.ts`: mock checkout adapter and explicit unavailable auth adapter.
- `src/lib/validation.ts`: client validation. Repeat and strengthen validation server-side.
- `src/stores/commerce.ts`: browser-persisted product/variant identifiers and quantities, wishlist, optional demo addresses/profile and demo orders. Stored prices are never an authority for production transactions.

## Express / Supabase
Suggested backend operations: GET catalogue/collections/product by slug; authenticated profile/address/order operations; server-authorised cart pricing; shipping/pincode quote; order creation; payment initiation/verification; tracking. Define pagination/filter response schemas and reject unknown fields. Map Supabase rows to the existing frontend Product DTO. Use authenticated sessions and row-level security for private data; replace the explicitly labelled local demo account boundary with verified sessions. Use Supabase Storage public image URLs through the server-approved Next Image remote patterns when enabled.

Do not put service-role keys, gateway secrets or privileged operations in browser code. There are no secrets in this project. `NEXT_PUBLIC_SITE_URL` is the only required frontend configuration and must match the deployment origin.

## Production order/payment flow
1. Send product/variant IDs and quantities to Express.
2. Resolve live prices, stock, coupon eligibility, tax, delivery rates and availability on the server. Ignore client totals.
3. Create a server-side order and Razorpay order idempotently.
4. Open Razorpay's hosted payment interface. Never collect card details in this app.
5. Verify signatures/webhooks server-side, persist the paid order, deduplicate fulfilment and return authoritative order status.
6. Show success only after backend confirmation. Handle pending, failed, cancelled and retry cases. Clear cart only when appropriate.

Current demo shipping is not charged, and the UI explicitly calls this out. It is not a commercial free-shipping quote. Demo order IDs begin `DEMO-`; they exist only in local storage. No contact/address/card data is included in the stored order. Shipping contact fields stay in form memory unless the user explicitly saves a demo address.

## Authentication and communications
Sign in, registration and password-reset forms validate input, then report that authentication is unavailable. They never fake a login or sent reset email. Newsletter forms do not claim a subscription; they report the missing endpoint. Contact prepares a mailto draft for the user's email app, never sends automatically. Replace these with actual adapters and server-side abuse protection before launch.

## Analytics
`src/lib/analytics.ts` defines the event envelope, consent check, product IDs, integer-paise item prices, INR event value, UUID `eventId` and optional attribution. Events: ViewContent, Search, AddToWishlist, AddToCart, InitiateCheckout, AddPaymentInfo, Purchase.

No live Meta/GA4 adapters are configured. Browser `Purchase` dispatch is deliberately blocked in the demo. In production emit Purchase only for a backend-verified order, reuse the same `eventId` across browser and Meta Conversions API for deduplication, and ensure consent and legal requirements apply to each destination. Attribution is bounded and stored in session storage only after consent. Withdrawing consent removes attribution. No personal checkout data is sent to analytics.

## Launch dependencies
Supply high-resolution original editorial art, final product variants/specifications, approved policies, live shipping/tax/coupon rules, real authentication, order history, payments, email/SMS, analytics providers and Search Console verification. Refresh catalogue snapshots before launch. Product JSON-LD uses the verified snapshot price/availability and no ratings. Protect staging from indexing; enable public indexing only for the approved live deployment. Re-run field performance and accessibility testing after integrations.

## Provider-free preview update

The analytics popup is removed while no adapter is configured; optional attribution is also disabled and stale attribution is cleared. Preferences remain accessible from the footer. Any later analytics integration must introduce a purpose-specific opt-in/refusal flow, retain withdrawal and review/version existing consent before enabling a provider. Terms acceptance is separate. Bulk Orders currently prepares an email draft, with no submission endpoint. Search relevance, indexing and search APIs remain future backend work; none was started in this frontend pass.

## 26 December frontend boundary

The default public frontend now keeps unfinished account, checkout, confirmation and tracking flows behind accurate unavailable-service states. The former local mock journey is opt-in with NEXT_PUBLIC_COMMERCE_DEMO=true for development checks. The catalogue remains an imported local snapshot, not a live commerce integration. Enquiry/update forms prepare explicit email drafts.

The owner approved the supplied Cash on Delivery, free delivery, seven-day easy-return and 4–7-day delivery labels during this pass; older source-policy discrepancies are recorded in frontend-readiness.md. Complete legal text, operational eligibility/refunds and server validation still need integration before real orders launch. No backend or payment integration was started.
