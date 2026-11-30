# Maple Leaf Edu-Travel

React 18, TypeScript and Vite site for [mapleleafedutravel.com](https://www.mapleleafedutravel.com/).

## Requirements

- Node.js 22.12+ (Node 24 also works)
- npm

## Local development

```sh
npm ci
npm run dev
```

Vite serves the site at <http://localhost:5173>. Independent program and accommodation routes are available under `/programs/` and `/services/accommodation/`.

## Quality checks

```sh
npm run lint
npm run build
npm run check:budget
npx playwright install chromium
npm run test:e2e
```

The production build writes route-specific title, description, canonical, Open Graph, Twitter and WebPage metadata, along with `sitemap.xml`, `robots.txt`, and GitHub Pages route entry files. The Playwright suite checks direct route delivery, page metadata, the campus map, the Campus Life lightbox and horizontal overflow at mobile, tablet and desktop widths.

The GitHub Actions quality workflow runs lint, TypeScript/build checks, the asset budget and Playwright tests. It does not publish or deploy the site.

## Structure

- `src/App.tsx`: shared navigation and page content
- `src/App.css`: shared and legacy page styles
- `src/CampusNetwork.tsx`, `src/campusNetworkData.ts`: interactive campus network and data
- `src/CampusLifeGallery.tsx`, `src/CampusPhotoGallery.tsx`: photo galleries
- `src/AccommodationPage.tsx`, `src/accommodationData.ts`: accommodation page and content
- `public/`: assets served by the website
- `media-source/originals/`: retained high-resolution source media; only optimized derivatives are served
- `scripts/generate-static-pages.cjs`: static metadata, sitemap, robots and route files
- `tests/e2e/`: Playwright regression tests

For GitHub Pages, review and merge the quality-checked development PR first. Build with `npm run build`, then publish the contents of `dist/` to the existing Pages publishing branch (`gh-pages`). The CI workflow intentionally has no deployment step.

## Media maintenance

`media-source/README.md` records source-to-derivative mappings and encoding settings for optimized photos and video. Keep source originals in that directory and point the site to optimized files under `public/`.
