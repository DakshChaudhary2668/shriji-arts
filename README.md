# Shriji Art

A frontend storefront for Shriji Art, built from the eight approved VYRO UI/UX screens and the supporting shopping and account flows.

Built with Next.js App Router, strict TypeScript, SCSS, Motion, GSAP, Lenis, Lucide React, Zustand, React Hook Form and Zod. The homepage uses restrained scroll reveals, with native mobile scrolling and reduced-motion support.

## Frontend scope

- Collection discovery, URL-based filters, product galleries and wishlist interactions.
- Persistent browser-local cart, quantities, saved addresses and profile previews.
- Validated demo checkout with shipping, payment preview, review and confirmation.
- Responsive storefront, account and supporting pages, plus metadata and structured data.

The default customer-facing build uses the complete 50-product source catalogue and real product photos. Checkout, account access and tracking show accurate unavailable-service states with existing-store/contact actions until their backend integrations are connected. Bulk, contact and updates enquiries prepare email drafts; nothing is silently submitted.

The preserved mock checkout/account journey requires an explicit `NEXT_PUBLIC_COMMERCE_DEMO=true` setting. Keep it `false` for the public deployment. Demo orders never collect payment or trigger fulfilment.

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

| Command                         | Checks                                                                                          |
| ------------------------------- | ----------------------------------------------------------------------------------------------- |
| `npm run lint`                  | ESLint checks for application code, browser scripts and tests                                   |
| `npm run typecheck`             | Strict TypeScript checks                                                                        |
| `npm test`                      | Commerce and validation unit tests                                                              |
| `npm run build`                 | Production compilation and route generation                                                     |
| `npm run test:browser`          | Public catalogue, real options, cart, unavailable services, responsive and accessibility checks |
| `npm run test:homepage`         | Responsive homepage, scrolling and reduced motion                                               |
| `npm run test:category-tabs`    | Category images, selection, keyboard focus and filters                                          |
| `node scripts/interactions.mjs` | Normal and reduced-motion interaction scenarios                                                 |

Browser checks require an already-running server. They default to `http://127.0.0.1:3000` and currently use installed Google Chrome at `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`. For another platform, update `executablePath` in the browser scripts; they do not use a downloaded Playwright browser.

To check the production preview from a separate terminal:

```sh
TEST_BASE_URL=http://127.0.0.1:3006 npm run test:browser
TEST_BASE_URL=http://127.0.0.1:3006 npm run test:homepage
```

### Catalogue import and demo regression

The authorized source refresh is documented in [the source DNA report](website-dna-output/shrijiart.com/DESIGN_DNA.md) and [the current frontend readiness record](docs/frontend-readiness.md). Original image URLs, dimensions and hashes are in [the catalogue asset manifest](docs/catalogue-assets.json). The Python import tools use the existing Pillow installation and cached public source responses in `tmp/store-refresh/`; no scraper package was installed.

For the preserved demo regression, stop any running dev server first, then use:

```sh
NEXT_PUBLIC_COMMERCE_DEMO=true npm run dev -- --port 3001
```

In a separate terminal:

```sh
TEST_DEMO=true TEST_BASE_URL=http://127.0.0.1:3001 npm run test:browser
```

Stop that demo server and restart `npm run dev` without the flag for the customer-facing build. Two dev servers cannot share the same Next build directory.

### PDF comparison captures

With the server running, capture the baseline before editing and the result after editing:

```sh
node scripts/visual-qa.mjs before
# Make and verify the visual corrections, then capture again.
node scripts/visual-qa.mjs after
```

This captures all eight approved screens at 1440px desktop and 390px mobile widths. The capture script seeds clearly identified demo cart and order data, so run it only against the explicit demo server when reviewing those historical screens. It also accepts `TEST_BASE_URL`.

For side-by-side desktop comparisons, provide locally extracted PDF pages at `tmp/pdfs/screen-1.png` through `tmp/pdfs/screen-8.png`, install Python's Pillow dependency if needed, then run `python3 scripts/compare-qa.py`. The generated index is `test-results/visual-qa/index.html`. Reference rasters and generated reports are local, ignored files; a fresh clone does not include them. See [the visual QA notes](docs/visual-qa.md) for the documented audit.

## Routes and code map

