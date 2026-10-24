/**
 * SINGLE SOURCE OF TRUTH for every clinic fact on the site.
 *
 * Name, tagline, phones, WhatsApp, email, address, hours and social links are
 * rendered from this file everywhere (pages, header, footer, JSON-LD, form).
 * `npm run check:facts` fails the build if a phone number, the email or an
 * hours string is typed anywhere else in src/.
 *
 * Owner: edit the values below, then rebuild. Keep the formats as shown.
 */

export interface Phone {
  /** How the number is shown to people. */
  display: string;
  /** E.164 digits used for tel: links and structured data. */
  e164: string;
}

export interface Session {
  label: 'Morning' | 'Evening';
  /** 24-hour "HH:MM", Asia/Kolkata. */
  opens: string;
  closes: string;
}

export const clinic = {
  name: 'Shine Dental Care & Implant Centre',
  shortName: 'Shine Dental Care',
  tagline: 'Your Smile, Our Passion',
  signOff: 'Because at Shine Dental Care, Your Smile Matters Most!',
  established: 2014,

  /** Shown without a title, at the owner's request (24 Oct 2026). Degrees and registration number: see CONTENT-TODO.md. */
  founder: 'Yogesh Sethi',
  founderExperienceYears: 30,
  /** Owner-supplied (25 Oct 2026). Confirm from patient records; see CONTENT-TODO.md. */
  patientsServed: 1000,
  founderTitle: 'Certified Head Dental Technician at Sethi Dental Lab',

  address: {
    /** The one-line form used everywhere on the site. */
    full: 'I-9, Basement, Lajpat Nagar 1, New Delhi 110024',
    street: 'I-9, Basement',
    locality: 'Lajpat Nagar 1',
    city: 'New Delhi',
    region: 'Delhi',
    postalCode: '110024',
    country: 'IN',
  },

  /** Neighbourhoods named on the site and in structured data (areaServed). */
  nearbyLocalities: ['Lajpat Nagar', 'Jangpura', 'Defence Colony', 'Greater Kailash', 'South Extension', 'Nizamuddin', 'Sarai Kale Khan', 'Andrews Ganj'],

  phones: [
    { display: '+91 98918 21130', e164: '+919891821130' },
    { display: '+91 99998 93722', e164: '+919999893722' },
  ] as Phone[],

  whatsapp: { display: '+91 81787 29394', e164: '+918178729394' } as Phone,

  email: 'shinedentalcareimplantcentre@gmail.com',

  hours: {
    timeZone: 'Asia/Kolkata',
    /** ISO weekday numbers, 1 = Monday ... 7 = Sunday. */
    openDays: [1, 2, 3, 4, 5, 6],
    sessions: [
      { label: 'Morning', opens: '10:30', closes: '14:30' },
      { label: 'Evening', opens: '16:00', closes: '20:00' },
    ] as Session[],
  },

  google: {
    /** As Google showed it on 22 Oct 2026 (Maps embed). Update when it changes. */
    rating: 4.8,
    reviewCount: 119 as number | null,
    reviewUrl: 'https://g.page/r/Cbt-3Oa7NSSmEBM/review',
    mapsUrl: 'https://maps.app.goo.gl/FwXShoV6pRikxm8m8',
    /** The clinic's Google Maps place page (footer address link). */
    placeUrl:
      'https://www.google.com/maps/place/Shine+Dental+Care+And+Implant+Centre/@28.5776039,77.2439802,17z/data=!3m1!4b1!4m6!3m5!1s0x390ce30c50c8b4d9:0xa62435bbe6dc7ebb!8m2!3d28.5776039!4d77.2439802!16s%2Fg%2F11rzgrry45?entry=ttu&g_ep=EgoyMDI2MTAyMC4wIKXMDSoASAFQAw%3D%3D',
    /** The clinic's Google Maps page opened on its reviews ("Read all reviews", rating links). */
    reviewsUrl:
      'https://www.google.com/maps/place/Shine+Dental+Care+And+Implant+Centre/@28.5776039,77.2414053,17z/data=!4m8!3m7!1s0x390ce30c50c8b4d9:0xa62435bbe6dc7ebb!8m2!3d28.5776039!4d77.2439802!9m1!1b1!16s%2Fg%2F11rzgrry45?entry=ttu&g_ep=EgoyMDI2MTAxOS4wIKXMDSoASAFQAw%3D%3D',
    /** Opens Google Maps turn-by-turn directions to the clinic. */
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Shine%20Dental%20Care%20And%20Implant%20Centre%2C%20Lajpat%20Nagar%201%2C%20New%20Delhi%20110024',
    /** Google Maps embed (from Share > Embed a map). */
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.7388435343046!2d77.24140527571807!3d28.577603875694756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce30c50c8b4d9%3A0xa62435bbe6dc7ebb!2sShine%20Dental%20Care%20And%20Implant%20Centre!5e0!3m2!1sen!2sin!4v1792615078011!5m2!1sen!2sin',
  },

  social: [
    // icon: Bootstrap Icons brand glyph; color: the network's official brand colour.
    { name: 'Instagram', icon: 'instagram', color: '#E4405F', url: 'https://www.instagram.com/shinedentalcare_delhi/' },
    { name: 'Facebook', icon: 'facebook', color: '#0866FF', url: 'https://www.facebook.com/shinedentalcareimplantcentre' },
    { name: 'YouTube', icon: 'youtube', color: '#FF0000', url: 'https://www.youtube.com/@shinedentalcare/' },
    { name: 'LinkedIn', icon: 'linkedin', color: '#0A66C2', url: 'https://www.linkedin.com/company/shine-dental-care-implant-centre-delhi/' },
  ],

  /** Owner's original subtagline; describes the social channels. */
  socialIntro:
    "Elevate your dental journey with us as we share smiles, expert tips, and personalised dental care updates. Your journey to a healthier, more radiant smile starts here. Let's shine together!",

  /** Shown on every treatment page until fees are supplied. */
  consultationFee: null as string | null,
} as const;

export const primaryPhone = clinic.phones[0];

export const telHref = (p: Phone) => `tel:${p.e164}`;
/** Pre-written WhatsApp message used by every "WhatsApp us" button. */
export const waBookingText = `Hello ${clinic.shortName}, I would like to book an appointment. Please let me know the available slots.`;
/** wa.me link with no message (the booking form adds its own). */
export const waBase = `https://wa.me/${clinic.whatsapp.e164.replace(/\D/g, '')}`;
/** WhatsApp link. Defaults to the booking message. */
export const waHref = (text: string = waBookingText) => waBase + (text ? `?text=${encodeURIComponent(text)}` : '');
export const mailHref = (subject?: string, body?: string) => {
  const q = new URLSearchParams();
  if (subject) q.set('subject', subject);
  if (body) q.set('body', body);
  const s = q.toString().replace(/\+/g, '%20');
  return `mailto:${clinic.email}${s ? `?${s}` : ''}`;
};
