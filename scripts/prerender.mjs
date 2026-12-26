// Writes each page's rendered content into its HTML file in dist/, so search
// engines and AI tools can read the text without running JavaScript. The
// browser then picks the page up as it is (src/main.tsx). Runs after
// copy-404.cjs, which makes the per-page HTML files from the empty app shell.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseHTML } from 'linkedom'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')
const { render, faqPageData } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

const pages = [
  { route: '' },
  { route: 'past-programs' },
  { route: 'services/accommodation' },
  { route: 'programs/school-immersion', faq: '.immersion-faq-list' },
  { route: 'programs/travel-to-china', faq: '.immersion-faq-list' },
  { route: 'programs/chinese-language', faq: '.language-faq-list' },
  { route: 'guides/plan-a-china-school-trip', faq: '.immersion-faq-list' },
]

const emptyRoot = '<div id="root"></div>'
const jsonForScript = (data) => JSON.stringify(data).replace(/</g, '\\u003c')

for (const { route, faq } of pages) {
  const file = path.join(distDir, route, 'index.html')
  let html = fs.readFileSync(file, 'utf8')
  if (!html.includes(emptyRoot)) throw new Error(`${file} has no empty #root to fill`)

  const body = render(`/${route}`)
  const { document } = parseHTML(`<!doctype html><html><body>${body}</body></html>`)
  const words = document.body.textContent.trim().split(/\s+/).length
  if (words < 150) throw new Error(`/${route} rendered only ${words} words`)
  html = html.replace(emptyRoot, `<div id="root" data-route="/${route}">${body}</div>`)

  // Fetch the opening globe together with the app instead of after it
  if (route === '') {
    const scene = fs.readdirSync(path.join(distDir, 'assets')).filter((name) => /^globeScene-.*\.js$/.test(name))
    if (scene.length !== 1 || !html.includes('/* globe-preload */')) throw new Error('cannot preload the globe scene')
    html = html.replace('/* globe-preload */', `if (!(navigator.connection || {}).saveData) document.head.append(Object.assign(document.createElement('link'), { rel: 'modulepreload', href: '/assets/${scene[0]}' }))`)
  }

  if (faq) {
    const data = faqPageData(document, faq)
    if (!data) throw new Error(`/${route} has no FAQ in ${faq}`)
    html = html.replace('</head>', `  <script type="application/ld+json" data-faq-schema>${jsonForScript(data)}</script>\n  </head>`)
  }

  fs.writeFileSync(file, html)
  console.log(`prerendered /${route}: ${words} words${faq ? ', FAQ data' : ''}`)
}

fs.rmSync(ssrDir, { recursive: true, force: true })
