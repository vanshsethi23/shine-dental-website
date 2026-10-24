/** Parse every JSON-LD block in dist/ and assert the required fields. */
import fs from 'node:fs';
import path from 'node:path';
import { DIST, pages } from './pages.mjs';

const errors = [];
const summary = [];
const need = (cond, msg) => { if (!cond) errors.push(msg); };

for (const p of pages()) {
  const file = p === '/404.html' ? path.join(DIST, '404.html') : path.join(DIST, p, 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m, i) => {
    try { return JSON.parse(m[1]); } catch (e) { errors.push(`${p}: block ${i} is not valid JSON (${e.message})`); return null; }
  }).filter(Boolean);
  const types = blocks.map((b) => b['@type']);
  summary.push(`${p.padEnd(42)} ${types.join(', ')}`);

  const d = blocks.find((b) => b['@type'] === 'Dentist');
  need(d, `${p}: no Dentist block`);
  if (d) {
    for (const k of ['name', 'url', 'logo', 'image', 'telephone', 'email', 'address', 'openingHoursSpecification', 'sameAs', 'foundingDate', 'hasMap']) need(d[k] !== undefined && d[k] !== '', `${p}: Dentist.${k} missing`);
    need(Array.isArray(d.telephone) && d.telephone.length === 2, `${p}: Dentist.telephone must list both numbers`);
    const a = d.address || {};
    need(a['@type'] === 'PostalAddress', `${p}: address is not a PostalAddress`);
    need(a.addressLocality === 'Lajpat Nagar 1', `${p}: addressLocality should be Lajpat Nagar 1`);
    need(a.addressRegion === 'Delhi', `${p}: addressRegion should be Delhi`);
    need(a.postalCode === '110024', `${p}: postalCode should be 110024`);
    need(a.addressCountry === 'IN', `${p}: addressCountry should be IN`);
    const oh = d.openingHoursSpecification || [];
    need(oh.length === 2, `${p}: expected two daily sessions in openingHoursSpecification`);
    oh.forEach((s, i) => need(Array.isArray(s.dayOfWeek) && s.dayOfWeek.length === 6 && !s.dayOfWeek.includes('Sunday'), `${p}: session ${i} should cover Monday to Saturday`));
    need((d.sameAs || []).length === 5 && d.sameAs.some((u) => u.includes('maps.app.goo.gl')), `${p}: sameAs should hold 4 social URLs + Maps URL`);
    need(String(d.foundingDate) === '2014', `${p}: foundingDate should be 2014`);
    need(d.aggregateRating === undefined, `${p}: aggregateRating must not be present`);
  }
  const inner = p !== '/' && p !== '/404.html';
  if (inner) need(types.includes('BreadcrumbList'), `${p}: inner page without BreadcrumbList`);
  if (p.startsWith('/treatments/') && p !== '/treatments/') {
    const s = blocks.find((b) => b['@type'] === 'Service' || b['@type'] === 'MedicalProcedure');
    need(s, `${p}: treatment page without Service/MedicalProcedure`);
    need(s && s.provider && s.provider['@id'] === d?.['@id'], `${p}: Service.provider must point to the Dentist @id`);
  }
  for (const f of blocks.filter((b) => b['@type'] === 'FAQPage')) {
    need(f.mainEntity?.length > 0 && f.mainEntity.every((q) => q.name && q.acceptedAnswer?.text), `${p}: FAQPage entries incomplete`);
  }
  if (JSON.stringify(blocks).includes('"Review to be added from Google"')) errors.push(`${p}: placeholder review leaked into structured data`);
}
console.log('JSON-LD types per page:\n' + summary.join('\n'));
if (errors.length) { console.log(`\nFAILED (${errors.length}):\n  ` + errors.join('\n  ')); process.exit(1); }
console.log(`\nAll ${pages().length} pages: JSON-LD parses and every required field is present.`);
