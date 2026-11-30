const fs = require('node:fs')
const path = require('node:path')

const distDir = path.resolve(__dirname, '..', 'dist')
const indexPath = path.join(distDir, 'index.html')
const fallbackPath = path.join(distDir, '404.html')
const siteUrl = 'https://www.mapleleafedutravel.com'
const socialImage = `${siteUrl}/figma-assets/hero-exact.jpg`

const pages = [
  {
    path: '/',
    title: 'Maple Leaf Edu-Travel | Educational Travel in China',
    description:
      'School immersion, Chinese language and cultural travel programs in China, supported by Maple Leaf Educational Systems’ 30+ years of K–12 experience.',
    image: '/figma-assets/hero-exact.jpg',
  },
  {
    path: '/programs/school-immersion/',
    title: 'School Immersion Programs in China | Maple Leaf Edu-Travel',
    description:
      'Give students an authentic experience of school life in China through classes, campus activities and cultural discovery at Maple Leaf schools.',
    image: '/figma-assets/program-school-exact.png',
  },
  {
    path: '/programs/travel-to-china/',
    title: 'Educational Travel to China for Schools | Maple Leaf Edu-Travel',
    description:
      'Plan an educational journey through China for your school group, with cultural experiences, student-ready logistics and local program support.',
    image: '/images/travel-to-china/BJ2A0683.webp',
    imageSrcSet:
      '/images/travel-to-china/BJ2A0683-960.webp 960w, /images/travel-to-china/BJ2A0683.webp 2880w',
    imageSizes: '100vw',
  },
  {
    path: '/programs/chinese-language/',
    title: 'Chinese Language Programs for Students | Maple Leaf Edu-Travel',
    description:
      'Build practical Mandarin skills through group classes, cultural activities and guided experiences in China.',
    image: '/figma-assets/program-language-exact.jpg',
  },
  {
    path: '/services/accommodation/',
    title: 'Student Accommodation & Campus Facilities in China | Maple Leaf Edu-Travel',
    description:
      'Explore student accommodation, campus surroundings and everyday facilities at Maple Leaf schools in China.',
    image: '/images/accommodation/shanghai-1.webp',
  },
]

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
}

function setMeta(html, selector, replacement) {
  if (!selector.test(html)) throw new Error(`Could not update HTML metadata: ${selector}`)
  return html.replace(selector, replacement)
}

function pageHtml(template, page) {
  const canonical = `${siteUrl}${page.path}`
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  const imagePreload = page.imageSrcSet
    ? `<link rel="preload" as="image" href="${page.image}" imagesrcset="${page.imageSrcSet}" imagesizes="${page.imageSizes}" fetchpriority="high" />`
    : `<link rel="preload" as="image" href="${page.image}" fetchpriority="high" />`
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)
  html = setMeta(html, /<meta\s+name="description"[^>]*\/?\s*>/i, `<meta name="description" content="${description}" />`)
  html = setMeta(html, /<link\s+rel="canonical"[^>]*\/?\s*>/i, `<link rel="canonical" href="${canonical}" />`)
  html = setMeta(html, /<meta\s+property="og:url"[^>]*\/?\s*>/i, `<meta property="og:url" content="${canonical}" />`)
  html = setMeta(html, /<meta\s+property="og:title"[^>]*\/?\s*>/i, `<meta property="og:title" content="${title}" />`)
  html = setMeta(html, /<meta\s+property="og:description"[^>]*\/?\s*>/i, `<meta property="og:description" content="${description}" />`)
  html = setMeta(html, /<meta\s+property="og:image"[^>]*\/?\s*>/i, `<meta property="og:image" content="${socialImage}" />`)
  html = html.replace(
    /<\/head>/i,
    [
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${title}" />`,
      `<meta name="twitter:description" content="${description}" />`,
      `<meta name="twitter:image" content="${socialImage}" />`,
      imagePreload,
      `<script type="application/ld+json">\n${JSON.stringify(
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: page.title,
          description: page.description,
          url: canonical,
          isPartOf: { '@type': 'WebSite', name: 'Maple Leaf Edu-Travel', url: `${siteUrl}/` },
        },
        null,
        2,
      ).replaceAll('<', '\\u003c')}\n</script>`,
      '</head>',
    ].join('\n    '),
  )
  return html
}

if (!fs.existsSync(indexPath)) {
  throw new Error('dist/index.html was not found. Run this after the Vite build finishes.')
}

const template = fs.readFileSync(indexPath, 'utf8')
for (const page of pages) {
  const pageDir = path.join(distDir, page.path.replace(/^\/+|\/+$/g, ''))
  fs.mkdirSync(pageDir, { recursive: true })
  fs.writeFileSync(path.join(pageDir, 'index.html'), pageHtml(template, page))
}

const legacyAlias = {
  ...pages.find((page) => page.path === '/programs/travel-to-china/'),
  path: '/programs/chinese-cultural-discovery/',
}
const aliasDir = path.join(distDir, legacyAlias.path.replace(/^\/+|\/+$/g, ''))
fs.mkdirSync(aliasDir, { recursive: true })
fs.writeFileSync(path.join(aliasDir, 'index.html'), pageHtml(template, { ...legacyAlias, path: '/programs/travel-to-china/' }))

fs.writeFileSync(fallbackPath, pageHtml(template, pages[0]))

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map((page) => `  <url><loc>${siteUrl}${page.path}</loc></url>`),
  '</urlset>',
  '',
].join('\n')
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap)
fs.writeFileSync(
  path.join(distDir, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
)
