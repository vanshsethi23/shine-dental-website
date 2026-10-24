/**
 * Generates the favicon set and the 1200x630 Open Graph image from the badge.
 * Run once (or after the logo changes): node scripts/make-brand-assets.mjs
 * Outputs go to public/ and are committed.
 *
 * The OG image is rendered by headless Chromium so it uses the real Poppins
 * webfont; clinic name and tagline are read from src/data/clinic.ts.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { chromium } from 'playwright';
import { clinic } from '../src/data/clinic.ts';

const root = path.resolve(import.meta.dirname, '..');
const badge = path.join(root, 'src/assets/logo-badge.png');
const out = (f) => path.join(root, 'public', f);

// Square PNGs on white (the badge is never cropped; white is an allowed ground).
async function square(size, file, pad = 0) {
  const inner = size - pad * 2;
  const img = await sharp(badge).resize(inner, inner, { fit: 'contain', background: '#FFFFFF00' }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: '#FFFFFF' } })
    .composite([{ input: img, left: pad, top: pad }])
    .png({ compressionLevel: 9, palette: true, quality: 95, dither: 0.5 })
    .toFile(out(file));
}
await square(180, 'apple-touch-icon.png', 10);
await square(192, 'icon-192.png', 8);
await square(512, 'icon-512.png', 20);
await square(32, 'favicon-32.png');
await square(16, 'favicon-16.png');

// favicon.ico containing 16 and 32 px PNG frames.
const frames = [fs.readFileSync(out('favicon-16.png')), fs.readFileSync(out('favicon-32.png'))];
const header = Buffer.alloc(6 + 16 * frames.length);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(frames.length, 4);
let offset = header.length;
frames.forEach((buf, i) => {
  const size = i === 0 ? 16 : 32;
  const o = 6 + i * 16;
  header.writeUInt8(size, o); header.writeUInt8(size, o + 1); header.writeUInt8(0, o + 2); header.writeUInt8(0, o + 3);
  header.writeUInt16LE(1, o + 4); header.writeUInt16LE(32, o + 6);
  header.writeUInt32LE(buf.length, o + 8); header.writeUInt32LE(offset, o + 12);
  offset += buf.length;
});
fs.writeFileSync(out('favicon.ico'), Buffer.concat([header, ...frames]));
fs.rmSync(out('favicon-16.png'));

// favicon.svg: the badge PNG embedded in an SVG wrapper (no vector logo exists).
const b64 = (await sharp(badge).resize(64, 64).png({ palette: true }).toBuffer()).toString('base64');
fs.writeFileSync(out('favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#fff"/><image width="64" height="64" xlink:href="data:image/png;base64,${b64}"/></svg>`);

// Open Graph image, 1200x630: badge on white with the clinic name.
const font = (f) => 'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'node_modules/@fontsource', f)).toString('base64');
const badgeB64 = fs.readFileSync(badge).toString('base64');
const html = `<!doctype html><html><head><style>
@font-face{font-family:P;font-weight:600;src:url(${font('poppins/files/poppins-latin-600-normal.woff2')})}
@font-face{font-family:P;font-weight:500;src:url(${font('poppins/files/poppins-latin-500-normal.woff2')})}
html,body{margin:0;width:1200px;height:630px;background:#fff;font-family:P,sans-serif;color:#07306E}
.w{display:flex;align-items:center;gap:64px;height:100%;padding:0 88px;box-sizing:border-box}
img{width:380px;height:380px;flex:none}
.e{font-weight:600;font-size:22px;letter-spacing:.08em;text-transform:uppercase;color:#004AAD}
h1{font-weight:600;font-size:60px;line-height:1.1;letter-spacing:-.015em;margin:16px 0 0}
.r{width:64px;height:6px;border-radius:3px;background:#FFF200;margin:28px 0}
p{font-weight:500;font-size:30px;margin:0;color:#07306E}
.b{position:absolute;left:0;right:0;bottom:0;height:16px;background:#004AAD}
</style></head><body><div class="w"><img src="data:image/png;base64,${badgeB64}"><div>
<div class="e">${clinic.address.locality}, ${clinic.address.city}</div>
<h1>${clinic.name.replace('&', '&amp;')}</h1><div class="r"></div><p>${clinic.tagline}</p></div></div><div class="b"></div></body></html>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const png = await page.screenshot({ type: 'png' });
await browser.close();
await sharp(png).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(out('og-image.png'));
console.log('Brand assets written to public/');
