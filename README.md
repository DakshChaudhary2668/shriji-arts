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

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run start
npm run test:browser
```

The browser test uses installed Google Chrome at the standard macOS path; adjust `scripts/verify.mjs` for another platform. `TEST_BASE_URL` can point the tests at a production server.

- [Design system](docs/design-system.md)
- [Assets and missing originals](docs/asset-manifest.md)
- [Implementation and verification](docs/implementation-status.md)
- [Backend integration](docs/backend-integration.md)

The approved visual direction is preserved. Real catalogue photos/prices replace illustrative product imagery and claims. High-resolution editorial originals and approved legal/shipping content are still required for launch.

For the approved-design audit, open [the visual comparison index](test-results/visual-qa/index.html) and [correction notes](docs/visual-qa.md). Run `node scripts/visual-qa.mjs after` for all eight screens at 1440px and 390px, and `node scripts/interactions.mjs` for normal/reduced-motion scroll and interaction checks. Both accept `TEST_BASE_URL`; the active dev preview is http://127.0.0.1:3000. Regenerating the side-by-side index uses `scripts/compare-qa.py` with Pillow and the extracted PDF reference images in `tmp/pdfs`.

The generated Spiritual Collection tab images can be verified with `npm run test:category-tabs` against the running server (or set `TEST_BASE_URL`). Asset prompts, dimensions and captures are documented in [docs/category-tab-review.md](docs/category-tab-review.md).

The latest homepage spacing, navigation and Lenis/GSAP pass is documented in [docs/homepage-revision.md](docs/homepage-revision.md). Run `npm run test:homepage` for responsive and reduced-motion checks. The dev server runs at http://127.0.0.1:3000.
