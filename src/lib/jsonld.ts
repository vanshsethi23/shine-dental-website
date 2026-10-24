/** Structured data, all rendered from clinic.ts. */
import { clinic } from '../data/clinic';
import { openingHoursSpecification } from './hours';
import { SITE_URL, absolute } from './env';
import type { Treatment } from '../data/treatments';
import type { Faq } from '../data/faqs';

export const DENTIST_ID = `${SITE_URL}/#dentist`;

export function dentist(logoUrl: string, imageUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': DENTIST_ID,
    name: clinic.name,
    alternateName: clinic.shortName,
    slogan: clinic.tagline,
    url: absolute('/'),
    logo: absolute(logoUrl),
    image: absolute(imageUrl),
    telephone: clinic.phones.map((p) => p.e164),
    email: clinic.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: clinic.address.street,
      addressLocality: clinic.address.locality,
      addressRegion: clinic.address.region,
      postalCode: clinic.address.postalCode,
      addressCountry: clinic.address.country,
    },
    openingHoursSpecification,
    sameAs: [...clinic.social.map((s) => s.url), clinic.google.mapsUrl],
    hasMap: clinic.google.mapsUrl,
    foundingDate: String(clinic.established),
    founder: { '@type': 'Person', name: clinic.founder },
    areaServed: [{ '@type': 'City', name: clinic.address.city }, ...clinic.nearbyLocalities.map((name) => ({ '@type': 'Place', name: `${name}, ${clinic.address.city}` }))],
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absolute(it.path),
    })),
  };
}

export function faqPage(list: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: list.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function service(t: Treatment) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': absolute(`/treatments/${t.slug}/#service`),
    name: t.name,
    serviceType: t.name,
    description: t.description,
    url: absolute(`/treatments/${t.slug}/`),
    provider: { '@id': DENTIST_ID },
    areaServed: { '@type': 'City', name: clinic.address.city },
  };
}
