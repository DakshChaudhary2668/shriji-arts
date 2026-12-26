# Premium imagery pass

The owner selected clean ivory studio backgrounds with soft shadows for product listings, with warmer editorial collection cards. This pass changes photographic presentation, not inventory or the approved page compositions.

## Delivered

- All 50 products use generated foreground masks over their unchanged original photographs. Sculptures are never painted by the generator: their faces, colours, engraving, proportions and bases come from the source files. No generative sharpening or invented surface detail is used.
- Shared square framing fits the complete product to an 80% safe area, preserves its aspect ratio and aligns its base. Listings, search, wishlist, related products, Best Sellers and photo-led product choices share this treatment.
- Every product gallery adds a separately labelled studio view before all existing original photos. Original angles, contextual scenes and dimensions remain available. Swipe, thumbnail selection, fullscreen, keyboard dismissal, focus return and restrained hover zoom work with the new view.
- The actual white Lakshmi, seven horses and orange Hanuman are composited over one generated warm limestone/olive backdrop, derived from the unchanged gifting reference. The hero, gift-box artwork and original Hindi emblem are unchanged.
- Gallery pagination has its own space below the image. Thumbnail strips scroll rather than compressing below touch-target size. Fullscreen studio views fit their available height without clipping.
- The broader accessibility check found three existing issues, now corrected: the promo strip lacked a landmark; mobile listing headings skipped a level; the full Add to Cart label did not contain its visible text as one phrase. No visual redesign accompanied these fixes.

## Asset provenance

Runtime mapping: `src/data/product-studio.json`. Fifty original generated PNG mask masters: `output/generated-images/product-masks/`. Native-size lossless WebP delivery masks: `public/images/product-masks/`. Their decoded RGB values match the PNG masters exactly. Delivery total fell from 15,990,849 bytes to 4,820,640 bytes (69.9% smaller).

`docs/product-studio-assets.json` records original-photo paths/hashes, mask/master hashes, dimensions and byte sizes. `docs/product-studio-prompts.json` records the built-in generation method and prompts; the earlier peacock prototype prompt was not retained verbatim and is explicitly identified as such. A direct generated peacock edit was rejected because it changed feather detail. A hand-obscured Durga source was replaced by the unobstructed original gallery photo, not reconstructed.

The shared backdrop is `public/images/collections/studio-backdrop-v1.webp`. It contains no product. Ordinary responsive image compression/resampling still applies in the browser; the source photographs are untouched. Generated mask boundaries have been visually reviewed, not claimed to be mathematically exact segmentations.

## Verification

- Production build: passes, including all 84 generated routes/static entries.
- ESLint and strict TypeScript: pass.
- 18 TypeScript tests and five Python checks: pass. New checks cover portrait/landscape/offset framing, product-to-source mapping, mask aspect alignment, original-photo hashes and lossless mask conversion.
- New image browser suite: 100 listing checks (all 50 at 1440px and 390px), 14 gallery journeys, four full axe scans and two motion checks pass; no page errors. The suite verifies original-photo access, thumbnail target sizes, fullscreen, keyboard/focus return, wishlist activation, mask downloads, square frames and overflow.
- Existing storefront suite: 81 route checks, 18 captures, six shopping journeys and ten WCAG axe audits pass. Existing client-iteration suite: 12 layouts, four journeys and six audits pass. Existing interactions suite: 14 normal/reduced-motion checks pass.
- Homepage suite: all seven supported widths and two motion journeys pass without overflow or page errors.
- Reviewed a contact sheet of all 50 rendered desktop cards plus desktop/mobile collection cards and representative detailed galleries. Evidence is in `test-results/product-studio/`; before captures are preserved separately. No new Lighthouse score is claimed for this image pass.

## Remaining limits

Khatu Shyam product 3651 still has only 500×500 original photographs. They remain soft when enlarged; larger source photography is required for true large/retina detail. Existing source-lighting differences are retained rather than recolouring the merchandise. This is browser/emulated-mobile verification, not physical-device or screen-reader certification.

No backend integration, live payment work or software installation was performed in this imagery pass. The development server remains on port 3000. Existing policy, inventory and launch dependencies remain recorded in `frontend-readiness.md`.
