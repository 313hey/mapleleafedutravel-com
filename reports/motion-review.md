# Motion design review

**Branch:** `codex/motion-design-2026-11`, based on `main` at `56e0ee6`. This work is separate from technical audit PR #1 and does not deploy the site.

## Design and implementation

- Added one small motion layer (`src/MotionSystem.tsx` and `.css`) using CSS animations, transitions and Intersection Observer. No animation package was added.
- All five main routes receive the same restrained hero entrance, photo drift, section heading reveal and staggered card reveal. Larger photos use a shallow bottom-edge mask on selected sections.
- Hover feedback is limited to clickable cards, photographs, buttons, map pins, links and arrows. Existing navigation, map selection, gallery gestures and lightbox behavior remain in place.
- Reveal effects play once and are applied only to elements below the initial viewport. The stylesheet hides content only after the observer attaches the `motion-ready` class. Unsupported Intersection Observer and `prefers-reduced-motion: reduce` leave content visible without animation.
- The desktop immersion hero uses at most 18 px of scroll-driven parallax via a passive listener and animation frame. Mobile and reduced-motion settings disable it.

## Performance comparison

Lighthouse 12.8.2, Edge, local production build, mobile simulation. Before values come from the untouched `main` worktree; after values are from the final motion branch. Each value is one lab sample, so small score and LCP changes should not be treated as a stable performance trend.

| Route | Score before → after | LCP before → after | CLS before → after | Transfer before → after |
|---|---:|---:|---:|---:|
| Home | 72 → 70 | 9.2s → 9.2s | 0.027 → 0.025 | 20.59 → 21.05 MB* |
| School Immersion | 73 → 74 | 7.0s → 6.8s | 0.034 → 0.031 | 1.83 → 1.84 MB |
| Travel to China | 70 → 74 | 39.9s → 39.9s | 0.096 → 0.030 | 9.47 → 9.47 MB |
| Chinese Language | 74 → 74 | 6.8s → 6.8s | 0.016 → 0.015 | 34.94 → 34.94 MB |
| Accommodation | 73 → 73 | 7.6s → 7.6s | 0.025 → 0.023 | 1.65 → 1.65 MB |

`*` The extra 0.46 MB in the final home sample came from the existing hero video's sampled media request (62 KB before versus 521 KB after), which varies between Lighthouse runs. The first motion run measured 20.59 MB and score 73. Image requests were unchanged. No improvement claim is made for home score or overall load time.

Raw built JavaScript increased from 278,111 to 280,452 bytes (+2,341 bytes), and CSS from 88,589 to 93,229 bytes (+4,640 bytes). No dependency was added. These figures refer to the standalone motion branch versus `main`; the audit PR's optimized media is intentionally absent.

## Browser review

- Production build and Oxlint passed.
- Five routes were checked at 1440 px desktop and 390 px mobile. On all ten captures the first hidden reveal became visible when scrolled into view; no horizontal overflow, broken images or page errors were observed.
- Reduced-motion emulation disabled the hero animation and did not attach scroll reveals.
- Campus marker selection, lightbox opening and Escape close, and FAQ expansion were checked in the browser.
- Full-page desktop/mobile review captures are stored locally in `outputs/motion-review/` and excluded from the production build.
- Short demo videos are included for review: [home desktop](media/home-desktop-motion.mp4) and [School Immersion mobile](media/immersion-mobile-motion.mp4). These files live in `reports/`, outside `public/`, so they are not published with the website.

## Remaining considerations

- The existing large home, Travel and Language media remain the dominant loading cost on this `main`-based branch. Audit PR #1 addresses those separately.
- After audit PR #1 merges, this motion branch should be rebased and the browser/performance checks repeated before merge. The two PRs intentionally modify some of the same page files.
