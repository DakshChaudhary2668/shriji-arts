# Homepage spacing and scroll pass

The user's latest homepage request authorizes a new category layout and more whitespace while preserving the ivory/olive palette, editorial type, current artwork, real product photography and original Hindi emblem. No backend work was started.

- The hero is now one server-rendered Krishna composition. Numbered slide controls, unused slide state and carousel announcements were removed. The existing collection and story actions remain. Desktop copy has a calmer measure; the phone layout places the photograph above the text so the face and headline do not compete.
- The four category cards are separated from the hero. An explicit section heading introduces four evenly spaced arches on desktop, with category names and arrows below the photographs. Tablet and phone layouts use two columns. Product and logo source files remain unchanged.
- Homepage section spacing increased around collections, purpose, the Hanuman feature, Best Sellers and newsletter. Home-only styling lives in `src/app/homepage.scss`; other page layouts retain their styles.
- Homepage desktop navigation now uses the existing Manrope 600 face, as requested.

## Motion and input

The installed `gsap-web` skill and its ScrollTrigger/Lenis guide were used. A separate installed Lenis skill was unavailable. The requested official Lenis runtime, pinned to 1.3.32, was added; no external skill package was installed. Integration follows the [official setup](https://github.com/darkroomengineering/lenis#gsap-scrolltrigger).

On the homepage at desktop widths with a fine pointer, one GSAP ticker drives Lenis in milliseconds; Lenis scroll events update ScrollTrigger. Smooth scrolling stays on the native document. Drawers pause it, pointer/focus interaction settles residual momentum, and route or media-query changes destroy the instance and remove its ticker/listeners. No pinning, snapping or forced scene transitions were added.

GSAP reveals individual cards and editorial items when their actual bounds reach the viewport. Desktop entrances use a small 24px offset and roughly 700ms easing; phones use 12px and 500ms with native touch scrolling. Featured-art parallax is desktop-only and reduced to ±12px. Reduced motion skips smoothing and reveals, reverts inline styles, and retains visible static content. Existing non-home animation distances and timings were preserved.

## Verification

- `npm run test:homepage`: 1920, 1440, 1280, 1024, 768, 390 and 360px; four/two-column geometry, caption separation, overflow, no indicators, semibold nav and static reduced-motion state. Normal-motion desktop/phone journeys check reveals, focus momentum, drawer locking, PageDown, live preference changes and route cleanup.
- `scripts/interactions.mjs`: fourteen normal/reduced-motion scenarios pass, including menus, focus return, carousel edges and vertical-position preservation, gallery/touch, mobile filters and sticky purchase controls. The carousel check waits for entrance animation and native scrolling to settle before measuring its own horizontal interaction.
- ESLint, strict TypeScript, eight unit tests and a production build pass. Before/after captures and reports are under `test-results/homepage-spacing/`; open `index.html` for the visual comparison.

Real-device Safari/Android and deployed field performance are not verified by these Chrome checks. Earlier Lighthouse numbers in performance.md describe the prior measured layout unless a later measurement is explicitly recorded there. The dev server remains available at http://127.0.0.1:3000.
