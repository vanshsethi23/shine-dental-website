/**
 * Booking form tests (Playwright):
 *  1. Empty submit shows required errors, linked with aria-describedby, focus on first error.
 *  2. Mobile validation: rejects bad numbers, accepts with/without +91.
 *  3. A Sunday is rejected with a friendly message; a past date is rejected.
 *  4. "Send on WhatsApp" opens wa.me with the details prefilled and URL encoded.
 *  5. FORM_ENDPOINT path: POST is sent and the confirmation state appears
 *     (endpoint simulated by setting data-endpoint + intercepting the request).
 *  6. No-JS fallback: native validation attributes, mailto action, phone numbers.
 *  7. ?treatment=<slug> preselects the treatment.
 */
import { chromium } from 'playwright';
import { BASE } from './pages.mjs';

const results = [];
const ok = (name, cond, detail = '') => { results.push(`${cond ? 'PASS' : 'FAIL'}  ${name}${detail ? '  (' + detail + ')' : ''}`); if (!cond) process.exitCode = 1; };
const nextSunday = () => { const d = new Date(); d.setUTCDate(d.getUTCDate() + ((7 - d.getUTCDay()) % 7 || 7)); return d.toISOString().slice(0, 10); };
const nextMonday = () => { const d = new Date(nextSunday() + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); };

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 375, height: 800 } });
const page = await ctx.newPage();
const url = BASE + '/contact/';

// 1. Required errors
await page.goto(url, { waitUntil: 'networkidle' });
await page.click('button[value=whatsapp]');
const nameErr = await page.textContent('#f-name-error');
ok('Empty submit: name error shown', !!nameErr && !(await page.isHidden('#f-name-error')), nameErr);
ok('Empty submit: mobile error shown', !(await page.isHidden('#f-mobile-error')), await page.textContent('#f-mobile-error'));
ok('Empty submit: consent error shown', !(await page.isHidden('#f-consent-error')), await page.textContent('#f-consent-error'));
ok('Focus moves to the first error (name)', (await page.evaluate(() => document.activeElement?.id)) === 'f-name');
ok('Name field aria-invalid + aria-describedby -> error', (await page.getAttribute('#f-name', 'aria-invalid')) === 'true' && (await page.getAttribute('#f-name', 'aria-describedby')).includes('f-name-error'));
ok('Error summary lists 3 linked errors', (await page.locator('[data-error-list] a').count()) === 3);

// 2. Mobile validation
for (const [v, good] of [['12345', false], ['5876543210', false], ['98765 43210', true], ['+91 98765 43210', true], ['+919876543210', true], ['09876543210', true]]) {
  await page.fill('#f-mobile', v);
  await page.click('button[value=whatsapp]');
  const shown = !(await page.isHidden('#f-mobile-error'));
  ok(`Mobile "${v}" ${good ? 'accepted' : 'rejected'}`, shown === !good);
}

// 3. Sunday + past date
await page.fill('#f-date', nextSunday());
await page.click('button[value=whatsapp]');
const sun = await page.textContent('#f-date-error');
ok(`Sunday ${nextSunday()} rejected`, !(await page.isHidden('#f-date-error')) && /closed on Sundays/.test(sun), sun);
await page.fill('#f-date', '2020-01-06');
await page.click('button[value=whatsapp]');
ok('Past date rejected', !(await page.isHidden('#f-date-error')), await page.textContent('#f-date-error'));
await page.fill('#f-date', nextMonday());
await page.click('button[value=whatsapp]');
ok(`Monday ${nextMonday()} accepted`, await page.isHidden('#f-date-error'));

