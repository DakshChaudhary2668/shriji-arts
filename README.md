# Shriji Art

A frontend storefront for Shriji Art, built from the eight approved VYRO UI/UX screens and the supporting shopping and account flows.

Built with Next.js App Router, strict TypeScript, SCSS, Motion, GSAP, Lenis, Lucide React, Zustand, React Hook Form and Zod. The homepage uses restrained scroll reveals, with native mobile scrolling and reduced-motion support.

## Frontend scope

- Collection discovery, URL-based filters, product galleries and wishlist interactions.
- Persistent browser-local cart, quantities, saved addresses and profile previews.
- Validated demo checkout with shipping, payment preview, review and confirmation.
- Responsive storefront, account and supporting pages, plus metadata and structured data.

Checkout and account data are local demonstrations. No real payment, production order, authenticated session or newsletter subscription is created. Authentication forms report the unavailable backend rather than simulating a successful login.

## Local development

Use Node.js 22.19 or newer and npm for the complete installed toolchain, including Lighthouse. The current workspace uses Node.js 26.12.0. Install the locked dependencies from the repository root:

```sh
npm ci
npm run dev
```

Open [the local storefront](http://127.0.0.1:3000). No credentials or backend services are required.

For a different canonical deployment origin, copy [.env.example](.env.example) to `.env.local` and set `NEXT_PUBLIC_SITE_URL`. The default is `https://shrijiart.com`. This public value controls metadata URLs; it is not a payment or database credential.

### Production preview

```sh
npm run build
npm run start -- --port 3006
```

Open [the production preview](http://127.0.0.1:3006). Port 3006 allows the development server to remain on port 3000. Production builds use Webpack because the local build environment blocked Turbopack's SCSS worker.

## Verification

| Command | Checks |
| --- | --- |
| `npm run lint` | ESLint checks for application code, browser scripts and tests |
| `npm run typecheck` | Strict TypeScript checks |
| `npm test` | Commerce and validation unit tests |
| `npm run build` | Production compilation and route generation |
| `npm run test:browser` | Routes, shopping flows, overflow and accessibility checks |
| `npm run test:homepage` | Responsive homepage, scrolling and reduced motion |
| `npm run test:category-tabs` | Category images, selection, keyboard focus and filters |
| `node scripts/interactions.mjs` | Normal and reduced-motion interaction scenarios |

Browser checks require an already-running server. They default to `http://127.0.0.1:3000` and currently use installed Google Chrome at `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`. For another platform, update `executablePath` in the browser scripts; they do not use a downloaded Playwright browser.

To check the production preview from a separate terminal:

```sh
TEST_BASE_URL=http://127.0.0.1:3006 npm run test:browser
TEST_BASE_URL=http://127.0.0.1:3006 npm run test:homepage
```

### PDF comparison captures

With the server running, capture the baseline before editing and the result after editing:

```sh
node scripts/visual-qa.mjs before
# Make and verify the visual corrections, then capture again.
node scripts/visual-qa.mjs after
```

This captures all eight approved screens at 1440px desktop and 390px mobile widths. The capture script seeds clearly identified demo cart and order data. It also accepts `TEST_BASE_URL`.

For side-by-side desktop comparisons, provide locally extracted PDF pages at `tmp/pdfs/screen-1.png` through `tmp/pdfs/screen-8.png`, install Python's Pillow dependency if needed, then run `python3 scripts/compare-qa.py`. The generated index is `test-results/visual-qa/index.html`. Reference rasters and generated reports are local, ignored files; a fresh clone does not include them. See [the visual QA notes](docs/visual-qa.md) for the documented audit.

## Routes and code map

| Area | Routes |
| --- | --- |
| Discovery | `/`, `/shop`, `/collections/[slug]`, `/search`, `/wishlist` |
| Product and checkout | `/products/[slug]`, `/cart`, `/checkout`, `/order/success` |
| Account demo | `/account`, `/account/orders`, `/account/orders/[id]`, `/account/addresses`, `/account/profile` |
| Authentication interfaces | `/login`, `/register`, `/forgot-password` |
| Brand and support | `/about`, `/contact`, `/faq`, `/track-order` |
| Policy placeholders | `/shipping-policy`, `/returns-policy`, `/privacy-policy`, `/terms` |
| Not found | `/404` and unknown routes |

Collections and products use catalogue slugs, not arbitrary route parameters. The confirmation screen requires a browser-local demo order; placing a demo checkout creates its `DEMO-` reference.

- `src/app/`: route layouts, server-rendered pages, metadata, sitemap and robots.
- `src/components/`: shared storefront, commerce, account and animation interfaces.
- [Catalogue adapter](src/lib/api/catalogue.ts): typed queries over the local [catalogue snapshot](src/data/catalogue.json), ready for a future Express implementation.
- [Commerce store](src/stores/commerce.ts): persisted cart, wishlist and local demo account/order state. Amounts derive from catalogue prices in integer paise.
- [Mock services](src/lib/services.ts) and [validation](src/lib/validation.ts): demo order creation, explicit unavailable authentication and shipping validation.
- [Analytics boundary](src/lib/analytics.ts): consent-aware events and attribution with an injectable adapter. No live provider is configured; browser-side Purchase events are blocked in this demo.
- `public/images/`, `docs/`, `scripts/` and `tests/`: local assets, handoff notes, verification tools and unit tests.

- [Design system](docs/design-system.md)
- [Assets and missing originals](docs/asset-manifest.md)
- [Implementation and verification](docs/implementation-status.md)
- [Backend integration](docs/backend-integration.md)

The approved visual direction is preserved. Real catalogue photos/prices replace illustrative product imagery and claims. High-resolution editorial originals and approved legal/shipping content are still required for launch.

For the approved-design audit, open [the visual comparison index](test-results/visual-qa/index.html) and [correction notes](docs/visual-qa.md). Run `node scripts/visual-qa.mjs after` for all eight screens at 1440px and 390px, and `node scripts/interactions.mjs` for normal/reduced-motion scroll and interaction checks. Both accept `TEST_BASE_URL`; the active dev preview is http://127.0.0.1:3000. Regenerating the side-by-side index uses `scripts/compare-qa.py` with Pillow and the extracted PDF reference images in `tmp/pdfs`.

The generated Spiritual Collection tab images can be verified with `npm run test:category-tabs` against the running server (or set `TEST_BASE_URL`). Asset prompts, dimensions and captures are documented in [docs/category-tab-review.md](docs/category-tab-review.md).

The latest homepage spacing, navigation and Lenis/GSAP pass is documented in [docs/homepage-revision.md](docs/homepage-revision.md). Run `npm run test:homepage` for responsive and reduced-motion checks. The dev server runs at http://127.0.0.1:3000.
