/**
 * For Apache hosting (Infomaniak): turn each prerendered page folder into a file,
 * e.g. contact/index.html → contact.html, so /contact is a file and the server never
 * redirects it to /contact/. A folder is removed only once it is empty; a folder that
 * still holds other pages (en/) stays, and en/index.html is kept next to en.html.
 *
 * Usage: node scripts/flatten-for-apache.mjs [dir]   (default: dist/rsdetailing/browser)
 */
import { existsSync, readdirSync, renameSync, copyFileSync, rmdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.argv[2] ?? 'dist/rsdetailing/browser';

/** Folders holding an index.html, deepest first, so en/polishing goes before en. */
function pageFolders(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) pageFolders(p, out);
  }
  if (dir !== root && existsSync(join(dir, 'index.html'))) out.push(dir);
  return out;
}

let moved = 0;
for (const dir of pageFolders(root)) {
  const page = join(dir, 'index.html');
  const others = readdirSync(dir).filter((n) => n !== 'index.html');
  if (others.length === 0) {
    renameSync(page, `${dir}.html`);
    rmdirSync(dir); // only ever an empty folder
  } else {
    copyFileSync(page, `${dir}.html`);
  }
  moved++;
  console.log(`  ${relative(root, page)} → ${relative(root, dir)}.html`);
}
console.log(`flatten-for-apache: ${moved} pages`);