// 4. WhatsApp encoding
await page.goto(url, { waitUntil: 'networkidle' });
await page.fill('#f-name', 'Asha Verma & Co');
await page.fill('#f-mobile', '+91 98765 43210');
await page.selectOption('#f-treatment', 'Root Canal Treatment (RCT)');
await page.fill('#f-date', nextMonday());
await page.check('input[name=time][value^=Evening]', { force: true });
await page.check('input[name=visit][value="First visit"]', { force: true });
await page.fill('#f-message', 'Pain on the left side? 50% worse at night #urgent');
await page.check('#f-consent', { force: true });
const [popup] = await Promise.all([ctx.waitForEvent('page'), page.click('button[value=whatsapp]')]);
const waUrl = popup.url();
await popup.close();
ok('WhatsApp opens wa.me/918178729394', waUrl.startsWith('https://wa.me/918178729394?text=') || waUrl.includes('whatsapp.com'), waUrl.slice(0, 60));
const lastUrl = await page.getAttribute('#booking-form', 'data-last-whatsapp-url');
const text = new URL(lastUrl).searchParams.get('text');
ok('WhatsApp text is URL-encoded (no raw &, #, %, newline)', !/[&#\n ]/.test(lastUrl.split('?text=')[1]) && lastUrl.includes('%0A') && lastUrl.includes('%26') && lastUrl.includes('%23') && lastUrl.includes('%25'));
ok('WhatsApp text has every detail', ['Asha Verma & Co', '+91 98765 43210', 'Root Canal Treatment (RCT)', 'Evening', 'First visit', '50% worse at night #urgent'].every((s) => text.includes(s)), text.replace(/\n/g, ' | '));
ok('WhatsApp path shows confirmation state', await page.isVisible('[data-confirm]'), await page.textContent('[data-confirm-title]'));

// 5. Endpoint path (simulated FORM_ENDPOINT)
await page.goto(url, { waitUntil: 'networkidle' });
let posted = null;
await page.route('https://forms.example.test/**', async (route) => { posted = route.request().postData(); await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }); });
await page.evaluate(() => { const f = document.querySelector('#booking-form'); f.dataset.endpoint = 'https://forms.example.test/submit'; const b = f.querySelector('button[value=email]'); b.value = 'endpoint'; });
await page.fill('#f-name', 'Ravi Kumar');
await page.fill('#f-mobile', '9876543210');
await page.check('#f-consent', { force: true });
await page.click('button[value=endpoint]');
await page.waitForSelector('[data-confirm]:not([hidden])');
ok('Endpoint: POST sent with form data', !!posted && posted.includes('Ravi Kumar') && posted.includes('9876543210'));
ok('Endpoint: confirmation state shown and focused', (await page.evaluate(() => document.activeElement?.matches('[data-confirm]'))) && (await page.textContent('[data-confirm-title]')).includes('Thank you'));

// 6. No-JS fallback
const nojs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 375, height: 800 } });
const np = await nojs.newPage();
await np.goto(url);
const action = await np.getAttribute('#booking-form', 'action');
ok('No JS: form action is mailto (FORM_ENDPOINT unset)', action.startsWith('mailto:'), action.split('?')[0]);
ok('No JS: required attributes present for native validation', (await np.locator('#booking-form [required]').count()) === 3);
ok('No JS: WhatsApp button hidden, email submit visible', (await np.isHidden('button[value=whatsapp]')) && (await np.isVisible('button[value=email]')));
const noscriptHtml = await np.evaluate(() => [...document.querySelectorAll('noscript')].map((n) => n.innerHTML).join(' '));
ok('No JS: noscript offers email and both phone numbers', /mailto:/.test(noscriptHtml) && (noscriptHtml.match(/tel:\+91/g) || []).length === 2);
ok('No JS: action bar still offers Call / WhatsApp / Directions', (await np.locator('[data-action-bar] a').count()) === 3);
await nojs.close();

// 7. Prefill
await page.goto(BASE + '/contact/?treatment=dental-implants#book', { waitUntil: 'networkidle' });
ok('?treatment=dental-implants preselects Dental Implants', (await page.inputValue('#f-treatment')) === 'Dental Implants');

await browser.close();
console.log(results.join('\n'));
console.log(process.exitCode ? '\nForm tests FAILED.' : `\nAll ${results.length} form checks passed.`);
