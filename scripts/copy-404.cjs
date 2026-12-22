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
    title: 'Past Programs',
    description: 'Explore real moments from Maple Leaf Edu-Travel study programs across China: school immersion, cultural travel and Chinese language trips.',
  },
  {
    route: 'services/accommodation',
    title: 'Student Accommodation',
    description: 'Explore student accommodation, campus surroundings and everyday facilities at Maple Leaf schools in China.',
  },
  {
    route: 'programs/school-immersion',
    title: 'School Immersion Programs in China',
    description: 'Join classes, connect with local students and discover China through an authentic K–12 campus experience at selected Maple Leaf schools.',
  },
  {
    route: 'programs/travel-to-china',
    title: 'Travel to China Program',
    description: 'Discover China through history, heritage, food, arts, traditions and hands-on cultural experiences on a guided student trip.',
  },
  {
    route: 'programs/chinese-language',
    title: 'Chinese Language Programs in China',
    description: 'Learn Chinese in China with a professional teaching team, structured lessons and real-life cultural immersion.',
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

function pageHtml({ route, title, description }) {
  const url = `${site}/${route}/`;
  const fullTitle = `${title} | ${brand}`;
  let html = shell;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${fullTitle}</title>`, 'a <title>');
  html = replaceOnce(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${description}$2`, 'a meta description');
  html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`, 'a canonical link');
  html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`, 'og:url');
  html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${fullTitle}$2`, 'og:title');
  html = replaceOnce(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${description}$2`, 'og:description');
  return html;
}

// Unknown addresses: keep the app shell but ask search engines not to index it.
fs.writeFileSync(fallbackPath, shell.replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>'));

for (const page of programPages) {
  const pageDir = path.join(distDir, page.route);
  fs.mkdirSync(pageDir, { recursive: true });
  fs.writeFileSync(path.join(pageDir, 'index.html'), pageHtml(page));
}

// Sitemap of the indexable pages.
const today = new Date().toISOString().slice(0, 10);
const urls = ['', ...programPages.map((page) => `${page.route}/`)]
  .map((route) => `  <url><loc>${site}/${route}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n');
fs.writeFileSync(
  path.join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
