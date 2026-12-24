const fs = require('node:fs');
const path = require('node:path');

// GitHub Pages serves static files, so every route gets its own copy of the
// app shell with that page's title, description and canonical address.
const distDir = path.resolve(__dirname, '..', 'dist');
const indexPath = path.join(distDir, 'index.html');
const fallbackPath = path.join(distDir, '404.html');
const site = 'https://www.mapleleafedutravel.com';
const brand = 'Maple Leaf Edu-Travel';

const programPages = [
  {
    route: 'past-programs',
    preload: [{ href: '/photos/7-small.webp', srcset: '/photos/7-mini.webp 560w, /photos/7-small.webp 1080w, /photos/7-large.webp 1920w', sizes: '(max-width: 820px) 100vw, 56vw' }],
    title: 'Past Student Trips to China: Videos and Photos',
    description: 'Videos and photos from real Maple Leaf Edu-Travel student trips to China: school immersion, cultural travel and Chinese language programs.',
  },
  {
    route: 'services/accommodation',
    preload: [
      { href: '/images/accommodation/shanghai-1-portrait.webp', media: '(max-width: 480px)' },
      { href: '/images/accommodation/shanghai-1.webp', media: '(min-width: 481px)' },
    ],
    title: 'Student Accommodation in China',
    description: 'Student accommodation for school groups at Maple Leaf campuses in China: boarding rooms, dining and everyday facilities, with campus photos.',
  },
  {
    route: 'programs/school-immersion',
    preload: [
      { href: '/figma-assets/program-school-portrait.webp', media: '(max-width: 480px)' },
      { href: '/figma-assets/program-school-exact.webp', media: '(min-width: 481px)' },
    ],
    title: 'School Immersion in China for K–12 Groups',
    description: 'School immersion in China for K–12 groups: students join real classes, daily Chinese lessons and campus life at Maple Leaf schools, from September to June.',
  },
  {
    route: 'programs/travel-to-china',
    preload: [
      { href: '/images/travel-to-china/BJ2A0683-portrait.webp', media: '(max-width: 720px)' },
      { href: '/images/travel-to-china/BJ2A0683.webp', media: '(min-width: 721px)' },
    ],
    title: 'China School Trips for International Schools',
    description: 'China school trips for international schools, Grades 3–12: 5–10 day educational tours with history, heritage, food, arts and hands-on culture, fully supervised.',
  },
  {
    route: 'programs/chinese-language',
    preload: [
      { href: '/figma-assets/program-language-portrait.webp', media: '(max-width: 480px)' },
      { href: '/figma-assets/program-language-exact.webp', media: '(min-width: 481px)' },
    ],
    title: 'Learn Chinese in China: Student Programs',
    description: 'Chinese language programs in China for students in Grades 3–12: Mandarin classes, cultural activities and guided trips at Maple Leaf campuses, all levels.',
  },
];

if (!fs.existsSync(indexPath)) {
  throw new Error('dist/index.html was not found. Run this after the Vite build finishes.');
}

const shell = fs.readFileSync(indexPath, 'utf8');

function replaceOnce(html, pattern, value, label) {
  if (!pattern.test(html)) throw new Error(`index.html is missing ${label}`);
  return html.replace(pattern, value);
}

// Each page preloads its own hero image so the browser fetches it before
// the app script runs.
const preloadBlock = /<!-- hero-preload -->[\s\S]*?<!-- \/hero-preload -->/;

function preloadLinks(preload = []) {
  return preload
    .map(({ href, media, srcset, sizes }) => {
      const attrs = [`rel="preload"`, `as="image"`, `href="${href}"`];
      if (srcset) attrs.push(`imagesrcset="${srcset}"`, `imagesizes="${sizes}"`);
      if (media) attrs.push(`media="${media}"`);
      attrs.push(`fetchpriority="high"`);
      return `<link ${attrs.join(' ')} />`;
    })
    .join('\n    ');
}

function pageHtml({ route, title, description, preload }) {
  const url = `${site}/${route}/`;
  const fullTitle = `${title} | ${brand}`;
  let html = shell;
  html = replaceOnce(html, preloadBlock, preloadLinks(preload), 'the hero preload block');
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${fullTitle}</title>`, 'a <title>');
  html = replaceOnce(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${description}$2`, 'a meta description');
  html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`, 'a canonical link');
  html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`, 'og:url');
  html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${fullTitle}$2`, 'og:title');
  html = replaceOnce(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${description}$2`, 'og:description');
  return html;
}

// Unknown addresses: keep the app shell but ask search engines not to index it.
fs.writeFileSync(
  fallbackPath,
  shell.replace(preloadBlock, '').replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>'),
);

for (const page of programPages) {
  const pageDir = path.join(distDir, page.route);
  fs.mkdirSync(pageDir, { recursive: true });
  fs.writeFileSync(path.join(pageDir, 'index.html'), pageHtml(page));
}

// Sitemap of the indexable pages. summer-school/ is a static page in public/.
const today = new Date().toISOString().slice(0, 10);
const urls = ['', ...programPages.map((page) => `${page.route}/`), 'summer-school/']
  .map((route) => `  <url><loc>${site}/${route}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n');
fs.writeFileSync(
  path.join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
