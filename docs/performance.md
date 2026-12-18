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
