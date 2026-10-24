/**
 * Before and after cases, built by scripts/make-results.py from the clinic's
 * original graphics (inputs/before-after-originals/): every photo kept whole
 * (no cropping), multiple photos per side stacked, and each side fitted into
 * the same 1200 x 900 frame so all cases are one size and the slider lines up.
 *
 * Keep the patient's signed consent on file for every case shown.
 * To add a case: crop matching before/after photos to the same size, put them
 * in src/assets/results/, import them here and add an entry.
 */
import type { ImageMetadata } from 'astro';
import b21 from '../assets/results/case-21-before.jpg';
import a21 from '../assets/results/case-21-after.jpg';
import b12 from '../assets/results/case-12-before.jpg';
import a12 from '../assets/results/case-12-after.jpg';
import b13 from '../assets/results/case-13-before.jpg';
import a13 from '../assets/results/case-13-after.jpg';
import b18 from '../assets/results/case-18-before.jpg';
import a18 from '../assets/results/case-18-after.jpg';
import b24 from '../assets/results/case-24-before.jpg';
import a24 from '../assets/results/case-24-after.jpg';
import b19 from '../assets/results/case-19-before.jpg';
import a19 from '../assets/results/case-19-after.jpg';
import b20 from '../assets/results/case-20-before.jpg';
import a20 from '../assets/results/case-20-after.jpg';
import b16 from '../assets/results/case-16-before.jpg';
import a16 from '../assets/results/case-16-after.jpg';
import b14 from '../assets/results/case-14-before.jpg';
import a14 from '../assets/results/case-14-after.jpg';
import b15 from '../assets/results/case-15-before.jpg';
import a15 from '../assets/results/case-15-after.jpg';
import b22 from '../assets/results/case-22-before.jpg';
import a22 from '../assets/results/case-22-after.jpg';
import b25 from '../assets/results/case-25-before.jpg';
import a25 from '../assets/results/case-25-after.jpg';
import b26 from '../assets/results/case-26-before.jpg';
import a26 from '../assets/results/case-26-after.jpg';
import b17 from '../assets/results/case-17-before.jpg';
import a17 from '../assets/results/case-17-after.jpg';
import b23 from '../assets/results/case-23-before.jpg';
import a23 from '../assets/results/case-23-after.jpg';

export interface ResultCase {
  id: string;
  treatmentSlug: string;
  title: string;
  before: ImageMetadata;
  after: ImageMetadata;
}

export const results: ResultCase[] = [
  { id: 'case-21', treatmentSlug: 'full-mouth-rehabilitation', title: 'Upper and lower full mouth rehabilitation with zirconia bridges', before: b21, after: a21 },
  { id: 'case-12', treatmentSlug: 'crowns-and-bridges', title: '7-unit upper zirconia bridge', before: b12, after: a12 },
  { id: 'case-13', treatmentSlug: 'dental-implants', title: '12-unit upper implant-supported PFM bridge, replaced', before: b13, after: a13 },
  { id: 'case-18', treatmentSlug: 'dental-implants', title: 'Osstem implant screw-retained prosthesis, lower jaw', before: b18, after: a18 },
  { id: 'case-24', treatmentSlug: 'full-mouth-rehabilitation', title: 'Upper full mouth cement-retained PFM bridge', before: b24, after: a24 },
  { id: 'case-19', treatmentSlug: 'crowns-and-bridges', title: 'Upper 6-unit PFM bridge', before: b19, after: a19 },
  { id: 'case-20', treatmentSlug: 'crowns-and-bridges', title: 'Upper 8-unit PFM bridge', before: b20, after: a20 },
  { id: 'case-16', treatmentSlug: 'crowns-and-bridges', title: 'Lower 8-unit porcelain-fused-to-metal (PFM) bridge', before: b16, after: a16 },
  { id: 'case-14', treatmentSlug: 'crowns-and-bridges', title: '6-unit lower front zirconia bridge after crown lengthening', before: b14, after: a14 },
  { id: 'case-15', treatmentSlug: 'crowns-and-bridges', title: 'Damaged tooth restored with a zirconia crown', before: b15, after: a15 },
  { id: 'case-22', treatmentSlug: 'crowns-and-bridges', title: 'Zirconia crown after post and core', before: b22, after: a22 },
  { id: 'case-25', treatmentSlug: 'crowns-and-bridges', title: 'Lower PFM bridge to replace missing teeth', before: b25, after: a25 },
  { id: 'case-26', treatmentSlug: 'cosmetic-dentistry', title: 'Broken front tooth restored with an E-max veneer', before: b26, after: a26 },
  { id: 'case-17', treatmentSlug: 'dental-implants', title: 'Nobel implant screw-retained prosthesis', before: b17, after: a17 },
  { id: 'case-23', treatmentSlug: 'dental-implants', title: 'Screw-retained crown after an implant (before: X-ray)', before: b23, after: a23 },
];

/** The three cases shown on the home page. */
export const featuredResultIds = ['case-18', 'case-24', 'case-14'];
