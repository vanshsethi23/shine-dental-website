/**
 * Full-page screenshots of every page at 375, 768 and 1440 px, plus the
 * first-viewport 375 px home shot used for the independent five-second review.
 * Also reports horizontal overflow and whether the mobile action bar overlaps
 * the form submit button. Output: verification/screenshots/
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { BASE, pages, slugOf } from './pages.mjs';

const outDir = path.resolve(import.meta.dirname, '../../verification/screenshots');
fs.mkdirSync(outDir, { recursive: true });
const widths = [375, 768, 1440];
const browser = await chromium.launch();
const issues = [];

for (const width of widths) {
  const ctx = await browser.newContext({ viewport: { width, height: width === 375 ? 667 : width === 768 ? 1024 : 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  for (const p of pages()) {
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) issues.push(`${p} @${width}: horizontal overflow ${overflow}px`);
    if (width === 375 && p === '/') {
      await page.screenshot({ path: path.join(outDir, `home-375-first-viewport.png`) });
    }
    await page.screenshot({ path: path.join(outDir, `${slugOf(p)}-${width}.png`), fullPage: true });
  }
  // Sticky bar vs. submit button on the contact page.
  if (width === 375) {
    await page.goto(BASE + '/contact/', { waitUntil: 'networkidle' });
    const btn = page.locator('#booking-form button[type=submit]:visible').first();
    await btn.scrollIntoViewIfNeeded();
    const r = await page.evaluate(() => {
      const b = [...document.querySelectorAll('#booking-form button[type=submit]')].find((x) => x.offsetParent)?.getBoundingClientRect();
      const bar = document.querySelector('[data-action-bar]')?.getBoundingClientRect();
      return { btnBottom: b?.bottom, barTop: bar?.top };
    });
    if (r.btnBottom > r.barTop) issues.push(`/contact/ @375: submit button (bottom ${r.btnBottom}) is under the action bar (top ${r.barTop})`);
    else console.log(`Submit button clear of action bar: button bottom ${Math.round(r.btnBottom)}px, bar top ${Math.round(r.barTop)}px`);
  }
  await ctx.close();
}
await browser.close();
console.log(`Screenshots: ${pages().length} pages x ${widths.length} widths -> verification/screenshots/`);
if (issues.length) { console.log('ISSUES:\n' + issues.join('\n')); process.exitCode = 1; } else console.log('No overflow or overlap issues found.');
