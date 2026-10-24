/**
 * Lighthouse (mobile, default simulated throttling) on every page of dist/
 * served locally (run `npm run preview` first). Records the four category
 * scores and LCP / CLS / TBT, the LCP element, and the home page transfer size.
 * Each page is run 3 times and the median-performance run is reported.
 * Output: verification/lighthouse/summary.json and summary.md
 */
import fs from 'node:fs';
import path from 'node:path';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { chromium } from 'playwright';
import { BASE, pages, slugOf } from './pages.mjs';

const RUNS = Number(process.env.LH_RUNS || 3);
const outDir = path.resolve(import.meta.dirname, '../../verification/lighthouse');
fs.mkdirSync(outDir, { recursive: true });
// Lighthouse 13 moved the LCP element into the lcp-breakdown insight; search for the node snippet.
const findSnippet = (o) => {
  if (!o || typeof o !== 'object') return undefined;
  if (typeof o.snippet === 'string') return o.snippet;
  for (const v of Object.values(o)) { const r = findSnippet(v); if (r) return r; }
  return undefined;
};
const TH = { performance: 95, accessibility: 100, 'best-practices': 95, seo: 100, lcp: 2500, cls: 0.05, tbt: 150 };

const chrome = await chromeLauncher.launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless=new', '--no-sandbox'] });
const rows = [];
let failed = 0;
for (const p of pages()) {
  if (p === '/404.html') continue; // 404 is served with status 404; Lighthouse refuses non-2xx pages.
  const runs = [];
  for (let i = 0; i < RUNS; i++) {
    const r = await lighthouse(BASE + p, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] });
    runs.push(r.lhr);
  }
  runs.sort((a, b) => a.categories.performance.score - b.categories.performance.score);
  const lhr = runs[Math.floor(runs.length / 2)];
  const a = lhr.audits;
  const row = {
    page: p,
    performance: Math.round(lhr.categories.performance.score * 100),
    accessibility: Math.round(lhr.categories.accessibility.score * 100),
    'best-practices': Math.round(lhr.categories['best-practices'].score * 100),
    seo: Math.round(lhr.categories.seo.score * 100),
    lcp: Math.round(a['largest-contentful-paint'].numericValue),
    cls: Number(a['cumulative-layout-shift'].numericValue.toFixed(3)),
    tbt: Math.round(a['total-blocking-time'].numericValue),
    fcp: Math.round(a['first-contentful-paint'].numericValue),
    transferKB: Math.round(a['total-byte-weight'].numericValue / 1024),
    lcpElement: findSnippet(a['lcp-breakdown-insight']?.details ?? a['largest-contentful-paint-element']?.details) ?? '',
    perfRuns: runs.map((r) => Math.round(r.categories.performance.score * 100)),
    failedAudits: Object.values(a).filter((x) => x.score !== null && x.score < 1 && x.scoreDisplayMode === 'binary').map((x) => x.id),
  };
  if (p === '/') {
    row.transferBreakdown = (a['resource-summary']?.details?.items ?? []).map((i) => ({ type: i.resourceType, requests: i.requestCount, kb: Math.round(i.transferSize / 1024) }));
  }
  const misses = [];
  for (const k of ['performance', 'best-practices']) if (row[k] < TH[k]) misses.push(`${k} ${row[k]} < ${TH[k]}`);
  for (const k of ['accessibility', 'seo']) if (row[k] < TH[k]) misses.push(`${k} ${row[k]} < ${TH[k]}`);
  if (row.lcp >= TH.lcp) misses.push(`LCP ${row.lcp}ms`);
  if (row.cls >= TH.cls) misses.push(`CLS ${row.cls}`);
  if (row.tbt >= TH.tbt) misses.push(`TBT ${row.tbt}ms`);
  row.misses = misses;
  if (misses.length) failed++;
  rows.push(row);
  console.log(`${p.padEnd(42)} P${row.performance} A${row.accessibility} BP${row['best-practices']} SEO${row.seo}  LCP ${row.lcp}ms CLS ${row.cls} TBT ${row.tbt}ms  ${row.transferKB}KB  runs[${row.perfRuns}] ${misses.length ? 'MISS: ' + misses.join(', ') : ''}`);
  fs.writeFileSync(path.join(outDir, `${slugOf(p)}.json`), JSON.stringify(lhr));
}
await chrome.kill();

fs.writeFileSync(path.join(outDir, 'summary.json'), JSON.stringify(rows, null, 2));
const md = ['| Page | Perf | A11y | BP | SEO | LCP | CLS | TBT | Transfer |', '|---|---|---|---|---|---|---|---|---|',
  ...rows.map((r) => `| \`${r.page}\` | ${r.performance} | ${r.accessibility} | ${r['best-practices']} | ${r.seo} | ${(r.lcp / 1000).toFixed(2)} s | ${r.cls} | ${r.tbt} ms | ${r.transferKB} KB |`)].join('\n');
fs.writeFileSync(path.join(outDir, 'summary.md'), md + '\n');
console.log('\n' + md);
if (failed) { console.log(`\n${failed} page(s) missed a threshold.`); process.exitCode = 1; } else console.log('\nEvery page meets every Lighthouse threshold.');
