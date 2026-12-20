# Spiritual category images

The user's latest correction superseded custom SVG authoring. All seven custom tab SVGs were removed and replaced by generated raster images; no hand-drawn SVG substitute or external skill package is used.

| Category | Recognizable attributes |
|---|---|
| All Spiritual | Open lotus and simple arch halo |
| Krishna | Bansuri flute, crown and peacock feather |
| Ganesh | Elephant head, ears, crown and curved trunk |
| Hanuman | Gada and devotional crown; no comic face |
| Shiva | Trishula, matted-hair topknot and crescent |
| Buddha | Seated meditation, unadorned monastic robe and ushnisha; no Hindu crown |
| Lakshmi | Crowned goddess on a lotus, lotus-bearing arms and blessing gesture |

The built-in image-generation tool produced seven separate transparent masters. `category-tab-image-prompts.json` contains the full prompts; `output/generated-images/category-tabs/` contains the original PNGs. `scripts/prepare-category-tabs.py` normalizes transparent bounds and exports 160 × 160 WebP images with even padding. The seven exports total 73,470 bytes, displayed at 40 × 40 CSS pixels, with Next Image serving responsive derivatives. Source alpha is preserved. `category-tab-assets.json` records dimensions, crops and output files.

Warm antique-gold materials, restrained sculptural proportions and transparent backgrounds connect the set to the existing Shriji Art art direction. Image colors remain unchanged in both ivory and olive tabs. Existing typography, category names, navigation and URL filters are retained. Native horizontal scrolling on phones keeps complete labels visible; keyboard focus brings each tab into view. The images are decorative (`alt=""`, hidden from assistive technology) because the adjacent text supplies the link name.

The six external category-specific reference pages could not be retrieved by the browsing tool, including alternate canonical URLs. The supplied contemporary attributes and approved PDF were used; no rejected archaeological/museum references were used or claimed as inspected. These assets are illustrative category artwork, not photographs of purchasable products. Product photography and Hindi-logo source files remain unchanged.

## Verification

`npm run test:category-tabs` captures the actual tabs at 1440px and 390px with a 2× device scale. It checks all seven selected/unselected states at both widths, keyboard order and visible focus, one active link, intact price/sort filters, image decoding, at least 2× requested bitmap density, decorative alt semantics and overflow. Fourteen category/viewport cases pass with no browser errors. The capture directory is `test-results/category-tabs/after/`; the old SVG state is preserved in `before/`.

`test-results/category-tabs/asset-size-review.png` compares larger artwork with actual 40px presentation on ivory and olive. `states.png` records actual rendered selected/unselected links; `before-after.png` compares the old SVG tab row with the generated images.

The preceding full frontend audit is documented separately in `continuation-review.md`. Existing product, cart, checkout and account functionality was preserved. No cultural certification or approval by the photographers of the unreachable reference pages is implied.
