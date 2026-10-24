/** axe-core (WCAG 2.0/2.1/2.2 A + AA rules) on every page at 375 and 1440 px. Fails on serious/critical. */
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { BASE, pages } from './pages.mjs';

const browser = await chromium.launch();
let bad = 0;
const rows = [];
for (const width of [375, 1440]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await ctx.newPage();
  for (const p of pages()) {
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    const serious = res.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    const other = res.violations.filter((v) => !(v.impact === 'serious' || v.impact === 'critical'));
    bad += serious.length;
    rows.push(`${String(width).padEnd(5)} ${p.padEnd(42)} serious/critical: ${serious.length}  minor/moderate: ${other.length}${other.length ? ' (' + other.map((v) => v.id).join(', ') + ')' : ''}`);
    for (const v of serious) rows.push(`      ! ${v.impact} ${v.id}: ${v.help} -> ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
  }
  await ctx.close();
}
await browser.close();
console.log(rows.join('\n'));
if (bad) { console.log(`\nFAILED: ${bad} serious/critical violations.`); process.exit(1); }
console.log(`\naxe: zero serious or critical violations on ${pages().length} pages at 375 and 1440 px.`);
