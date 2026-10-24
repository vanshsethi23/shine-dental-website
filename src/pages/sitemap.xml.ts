import type { APIRoute } from 'astro';
import { treatments } from '../data/treatments';
import { absolute } from '../lib/env';

const paths = ['/', '/treatments/', ...treatments.map((t) => `/treatments/${t.slug}/`), '/about/', '/results/', '/contact/', '/why-choose-us/', '/community-outreach/', '/privacy/'];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${absolute(p)}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
