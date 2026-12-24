# Paras feedback: frontend iterations

This pass implements the supported frontend feedback without changing the hero or collection artwork, integrating a backend, installing packages, committing or pushing.

## Changes

- Shared product cards use a square frame, consistent padding and `object-fit: contain`. Hover no longer scales the photo past its frame. Shop, collections, search, wishlist, homepage and related-product cards share the same component. Original photographs, backgrounds and product proportions remain intact.
- Homepage order is hero, collections, Hanuman feature, Best Sellers, Crafted with Purpose, newsletter and footer. Best Sellers is above the story. A zero-width mobile story-image container was corrected without replacing its artwork.
- `/bulk-orders` uses the existing typography, palette, contact details and responsive form patterns. Desktop/mobile navigation and the footer place Bulk Orders before About. The page has metadata, breadcrumbs and a sitemap entry. Its validated enquiry prepares an email draft; it sends nothing automatically and stores no enquiry details.
- Product options use real thumbnail photos and Pack/Design labels rather than “Edition.” Royal Elephant has the confirmed Single piece label; the existing deer pair and Thinker set use Set of two and Set of three. Other products show their existing pictured design. Product/variant IDs, prices, availability and cart compatibility are preserved. Shared selection updates the gallery, price and specification label when real variant data supplies a choice; no extra choices were created.
- Product information links now lead to delivery, returns and product assistance. No COD, seven-day return, unconditional free-delivery or delivery-time promise was added.
- The optional-analytics popup is removed because no provider is configured. Tracking requires both a configured adapter and consent; attribution collection stops and stale attribution is removed when no adapter exists. Privacy preferences retain withdrawal and disable opt-in while unavailable. Shopping storage remains in use; terms acceptance does not grant analytics consent.
- “Inspired by India” in the shared strip and homepage value label becomes “For puja & home,” supported by the existing devotional and home-decor catalogue. Product-source descriptions remain unchanged.
- Focus contrast on dark navigation/footer bands, footer field touch size and footer benefit text were improved. The Hindi emblem and existing English wordmark lockup remain unchanged.

## Verified source data and blocked inputs

The existing snapshot contains 24 products and 63 referenced local product photographs. All references resolve. Product identities, source URLs, prices, availability and photo paths match the committed baseline; 102 tracked image/hero files were compared byte-for-byte and remain unchanged.

The public [Royal Elephant](https://shrijiart.com/product/royal-elephant-single/) page explicitly lists Quantity: 1 Piece and has no variation selector. The [Lakshmi Ganesh](https://shrijiart.com/product/lakshmi-ganesh-murti-idol/) page has no variation selector or explicit single-versus-pair offer. A picture of two figures alone is not authority for separately purchasable configurations.

| Input needed                                                  | Current handling                                                                                                                                                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Elephant set of two; separate/pair Lakshmi and Ganesh options | No invented choices. Supply approved product/variant IDs, pack contents, prices, availability and photos mapped to each option. Existing SKUs remain separate products.                                |
| Other finish, size or design variations                       | Supply the actual option labels, parent-product relationships and image mapping. Gallery angles are not treated as different products or variants.                                                     |
| Uniform studio backgrounds or equal subject scale             | Current photos are intact and consistently framed. Matching studio originals are needed if the different existing backgrounds and in-photo margins must also become uniform.                           |
| COD, delivery charges, timelines and returns                  | Confirm eligibility, destination/product exclusions, thresholds and approved policy wording before publishing purchase promises.                                                                       |
| Footer logo marked “Correction”                               | Current `BrandLogo` frames the original `/images/brand/logo.png` Hindi emblem with a separate typeset English wordmark. Request an annotated correction or approved lockup; preserve the Hindi emblem. |

The live product pages display COD, seven-day returns, free delivery and 4–7-day delivery badges, but these are insufficient eligibility data. The live [cancellation/return policy](https://shrijiart.com/cancellation-return-policy/) asks customers to report damaged or incorrect items within three days and describes customer-paid return shipping. A separate [refund policy](https://shrijiart.com/return-and-refund-policy/) includes an unrelated website definition. The public announcement also qualifies free shipping as orders over ₹499. These discrepancies require owner-approved policies, not copying the badges into this preview.

## Storage and later integrations

- `shriji-commerce-v1` in local storage: cart, wishlist, optional demo profile/addresses and local demo orders.
- `shriji-consent` in local storage: saved preference, separate from any terms acceptance.
- `shriji-attribution` in session storage: removed while no analytics adapter is configured. With an adapter it requires consent.
- No live analytics provider, authentication, payment or bulk-enquiry endpoint is connected. The bulk form keeps contact information in form memory and prepares a `mailto:` draft only.

Before enabling a future analytics provider, supply its purposes and disclosures, introduce a separate opt-in flow with equally accessible refusal and persistent withdrawal, and review/version any previously saved consent for that provider. Do not start tracking simply because an old local preference or T&C checkbox exists.

Search optimization remains a later backend task: agree catalogue search requirements, expose the search/filter/pagination API, and choose relevance/indexing behavior against the real catalogue. The current local search implementation is preserved. Backend orders, auth, payment, shipping and enquiry delivery are also deferred.

## Verification

- `npm run lint`, `npm run typecheck`, `npm test` (11 tests) and `npm run build` passed.
- Existing browser suite: 56 routes, 13 flows, 16 overflow checks, zero page/console errors, zero axe violations across nine audited states.
- Existing homepage suite: seven viewport widths and two motion flows passed. Category tabs: 14 checks passed. Existing interaction suite: 14 normal/reduced-motion scenarios passed.
- `node scripts/paras-iterations-qa.mjs`: 12 desktop/mobile captures at 1440px and 390px, four functional journeys, six axe audits with no violations or page errors. Covers photo framing, section order, navigation, form errors/focus, draft preparation, gallery/fullscreen, pack labels and cart persistence.
- Before/after captures are local ignored files in `test-results/paras-iterations/`, with an `index.html` comparison viewer. The targeted report is `test-results/paras-iterations/report.json`. The approved hero and collection assets were preserved rather than regenerated.
- Installed Hallmark rendered sweep: zero hard failures. Its remaining footer-newsletter Reflex is retained because this is the existing approved global footer. The accent-coverage warning is accepted for the established olive CTA/navigation treatment. Standalone TSX static findings about absent CSS are not treated as valid render failures: styling lives in the shared imported stylesheets. No clean whole-site Hallmark score is claimed.

Visual checks use installed desktop Chrome and emulated mobile widths. Physical-device testing, screen-reader testing, real email-client delivery and policy/legal approval remain outside this pass. No backend integration, installation, commit or push was performed.
