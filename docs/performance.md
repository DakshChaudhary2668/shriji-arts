# Measured performance

Mobile Lighthouse run on the final local production build, 16 December 2026. Chrome headless, default Lighthouse mobile simulation and throttling; no remote CDN/backend/analytics integrations.

| Measure | Final result | Target |
|---|---:|---:|
| Performance | 97 | 90+ where practical |
| Accessibility | 100 | 95+ |
| Best Practices | 100 | — |
| SEO | 100 | 95+ |
| First Contentful Paint | 0.9 s | — |
| Largest Contentful Paint | 2.7 s | ≤2.5 s |
| Cumulative Layout Shift | 0 | <0.1 |
| Total Blocking Time | 0 ms | — |

The lab LCP remains 0.2 seconds above the requested target; it is not described as passing that target. INP was not measured: it needs deployed interaction/field data and is not interchangeable with Total Blocking Time.

The initial hero is preloaded with high fetch priority and no opacity entrance delay. User-selected slides still transition. GSAP/ScrollTrigger downloads are gated to the desktop motion-enabled view. Local WOFF2 subsets, local optimised WebP assets and Next Image responsive formats are in use. Original high-resolution editorial art remains a visual dependency; it must be sized/compressed carefully when supplied.

Raw final reports: `test-results/lighthouse-final.report.html` and `.json`. Previous measurements varied (93–100 performance) during implementation and are not guarantees. Re-run on the deployed site after backend, consent and analytics integrations; check real mobile devices and field Core Web Vitals.

## Continuation measurement
The regenerated-asset production homepage was measured with the installed Lighthouse/Chrome mobile simulation. Raw report: `test-results/lighthouse-continuation.report.json` and `.html`. Scores: Performance 100, Accessibility 100, Best Practices 100, SEO 100. FCP 1.1s, LCP 1.9s, CLS 0, TBT 10ms. These are local lab measurements; deployed field INP and real devices remain unmeasured. This later result supersedes the historical baseline above for the audited homepage.

## Homepage spacing and Lenis measurement
Measured the final production homepage with the installed Lighthouse mobile simulation after the spacing and scrolling pass. Performance 99, Accessibility 96, Best Practices 100, SEO 100. LCP 1.9 s, CLS 0, TBT 10 ms. Raw reports: `test-results/lighthouse-homepage-spacing.report.json` and `.html`. Local lab data only; no field INP or real-device measurement.

## 26 December complete-catalogue frontend

Local mobile Lighthouse against the final production build at `http://127.0.0.1:3006/` (Chrome 159): Performance 99, Accessibility 100, Best Practices 100, SEO 100; LCP 1.9s, CLS 0, TBT 10ms. The raw report is local at `test-results/store-refresh/lighthouse.json`, timestamp 2026-12-26T08:21:01.795Z. This run follows the complete 50-product/original-image import and fixes for reveal-text contrast and trademarked accessible labels. It is a local lab run; deployed conditions, INP and physical-device/field results remain unmeasured.
