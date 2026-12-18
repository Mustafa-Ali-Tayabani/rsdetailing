// Writes sitemap.xml into the build output, listing every prerendered page with
// links to its other-language version (read from the page's hreflang tags).
// Runs automatically after `npm run build` (the "postbuild" script).
import { readFileSync, readdirSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const SITE_URL = 'https://rsdetailing.ch';
const OUT = 'dist/rsdetailing/browser';

if (!existsSync(join(OUT, 'index.html'))) {
  console.error(`generate-sitemap: no build found in ${OUT}`);
  process.exit(1);
}

/** Every prerendered index.html under the output folder. */
function pageFiles(dir) {
  const found = existsSync(join(dir, 'index.html')) ? [join(dir, 'index.html')] : [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) found.push(...pageFiles(full));
  }
  return found;
}

const escape = (s) => s.replace(/&/g, '&amp;');
const today = new Date().toISOString().slice(0, 10);

const entries = pageFiles(OUT)
  .map((file) => {
    const html = readFileSync(file, 'utf8');
    if (/<meta name="robots" content="noindex/.test(html)) return null;
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (!canonical) return null;
    const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(
      ([, lang, href]) => ({ lang, href }),
    );
    return { url: canonical, alternates };
  })
  .filter(Boolean)
  .sort((a, b) => a.url.length - b.url.length || a.url.localeCompare(b.url));

const priority = (url) => {
  const path = url.slice(SITE_URL.length) || '/';
  if (path === '/' || path === '/en') return '1.0';
  if (/\/contact$/.test(path)) return '0.8';
  return '0.9';
};

const urls = entries.map(({ url, alternates }) =>
  [
    '  <url>',
    `    <loc>${escape(url)}</loc>`,
    ...alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${escape(a.href)}"/>`),
    `    <lastmod>${today}</lastmod>`,
    `    <priority>${priority(url)}</priority>`,
    '  </url>',
  ].join('\n'),
);

writeFileSync(
  join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
);
console.log(`generate-sitemap: ${urls.length} pages → ${OUT}/sitemap.xml`);
