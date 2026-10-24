/**
 * Link check across dist/: every internal href/src resolves to a built file,
 * every #anchor exists on its target page. External links are listed (not fetched).
 */
import fs from 'node:fs';
import path from 'node:path';
import { DIST } from './pages.mjs';

const htmlFiles = [];
const walk = (d) => fs.readdirSync(d).forEach((f) => { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && htmlFiles.push(p); });
walk(DIST);

const urlOf = (file) => '/' + path.relative(DIST, file).replace(/index\.html$/, '');
const idsCache = new Map();
const idsOf = (file) => {
  if (!idsCache.has(file)) idsCache.set(file, new Set([...fs.readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return idsCache.get(file);
};
const resolve = (pathname) => {
  const p = decodeURIComponent(pathname);
  const candidates = [path.join(DIST, p), path.join(DIST, p, 'index.html'), path.join(DIST, p + '.html')];
  return candidates.find((c) => fs.existsSync(c) && fs.statSync(c).isFile());
};

const broken = [];
const external = new Map();
let internalCount = 0;
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const from = urlOf(file);
  const refs = [...html.matchAll(/\s(?:href|src|srcset)="([^"]+)"/g)].flatMap((m) => m[0].includes('srcset') ? m[1].split(',').map((s) => s.trim().split(/\s+/)[0]) : [m[1]]);
  for (const raw of refs) {
    const ref = raw.replace(/&amp;/g, '&');
    if (/^(mailto:|tel:|data:|javascript:)/.test(ref)) continue;
    if (/^https?:\/\//.test(ref) && !ref.startsWith('http://localhost:4321')) {
      const list = external.get(ref) ?? new Set();
      list.add(from); external.set(ref, list);
      continue;
    }
    internalCount++;
    const url = new URL(ref, 'http://localhost:4321' + from);
    const target = resolve(url.pathname);
    if (!target) { broken.push(`${from} -> ${ref} (no such file)`); continue; }
    if (url.hash && target.endsWith('.html')) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (!idsOf(target).has(id)) broken.push(`${from} -> ${ref} (missing #${id})`);
    }
  }
}
console.log(`Checked ${internalCount} internal links/assets across ${htmlFiles.length} pages.`);
console.log(`\nExternal links (${external.size}, listed, not fetched):`);
for (const [u, from] of [...external].sort()) console.log(`  ${u}   [${from.size} page${from.size > 1 ? 's' : ''}]`);
if (broken.length) { console.log(`\nBROKEN (${broken.length}):\n  ` + broken.join('\n  ')); process.exit(1); }
console.log('\nNo broken internal links or anchors.');
