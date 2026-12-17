const fs = require('node:fs');
const path = require('node:path');

const distDir = path.resolve(__dirname, '..', 'dist');
const indexPath = path.join(distDir, 'index.html');
const fallbackPath = path.join(distDir, '404.html');
const programPages = [
  'past-programs',
  'services/accommodation',
  'programs/school-immersion',
  'programs/travel-to-china',
  'programs/chinese-language',
];

if (!fs.existsSync(indexPath)) {
  throw new Error('dist/index.html was not found. Run this after the Vite build finishes.');
}

fs.copyFileSync(indexPath, fallbackPath);

for (const page of programPages) {
  const pageDir = path.join(distDir, page);
  fs.mkdirSync(pageDir, { recursive: true });
  const target = path.join(pageDir, 'index.html');
  if (page === 'past-programs') {
    const html = fs.readFileSync(indexPath, 'utf8')
      .replace('href="https://www.mapleleafedutravel.com/"', 'href="https://www.mapleleafedutravel.com/past-programs"')
      .replace('<title>Maple Leaf Edu-Travel</title>', '<title>Past Programs | Maple Leaf Edu-Travel</title>');
    fs.writeFileSync(target, html);
  } else {
    fs.copyFileSync(indexPath, target);
  }
}
