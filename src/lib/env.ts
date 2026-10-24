/**
 * Build-time environment. Every value may be empty; the site must still build
 * and work. Values come from the shell or from a .env file.
 */
const read = (key: string): string => {
  const fromVite = (import.meta.env as Record<string, string | undefined>)[key];
  const value = fromVite ?? (typeof process !== 'undefined' ? process.env[key] : undefined);
  return (value ?? '').trim();
};

/** Public origin, no trailing slash. Falls back to the local preview server. */
export const SITE_URL = (read('SITE_URL') || 'http://localhost:4321').replace(/\/+$/, '');
export const SITE_URL_IS_SET = read('SITE_URL') !== '';
export const GA4_ID = read('GA4_ID');
export const FORM_ENDPOINT = read('FORM_ENDPOINT');
export const GOOGLE_PLACES_API_KEY = read('GOOGLE_PLACES_API_KEY');
export const GOOGLE_PLACE_ID = read('GOOGLE_PLACE_ID');

export const absolute = (path: string) => new URL(path, SITE_URL + '/').toString();
