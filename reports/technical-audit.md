# Maple Leaf Edu-Travel Technical Audit

**Branch:** `codex/technical-audit-2026-11`

**Baseline source:** commit `56e0ee6`, detached local baseline worktree

**Production:** unchanged; no deployment workflow or production branch was modified.

## Summary

The existing React 18, TypeScript and Vite architecture is retained. This pass focused on measurable, low-risk work: reducing the largest media payloads, deferring below-the-fold imagery, fixing route metadata, adding budgets and automated regression coverage, and removing confirmed unused dependencies. The site’s layout, content, original photos and application framework were preserved.

## Performance measurements

Lighthouse 12.8.2, Microsoft Edge, local production builds, mobile simulation, same workstation and settings before/after. Transfer is total Lighthouse network transfer. Values are lab samples and vary between runs; Web Vitals field data (including INP) is not available from local Lighthouse runs.

| Route | Performance before → after | LCP before → after | Transfer before → after | Notes |
|---|---:|---:|---:|---|
| Home | 72 → 74 | 9.2s → 8.2s | 20.59 → 2.61 MB | Transfer −87%; desktop performance 62 → 63 |
| School Immersion | 73 → 76 | 7.0s → 6.3s | 1.83 → 1.67 MB | Accessibility 93 → 96; dense campus map is the remaining Lighthouse issue |
| Travel to China | 70 → 81 | 39.9s → 4.7s | 9.47 → 1.05 MB | LCP −88%; transfer −89% |
| Chinese Language | 74 → 75* | 6.8s → 7.1s* | 34.94 → 3.86 MB | Transfer −89%; LCP remains variable and is not claimed as improved |
| Accommodation | 73 → 70 | 7.6s → 7.4s | 1.65 → 1.48 MB | Transfer/LCP improved slightly; performance score varied down 3 points |

`*` The final Chinese Language run was taken after image lazy-loading and WebP conversion. A preceding run after lazy-loading but before WebP measured 14.98 MB and LCP 5.0s, demonstrating the expected run-to-run LCP variation. The final transfer reduction is repeatable from the resource list; the LCP difference is not evidence of a regression or improvement by itself.

Every sampled route improved SEO Lighthouse from 92 to 100. Accessibility is 100 on four routes and 96 for School Immersion. CLS was zero on the final mobile samples except the home page (0 on the later run; earlier after sample 0.027). Lab results are not a substitute for field Core Web Vitals.

## Asset and bundle results

- `public/`: 197,749,052 bytes → 141,036,833 bytes (−28.7%). Production `dist/`: 198,126,030 bytes → 141,426,796 bytes (−28.6%). Originals were retained under `media-source/originals/` where a derivative replaced the served file.
- Program video: 74,772,634-byte HEVC original moved out of `public/`; 33,454,415-byte H.264/AAC MP4 served instead (−55.3%). Playback remains user initiated (`preload="none"`).
- Travel hero: retained original JPEG in `media-source/originals/`; served 2880 px WebP (805,416 bytes, −84.6%) and 960 px responsive WebP (142,542 bytes) through `srcSet`.
- Chinese Language overview and textbook photos: original PNGs kept; five same-frame WebP derivatives reduce their combined source size from 12,051,538 to 924,972 bytes (−92.3%). Below-fold location and facility images now load lazily.
- Production bundles: JavaScript 279.23 KiB raw across two chunks (budget 350 KiB); CSS 88.52 KiB across two files (budget 100 KiB); video 31.90 MiB (budget 35 MiB). A budget check runs on every CI build.
- Images and video are not bundled into the application JS. This pass did not bulk-convert the full image library because indiscriminate recompression risks changing authentic photographs and content presentation.

## Code, SEO and delivery changes

- `App.tsx` remains the existing page composition; no large structural rewrite was attempted. Fixed a small number of responsive CTA wraps and text contrast issues discovered by audit.
- Added route-specific static title, description, canonical, Open Graph/Twitter metadata and WebPage structured data for the five independently served routes. Added `sitemap.xml`, `robots.txt`, and generated GitHub Pages route entry files. Travel canonical points to its canonical slash URL.
- Moved Google Fonts CSS import to HTML preconnect/stylesheet links. Fonts remain Google-hosted; no font files were copied or substituted.
- Removed confirmed unused `framer-motion` and `react-simple-maps` dependencies/declaration. Updated Vite’s vulnerable dependency tree; `npm audit` reports zero vulnerabilities.
- Added GitHub Actions quality checks (install, lint, build, asset budget, Playwright). There is no deploy/publish job.
- Added 16 Playwright checks for route/SEO delivery, sitemap/robots, internal links, keyboard navigation, external campus links, map selection, lightbox, video loading and 390/768/1440 px overflow/runtime errors.
- Updated README with local development, test and manual GitHub Pages publishing steps.

## Verification

- `npm ci`: successful.
- `npm run build`: successful (TypeScript and Vite 8.4.0).
- `npm run lint`: successful, zero findings.
- `npm run check:budget`: successful.
- `npm run test:e2e`: 16 passed.
- `npm audit --audit-level=low`: zero vulnerabilities.
- Final screenshots and browser results: `outputs/technical-audit/final/`. Five routes were captured at 1440 px and 390 px. All 10 captures returned HTTP 200, no horizontal overflow, no broken or pending images, and no page JavaScript errors.
- External campus link check: 21 verified official campus URLs and the directory URL responded successfully (21 × HTTP 200, 1 × HTTP 206 for a range-capable asset check; no failed links).

## Remaining work and risks

- `src/App.tsx` and `src/App.css` are still large legacy files. Splitting them safely needs a separate, behavior-preserving refactor with visual regression baselines.
- Performance remains uneven: local mobile LCP samples are still above 4 seconds on several routes, largely due to the existing client-rendered page and large visual content. No design/content changes or SSR migration were made.
- Chinese Language retains additional multi-megabyte PNGs outside the five converted images; accommodation and other legacy photo collections also remain large. A reviewed per-asset conversion pass is a good next phase.
- Google Fonts remain third-party hosted. Self-hosting requires validating font licenses, exact family files and visual metrics.
- Lab Lighthouse cannot establish real-user INP or CrUX field values. Capture production RUM/CrUX after release before making field performance claims.
- `docs/accommodation-photo-sources.json` existed untracked before this work and was intentionally left untouched and unstaged.
