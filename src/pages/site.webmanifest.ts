import type { APIRoute } from 'astro';
import { clinic } from '../data/clinic';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: clinic.name,
      short_name: clinic.shortName,
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      theme_color: '#FFFFFF',
      background_color: '#FFFFFF',
      display: 'browser',
      start_url: '/',
    }),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
