# Website design DNA — Shriji Art

Reference: https://shrijiart.com/ | Inspected: 26 December 2026 UTC | Scope: catalogue/content refresh and client-requested frontend corrections.

Confidence: High for the public catalogue and archived image records; mixed for legal policy completeness and unavailable commerce services. This is evidence for preserving the approved frontend, not a redesign specification.

## 0. Design thesis

[Observed] The existing store presents devotional idols and home décor through product photography, purpose-based categories and direct shopping actions. Its public WordPress/WooCommerce implementation supplies the real inventory. The target's approved ivory/olive, Cormorant/Manrope system remains the visual authority.

[Proposed, implemented] Lead with the real product, distinguish purchasing options by actual photos, and make order assistance clear while backend services are unavailable. Retain the Krishna hero and approved section structure except for the previously authorized Best Sellers/story reorder.

## 1. Coverage and evidence

| Page    | Source                                                                        | Desktop                                     | Mobile                                    |
| ------- | ----------------------------------------------------------------------------- | ------------------------------------------- | ----------------------------------------- |
| Home    | [Homepage](https://shrijiart.com/)                                            | [1440px](evidence/source-home-1440.png)     | [390px](evidence/source-home-390.png)     |
| Shop    | [Catalogue](https://shrijiart.com/shop/)                                      | [1440px](evidence/source-shop-1440.png)     | [390px](evidence/source-shop-390.png)     |
| Product | [Royal Elephant single](https://shrijiart.com/product/royal-elephant-single/) | [1440px](evidence/source-elephant-1440.png) | [390px](evidence/source-elephant-390.png) |
| Bulk    | [Bulk orders](https://shrijiart.com/bulk-orders/)                             | [1440px](evidence/source-bulk-1440.png)     | [390px](evidence/source-bulk-390.png)     |

[Observed] Capture viewports are 1440×900 and 390×844. [Capture metadata](evidence/capture-index.json) records final URLs, statuses, headings, loaded font faces, body styles, navigation and image URLs. Three target routes were also captured at both widths before editing. Ten public informational pages were archived as raw HTML in local `tmp/store-refresh/pages/`. No source-site forms, purchases or account actions were submitted.

## 2. Brand and identity

[Observed] The original Hindi trademark emblem is used in the target alongside a separately typeset English wordmark. The client's correction requires equal space between Shri, Ji and Art. One shared component now provides the same relative gap in navbar and footer; the emblem file is unchanged.

[Observed] The catalogue spans spiritual idols, home décor, gifting, dashboard items and specific deity categories. No historical milestones, artisan counts or new material claims were inferred from photographs.

## 3. Information architecture

[Observed] Source navigation includes Shop, All Products, Bulk Orders, About and Contact. The product sitemap and public Store API agree on 50 product URLs. All 50 are now represented in the target. Source category assignments are preserved in the normalized catalogue, including multiple deity tags on combined Lakshmi/Ganesh listings.

[Proposed, implemented] Preserve the target's Shop/Collections/Gifting/Bulk Orders/About navigation and search/cart controls. Bulk Orders remains before About on desktop and mobile.

## 4. Storytelling and composition

[Observed] Source home sequence: devotional introduction, Shop by Purpose, Best Sellers, categories, craftsmanship/support claims, Hanuman collection and customer-feedback content. Source claims and reviews are not automatically proof and were not imported as new reviews or ratings.

[Proposed, implemented] The approved target tells its story through Krishna hero → four collection cards → Hanuman feature → actual source Best Sellers → Crafted with Purpose → contact/update invitation → footer. The source homepage's eight currently featured bestseller IDs are recorded in `src/data/catalogue.ts`; the rail no longer selects arbitrary first products.

## 5. Layout and responsive behavior

[Observed] The source screenshots show a white, product-led storefront; the target retains its approved warm editorial treatment. Product tiles have a shared square frame and contain the whole original photograph. Contextual backgrounds remain part of the original images.

[Proposed, implemented] At desktop, the bulk enquiry form sits beside its introduction near the top of the page. At mobile it precedes the longer introduction. Purchase choices wrap into touch-sized photo links. No hero replacement was performed.

## 6. Typography and color evidence

[Observed] Source body computed styles at capture: Arial/Helvetica/Verdana/sans-serif, RGB(51,65,85) text on RGB(255,255,255). The browser reports multiple loaded faces, including Alata, Poppins and Open Sans; this does not mean every element uses them.

[Observed] Target tokens and local fonts are defined in `src/app/tokens.css` and `src/app/layout.tsx`: ivory, olive, warm sand and espresso with local Cormorant Garamond/Manrope. Those values were reused; no new theme was introduced. Source breakpoints and animation durations were not measured.

## 7. Media and originality

[Observed] The Store API supplies 291 gallery references across 50 products, resolving to 283 unique source images. One same-pixel duplicate was removed from a single product's display gallery; every original remains archived. Five Khatu Shyam photos are 500×500; larger originals are unavailable from the returned gallery.

[Observed] Native originals or lossless WebP exports preserve decoded appearance. Responsive product renders use a configured quality of 90. No sculpture shape, color, engraving, background or material was regenerated. See [asset manifest](ASSET_MANIFEST.md).

## 8. Components

[Proposed, implemented] Reuse ProductCard, ProductGallery, ProductPurchase, information tabs, the cart store, BulkEnquiry and the shared header/footer. Related recommendations use category/deity relationships and exclude already-displayed purchase options.

[Observed] All 50 source records are simple products with no published WooCommerce variation arrays. Existing single/pair and color listings are linked as distinct real products; they are not relabelled as fabricated variations of an unrelated SKU.

## 9. Interactions and motion

[Observed] The source gallery, navigation and purchase controls are visible in the captured DOM/screens. Source animation timing, hover transitions and reduced-motion behavior were not comprehensively measured. The screenshots intentionally use reduced motion and do not prove source animation behavior.

[Proposed, implemented] Preserve the target's existing Lenis/GSAP ownership and reduced-motion behavior. New option controls are keyboard-operable links; selecting one loads its real name, price, gallery, availability and product ID. Selected state uses `aria-current`.

## 10. Accessibility and performance

[Proposed] Verify desktop/mobile keyboard navigation, equal wordmark gaps, image decoding, focus recovery, galleries and no horizontal overflow. Automated results are recorded separately; no unmeasured Lighthouse or compliance score is claimed here. Native original files are masters; Next Image supplies responsive optimized delivery.

## 11. Keep and avoid

[Proposed, implemented] Keep the approved target typography, hero, original Hindi emblem and gifting image. Use the client-selected real Lakshmi, seven-horse and Hanuman photographs only in the three requested collection cards. Avoid copying the source's template layout, inconsistent legal text, review claims and repeated/irrelevant recommendations.

## 12. Handoff

Read [implementation blueprint](IMPLEMENTATION_BLUEPRINT.md) and [reference-to-target map](REFERENCE_TO_TARGET.md). The customer-facing build does not create fake orders/accounts. The old mock journey remains explicitly opt-in for development verification. Backend order creation, authentication, shipping validation and payment verification remain separate work.

## 13. Limitations

[Unavailable] The public image API advertises 422 records but returns 417 unique public entries across its five pages. All returned originals were archived; the five-record discrepancy remains unresolved. No private endpoint or access-control bypass was attempted.

[Observed] The owner explicitly approved the supplied COD, free delivery, seven-day easy-return and 4–7-day delivery labels in this conversation. Older source policies conflict; their additional exclusions, working/calendar-day definitions and refund rules were not invented. Complete privacy/terms and operational return handling remain launch dependencies.
