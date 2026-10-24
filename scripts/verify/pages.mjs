/** Every page in dist/, as URL paths. Shared by the verification scripts. */
import fs from 'node:fs';
import path from 'node:path';

export const BASE = process.env.VERIFY_BASE || 'http://localhost:4321';
export const DIST = path.resolve(import.meta.dirname, '../../dist');

export function pages() {
  const out = [];
  const walk = (dir) => {
    for (const f of fs.readdirSync(dir)) {
      const p = path.join(dir, f);
      if (fs.statSync(p).isDirectory()) walk(p);
      else if (f.endsWith('.html')) {
        const rel = '/' + path.relative(DIST, p).replace(/\\/g, '/');
        out.push(rel === '/404.html' ? '/404.html' : rel.replace(/index\.html$/, ''));
      }
    }
  };
  walk(DIST);
  return out.sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));
}

export const slugOf = (p) => (p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\.html$/, '').replace(/\//g, '__'));
