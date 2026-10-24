/**
 * npm run check:facts  (also runs as part of `npm run build`)
 *
 * Fails (exit 1) when:
 *  1. A clinic phone number, the WhatsApp number, the email address or an
 *     hours string is typed anywhere in src/ outside src/data/.
 *     The forbidden values are read from src/data/clinic.ts, so this check
 *     follows the data when the owner edits it.
 *  2. The wrong tagline "Your Smile is Our Passion" appears in src/ or dist/.
 *  3. A banned word from the Proof list appears in the rendered HTML in dist/
 *     (visible text plus alt, aria-label, title and meta descriptions).
 */
import fs from 'node:fs';
import path from 'node:path';
import { clinic } from '../src/data/clinic.ts';

const root = path.resolve(import.meta.dirname, '..');
const SRC = path.join(root, 'src');
const DATA = path.join(SRC, 'data');
const DIST = path.join(root, 'dist');
const failures = [];

const walk = (dir, filter) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
        const p = path.join(dir, d.name);
        return d.isDirectory() ? walk(p, filter) : filter(p) ? [p] : [];
      })
    : [];
const rel = (p) => path.relative(root, p);
const lineOf = (text, index) => text.slice(0, index).split('\n').length;

// ---------- 1. Hard-coded facts in src/ ----------
const digitsPattern = (digits) => digits.split('').join('[\\s\\-().]*');
const nationalNumber = (e164) => e164.replace(/\D/g, '').slice(-10);

const fmt12 = (hhmm, { pad = true, space = true } = {}) => {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'pm' : 'am';
  const h12 = h % 12 || 12;
  const mins = m === 0 && !pad ? '' : `:${String(m).padStart(2, '0')}`;
  return `${h12}${mins}${space ? ' ' : ''}${suffix}`;
};
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const factRules = [];
for (const p of [...clinic.phones, clinic.whatsapp]) {
  factRules.push({ label: `phone ${p.display}`, re: new RegExp(`(?<!\\d)${digitsPattern(nationalNumber(p.e164))}(?!\\d)`, 'g') });
}
factRules.push({ label: `email ${clinic.email}`, re: new RegExp(escapeRe(clinic.email), 'gi') });
factRules.push({ label: 'email user part', re: new RegExp(escapeRe(clinic.email.split('@')[0]), 'gi') });
const times = new Set();
for (const s of clinic.hours.sessions) {
  for (const t of [s.opens, s.closes]) {
    times.add(t);
    for (const pad of [true, false]) for (const space of [true, false]) times.add(fmt12(t, { pad, space }));
  }
}
for (const t of times) {
  const re = /^\d{1,2}:\d{2}$/.test(t)
    ? new RegExp(`(?<![\\d:.])${escapeRe(t)}(?![\\d:])`, 'g') // 24-hour "16:00"
    : new RegExp(`(?<![\\d:])${escapeRe(t).replace(' ', '\\s*')}\\b`, 'gi'); // "4:00 pm", "4pm"
  factRules.push({ label: `hours string "${t}"`, re });
}

const srcFiles = walk(SRC, (p) => !p.startsWith(DATA + path.sep) && /\.(astro|ts|tsx|js|mjs|css|md|mdx|json|html|svg)$/.test(p));
for (const file of srcFiles) {
  const text = fs.readFileSync(file, 'utf8');
  for (const rule of factRules) {
    for (const m of text.matchAll(rule.re)) {
      failures.push(`${rel(file)}:${lineOf(text, m.index)}  hard-coded ${rule.label} ("${m[0]}"). Render it from src/data/clinic.ts.`);
    }
  }
}

// ---------- 2. Wrong tagline ----------
const wrongTagline = /your\s+smile\s+is\s+our\s+passion/gi;
const tagFiles = [
  ...walk(SRC, (p) => /\.(astro|ts|tsx|js|mjs|css|md|mdx|json|html)$/.test(p)),
  ...walk(DIST, (p) => /\.(html|xml|txt|json|webmanifest|js)$/.test(p)),
];
for (const file of tagFiles) {
  const text = fs.readFileSync(file, 'utf8');
  for (const m of text.matchAll(wrongTagline)) {
    failures.push(`${rel(file)}:${lineOf(text, m.index)}  wrong tagline "${m[0]}". It is "${clinic.tagline}".`);
  }
}

// ---------- 3. Banned words in rendered HTML ----------
const banned = ['best', 'leading', 'No. 1', 'number one', 'painless', 'guaranteed', 'guarantee', 'lifetime', '100%', 'cheapest'];
const bannedRe = new RegExp(
  banned.map((w) => (/^\w/.test(w) ? '\\b' : '') + escapeRe(w).replace(/\\\.\s*/g, '\\.\\s*').replace(/ /g, '\\s+') + (/\w$/.test(w) ? '\\b' : '')).join('|'),
  'gi',
);
const decode = (s) =>
  s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
const htmlFiles = walk(DIST, (p) => p.endsWith('.html'));
if (htmlFiles.length === 0) failures.push('dist/ has no HTML. Run `astro build` first.');
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const attrs = [...html.matchAll(/\s(?:alt|aria-label|title|placeholder|content)="([^"]*)"/g)].map((m) => m[1]);
  const text = html
    // Patient reviews are quoted verbatim and never edited, so they are exempt.
    .replace(/<blockquote[^>]*data-verbatim[^>]*>[\s\S]*?<\/blockquote>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ');
  const visible = decode([text, ...attrs].join(' \n ')).replace(/\s+/g, ' ');
  for (const m of visible.matchAll(bannedRe)) {
    const ctx = visible.slice(Math.max(0, m.index - 40), m.index + m[0].length + 40).trim();
    failures.push(`${rel(file)}  banned word "${m[0]}" in: "...${ctx}..."`);
  }
}

// ---------- Report ----------
const checked = `${srcFiles.length} src files, ${htmlFiles.length} HTML pages, ${factRules.length} fact patterns, ${banned.length} banned words`;
if (failures.length) {
  console.error(`check:facts FAILED (${failures.length} problem${failures.length === 1 ? '' : 's'}; ${checked})\n`);
  console.error(failures.map((f) => '  - ' + f).join('\n'));
  process.exit(1);
}
console.log(`check:facts passed (${checked}).`);
