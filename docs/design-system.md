# Approved design system

Source: VYRO_Shriji_Art_UIUX_Presentation.pdf, all eight screens visually inspected individually before application code. The presentation is visual reference, not authority for claims or policies. Screens are flattened rasters, not layered design files.

- Ground: ivory `#F3EBDD`, lighter warm paper `#FAF4EB`.
- Ink: espresso `#211D16`; secondary `#51483C`.
- Actions: deep olive `#343B20`, ivory text; hover `#48502E`.
- Accent: antique gold `#B18A50`; accessible darker gold text `#795A2E`.
- Rules: warm sand `#D9C4A8`, subtle `#E5D7C2`.
- Type: locally hosted Cormorant Garamond for editorial heads, Manrope for functional content. Original open-source licences included. WOFF2 subsets include Latin, extended Latin, common punctuation and the rupee sign.
- Desktop container: 1440px, centred; fluid gutters capped at 100px. Collection deck deliberately narrower, with its approved overlap.
- Cards: 7px corners; controls 3–4px; large curves are reserved for collection imagery and editorial arches.
- Motion: 220ms controls, 300ms drawers, 650–900ms editorial movement. No auto-rotating hero, scroll hijacking, custom cursor or loading gate. Hero is visible immediately. All animation has a reduced-motion fallback.
- GSAP owns only the desktop Hanuman banner parallax; it loads when the section approaches the viewport. Motion owns hero artwork transitions and dialog entrance. They do not animate the same element.

## Responsive adaptation
Home tested at 1920, 1440, 1280, 1024, 768, 390 and 360px. Narrow screens use a portrait hero crop, two-column collection and product grids, swipe gallery, mobile navigation/filter dialogs and sticky purchase controls. Desktop product recommendations sit beside product details, below the purchase panel. Checkout becomes a single-column form.

## Deliberate content differences from the PDF
- Use the actual existing website logo assets, not the presentation's visually different wordmark. No logo was recreated.
- Product photography and prices come from the actual catalogue. The concept's uniformly gold sculptures do not represent every real item.
- No illustrative ratings, review counts, discounts, brass claims, stock quantities, artisan counts or return promises.
- Claims in icon strips use restrained factual/aspirational language rather than unverified manufacturing guarantees.
- Confirmation/account screens show orders actually created in this browser's demo, not the presentation's invented customer/order history.

## Hallmark and Stageshow
Hallmark 2.0 installed in `.agents/skills/hallmark`. Its browser checks were used for focus/field contrast, width checks and fresh visual reviews. The approved PDF explicitly overrides its taste rules on italic phrase emphasis, eyebrows, tracked labels, section density, arches, photo balance and newsletter position. Raw reports are not presented as a clean Hallmark score. Both review findings and their fixes are recorded in implementation-status.md.

Stageshow's spacing, hierarchy, icon and causal-feedback guidance informed controls. Its miniature UI kit, faux cursor stories and film gate do not apply to this working store; no authored product-demo illustration was added.

## Correction pass: homepage spacing and interaction
`src/app/fidelity.scss` records the approved-design refinements and the user's later request for a less congested homepage. It enlarges functional typography, restores compact inner-page proportions and adds breathing room between homepage sections. Photos retain the real catalogue and complete-item framing. Native scroll stays in control; GSAP is limited to desktop editorial transforms with cleanup and reduced-motion support. Full direct comparisons are indexed in `test-results/visual-qa/index.html`.

## Authorized wordmark and regenerated art
The Hindi emblem remains the exact original source PNG, framed with CSS. The English wordmark is separately set in the existing editorial serif, as the user authorized. Non-product art uses versioned generated WebP exports listed in generated-assets.json; catalogue photography remains unchanged. Selected editorial GSAP entrances are scoped per page and respect live reduced-motion changes; native scrolling remains in use.
