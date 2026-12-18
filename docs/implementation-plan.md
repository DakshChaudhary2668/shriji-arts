# Shriji Art implementation plan

## Inspection completed before application code
- Empty repository on 16 December 2026; no existing configuration, source, or AGENTS.md.
- Visually inspected all eight supplied PDF pages individually (1800px renders in tmp/pdfs).
- PDF contains one flattened raster per screen, no separable original photography or logo.
- Public WordPress homepage and Store API catalogue inspected; factual catalogue values take precedence over illustrative PDF values.
- Installed Hallmark 2.0 locally with skills CLI. Supplied design overrides Hallmark style rules that conflict with the approved screens. Stageshow craft guidance applies to spacing and causal feedback; its faux interface kit and cursor demos do not apply to this functional storefront.

## Sequence
1. Import logo and actual product photographs; isolate text-free PDF editorial art as documented temporary concept assets.
2. Configure Next App Router, strict TypeScript, SCSS, font optimisation and PDF-derived tokens. Build header, navigation, homepage, footer. Render hero before expanding.
3. Server-render catalogue content, dynamic collection/product templates, URL filtering, galleries, wishlist and persistent cart.
4. Validated guest checkout with shipping/payment/review, mock order adapter and explicitly demo confirmation.
5. Shared account boundary and local demo profile/addresses/orders; auth, About and support/legal templates.
6. Restrained Motion and isolated GSAP enhancement, accessibility, technical SEO, consent-aware analytics contract.
7. Build/lint/typecheck, money and validation self-checks, route and shopping-flow browser checks, desktop/mobile screenshots, measured performance and docs.

## Scope and risks
All routes, shared components, catalog fixtures, state, adapters, config, tests and docs are new. No existing user data can be overwritten. Catalogue prices are snapshots in integer paise; checkout never creates a real order or processes payment. Unknown material, dimensions, policies, shipping rates, genuine reviews and account authentication remain explicit integration dependencies.
