# Asset manifest

## Latest premium product presentation

All 50 products now have a studio presentation made from unchanged original photo pixels and separate generated foreground masks. Product listings use ivory and soft shadows; three client-selected homepage product cards share a warm editorial backdrop. Hero, gift-box art and Hindi emblem are untouched. Original gallery photos remain available beside the new studio view. See [the review](product-studio-review.md), [asset provenance](product-studio-assets.json) and [prompts](product-studio-prompts.json). These records supersede earlier statements that product presentation retains its original photographic backgrounds.

## Original authorised catalogue assets
`imported-assets.json` records each downloaded file, its exact original URL, dimensions and status. `scripts/import-assets.py` imports 24 products and 65 local assets from the public Shriji Art site. Product prices are integer paise, fetched on 16 December 2026 from `https://shrijiart.com/wp-json/wc/store/v1/products?per_page=100`. Source URLs and verification date are stored with each product.

- `public/images/brand/logo.png`: original `Summer1.png` from the existing site.
- `public/images/brand/logo-light.png`: original `Summer4.png` from the existing site. Its coloured wordmark is retained as supplied.
- `public/images/products/{catalogue-id}-{angle}.webp`: actual catalogue photos, up to four angles for featured products and two for others, resized to a maximum 1400px edge. No generated product photos or unrelated stock images.
- `public/fonts/`: local WOFF2 subsets, source Google Fonts, with OFL licences. Next Font preloads the used faces.

## Historical concept-crop sources (retired from the rendered site)
The PDF has one flattened screen image per page. Separate high-resolution photography was not supplied. The following local placeholders isolate only text-free artwork; no page screenshot, navigation, button, product card or baked-in label is used as website layout.

| Local asset | Isolated source | Intended replacement |
|---|---|---|
| `hero/krishna.webp` | Page 1 Krishna artwork | Wide cinematic Krishna photo, ideally 2400px+, room for copy on left |
| `hero/about-krishna.webp` | Page 8 Krishna artwork | Wide brand hero photo, 2400px+ |
| `hero/ganesh.webp` | Page 2 Ganesh artwork | Wide shallow collection/account banner, 2400 × 600 or larger |
| `hero/hanuman.webp` | Page 1 Hanuman landscape artwork | Wide Hanuman/temple editorial photograph, 2400px+ |
| `collections/spiritual.webp` | Page 1 Ganesh crop | Portrait collection artwork, 900 × 1100 or larger |
| `collections/home-decor.webp` | Page 1 lotus lamp crop | Portrait décor collection artwork, 900 × 1100 or larger |
| `collections/gifting.webp` | Page 1 gift crop | Portrait approved gift image, 900 × 1100 or larger |
| `collections/car-dashboard.webp` | Page 1 Shiva crop | Portrait approved dashboard image, 900 × 1100 or larger |
| `editorial/hanuman.webp` | Page 1 Hanuman close-up | Editorial sculpture photo, 1400 × 900 or larger |
| `editorial/ganesh.webp` | Page 8 Ganesh artwork | Editorial Ganesh photo, 1400 × 1000 or larger |
| `editorial/newsletter.webp` | Page 1 lotus lamp footer artwork | Wide shallow lotus lamp image, 1400 × 400 or larger |

These historical crops have been replaced in the rendered site by the generated exports described below. Original approved photographs remain the best route to exact visual fidelity. Concept sculpture artwork is illustrative, not a product specification. The most valuable missing asset is the original full-resolution Krishna hero.

## Missing factual content
Approved legal policies, complete shipping rules/fees, return terms, product-specific care instructions, remaining dimensions/materials, genuine reviews, actual variant catalogue, real account data and live delivery estimates remain unavailable. All imported products are simple products: a single Standard edition is shown. Do not fabricate multiple sizes or variant prices. Five products have explicit source dimensions; other dimensions/materials are labelled unconfirmed.

## Additional isolated concept crops from the correction pass
- `editorial/confirmation-krishna.webp`: only the text-free Krishna artwork on PDF page 6; replaces the incorrect wide hero crop in the confirmation portrait. Original high-resolution portrait artwork is still needed.
- `editorial/commerce-floor.webp`: only the bottom stone/flower/lamp artwork on PDF page 4, below all UI text; used as a shallow decorative footer strip for cart/checkout.
- `editorial/commerce-leaves.webp`: only the text-free upper-right leaves on PDF page 4; masked as a small corner decoration. No form, button, label or legal copy is included.
- The About screen's mandala decoration remains unavailable as a separate approved asset and is not redrawn.

Card and gallery images now use complete-item fitting because the actual catalogue includes portrait photos. Replacing those photos with approved wider originals would improve visual similarity without cutting off merchandise.

## Current regenerated editorial artwork
The user authorized regeneration of all non-product imagery. Ten built-in image-generation masters now supply all fifteen editorial/category/decorative slots as versioned local WebP files. See `generated-assets.json` for native/export dimensions and crop geometry, `generated-image-prompts.json` for the complete prompt set, and `output/generated-images/` for source PNGs. The source references are the eight approved PDF screens. No new software or third-party skill package was installed.

These are illustrative brand scenes, not product specifications or photographs of purchasable inventory. Product images and original Hindi-logo PNG files are byte-identical to the committed baseline (65 files checked in `test-results/preserved-assets.json`). The user authorized separate typography for the English wordmark; `BrandLogo` frames the original emblem without recoloring or regenerating its pixels.

All exports use native pixels without upscaling. Browser captures verify native pixels against painted CSS size; this does not guarantee 2× retina coverage on every large display. High-resolution original campaign artwork, complete verified product information, the separate approved mandala and approved policies remain unavailable.

## Spiritual Collection tab images
The user replaced the custom SVG direction with generated images. Seven transparent category assets are documented in [category-tab-review.md](category-tab-review.md), with complete prompts in category-tab-image-prompts.json and native/export geometry in category-tab-assets.json. Their original PNGs are under output/generated-images/category-tabs; optimized WebP files are under public/images/category-tabs. These are illustrative navigation art and never replace inventory photography.

## Paras feedback: product presentation

All 63 referenced local photographs across the 24-product snapshot resolve. Product photos were not edited or regenerated; shared square `contain` frames and padding normalize their presentation. Additional elephant pair / Lakshmi-Ganesh single or pair variants need approved SKU relationships, pack contents, prices, availability and corresponding originals. Existing gallery angles are not variation photos. See [the iteration record](paras-feedback-iterations.md).

## 26 December complete source refresh

The latest import supersedes the earlier 24-product/63-image snapshot: all 50 sitemap-confirmed products, 291 source gallery references, 283 unique product originals and 417 public image-library records are inventoried in [catalogue-assets.json](catalogue-assets.json) and [store-image-library.json](store-image-library.json). One same-pixel repeated Hanuman gallery reference is omitted from display; all originals remain archived. Five 500×500 Khatu Shyam images require larger source files for crisp enlarged views.

The owner requested actual white Lakshmi, seven-horse and orange Hanuman photos in the three collection cards; the gift-box image, Krishna hero and Hindi emblem remain unchanged. No product was redrawn. [Frontend readiness](frontend-readiness.md) records current quality and policy authority.
