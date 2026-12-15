// Writes sitemap.xml into the build output, listing every prerendered page.
// Runs automatically after `npm run build` (the "postbuild" script).
import { readdirSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const SITE_URL = 'https://rsdetailing.ch';
const OUT = 'dist/rsdetailing/browser';
const SKIP = new Set(['404']);

if (!existsSync(join(OUT, 'index.html'))) {
  console.error(`generate-sitemap: no build found in ${OUT}`);
  process.exit(1);
}

/** Every folder holding a prerendered index.html is a page. */
function pages(dir) {
  const found = existsSync(join(dir, 'index.html')) ? [dir] : [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory() && !SKIP.has(name)) found.push(...pages(full));
  }
  return found;
}

const today = new Date().toISOString().slice(0, 10);
const urls = pages(OUT)
  .map((dir) => '/' + relative(OUT, dir).split(sep).filter(Boolean).join('/'))
  .sort((a, b) => a.length - b.length || a.localeCompare(b))
  .map((path) => {
    const priority = path === '/' ? '1.0' : path === '/contact' ? '0.8' : '0.9';
    return `  <url>\n    <loc>${SITE_URL}${path === '/' ? '/' : path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
  });

writeFileSync(
  join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
console.log(`generate-sitemap: ${urls.length} pages → ${OUT}/sitemap.xml`);