| Area                      | Routes                                                                                          |
| ------------------------- | ----------------------------------------------------------------------------------------------- |
| Discovery                 | `/`, `/shop`, `/collections/[slug]`, `/search`, `/wishlist`                                     |
| Product and checkout      | `/products/[slug]`, `/cart`, `/checkout`, `/order/success`                                      |
| Account demo              | `/account`, `/account/orders`, `/account/orders/[id]`, `/account/addresses`, `/account/profile` |
| Authentication interfaces | `/login`, `/register`, `/forgot-password`                                                       |
| Brand and support         | `/about`, `/contact`, `/faq`, `/track-order`                                                    |
| Policy placeholders       | `/shipping-policy`, `/returns-policy`, `/privacy-policy`, `/terms`                              |
| Not found                 | `/404` and unknown routes                                                                       |

Collections and products use catalogue slugs, not arbitrary route parameters. The confirmation screen requires a browser-local demo order; placing a demo checkout creates its `DEMO-` reference.

- `src/app/`: route layouts, server-rendered pages, metadata, sitemap and robots.
- `src/components/`: shared storefront, commerce, account and animation interfaces.
- [Catalogue adapter](src/lib/api/catalogue.ts): typed queries over the local [catalogue snapshot](src/data/catalogue.json), ready for a future Express implementation.
- [Commerce store](src/stores/commerce.ts): persisted cart, wishlist and local demo account/order state. Amounts derive from catalogue prices in integer paise.
- [Mock services](src/lib/services.ts) and [validation](src/lib/validation.ts): demo order creation, explicit unavailable authentication and shipping validation.
- [Analytics boundary](src/lib/analytics.ts): consent-aware events and attribution with an injectable adapter. No live provider is configured; browser-side Purchase events are blocked in this demo.
- `public/images/`, `docs/`, `scripts/` and `tests/`: local assets, handoff notes, verification tools and unit tests.

## Design, assets and handoff

The approved VYRO PDF is the visual reference. Later user-approved homepage changes, including additional spacing and removal of numbered hero indicators, are recorded in the homepage revision notes. The PDF and extracted comparison images are not included in this repository.

Real product photos and the original Hindi trademark emblem remain unchanged. The English wordmark is separately typeset. Generated editorial imagery and category-tab images are illustrative assets, not evidence of product specifications, manufacturing processes or brand history. Their prompts, source images and export dimensions are recorded in the asset documentation.

| Document                                                                                                            | Purpose                                             |
| ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| [Design system](docs/design-system.md)                                                                              | Typography, palette and approved visual direction   |
| [Implementation status](docs/implementation-status.md)                                                              | Implemented scope and recorded verification         |
| [Continuation review](docs/continuation-review.md)                                                                  | Frontend gaps addressed and follow-up checks        |
| [Homepage revision](docs/homepage-revision.md)                                                                      | Spacing, navigation and Lenis/GSAP changes          |
| [Visual QA](docs/visual-qa.md)                                                                                      | PDF comparison findings and corrections             |
| [Category-tab review](docs/category-tab-review.md)                                                                  | Generated category imagery and size checks          |
| [Asset manifest](docs/asset-manifest.md)                                                                            | Asset provenance, missing originals and limitations |
| [Editorial prompts](docs/generated-image-prompts.json) and [category prompts](docs/category-tab-image-prompts.json) | Generation records                                  |
| [Performance](docs/performance.md)                                                                                  | Recorded measurements and their limits              |
| [Backend integration](docs/backend-integration.md)                                                                  | Service boundaries and production handoff           |

## Remaining launch dependencies

- Approved high-resolution campaign originals, outstanding decorative assets and complete verified product variants/specifications. Refresh the catalogue snapshot before launch.
- Approved shipping, returns, privacy and terms content. Current policy routes are identified placeholders, not legal policies.
- Express and Supabase services for authenticated accounts, catalogue updates, storage, orders and tracking.
- Server-authoritative stock, prices, taxes, coupons and delivery quotes; hosted Razorpay payment initiation and server-side verification. The current checkout collects no card details.
- Live newsletter and customer communications endpoints, consent-aware analytics providers and production Search Console configuration.
- Deployment-specific indexing controls and renewed performance, accessibility and device checks after production integrations.

No backend integration is required to explore the frontend demo. Browser-local data and mock totals must never be treated as production transaction records.
