/**
 * Google reviews, copied WORD FOR WORD from the clinic's Google profile
 * (screenshots supplied by the owner on 24 Oct 2026).
 *
 * Rules:
 *  - Never write, paraphrase, translate, correct or shorten a review. Spelling,
 *    punctuation, emoji and line breaks stay exactly as the patient wrote them.
 *  - Use the reviewer's display name exactly as Google shows it.
 *  - Do not pick only five-star reviews; add the most recent ones.
 *  - Reviews are quoted text, so they are exempt from the banned-word check.
 *  - No photos of reviewers: the site shows the initial-letter avatar Google uses.
 *
 * Google shows relative dates ("7 months ago"). `date` is the approximate
 * month that corresponds to on 24 Oct 2026; the site recomputes the relative
 * label at each build.
 *
 * If GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID are set, the live rating,
 * review count and Google's latest reviews are fetched at build time and
 * merged with this list (see src/lib/google-reviews.ts).
 */
export interface Review {
  author: string;
  /** 1 to 5, as shown on Google. null for placeholders. */
  rating: number | null;
  /** ISO date (or approximate month, see dateApprox). */
  date: string | null;
  dateApprox?: boolean;
  text: string;
  /** Google shows this review cut short with "…" (tap "More" on Google for the rest). */
  truncated?: boolean;
  /** Link to the review or the Google profile. */
  url: string | null;
  placeholder: boolean;
  /** Set automatically for Places API reviews. */
  authorUrl?: string;
  source?: 'google-places' | 'manual';
}

export const reviews: Review[] = [
  {
    author: 'Seema Sharma',
    rating: 5,
    date: '2026-05-24',
    dateApprox: true,
    text: 'I would really like to share my good dental treatment experience with this clinic.... I had missing tooth in my mouth since many yrs.... I went to this clinic and got done my missing tooth replaced with fixed artificial tooth. Doctors are very professional and polite. Explained me every step of the treatment. Artificial replaced teeth are very aesthetic and comfortable for chew. Whole procedure was very quick and comfortable.really satisfied with the results',
    url: null,
    placeholder: false,
  },
  {
    author: 'Nishu Singh',
    rating: 5,
    date: '2026-03-24',
    dateApprox: true,
    text: 'Just had the best dentist visit at this clinic! 😊 The staff were super friendly, explained everything in detail, and made me feel totally at ease. The doc was gentle and professional - no pain, just a smooth experience. Highly recommend! 👍',
    truncated: true,
    url: null,
    placeholder: false,
  },
  {
    author: 'Kartik',
    rating: 5,
    date: '2026-03-24',
    dateApprox: true,
    text: 'Had my mother’s root canal treatment and cap done here. The procedure went smoothly, and the dentist was very caring and professional. Overall, a good experience and we’re satisfied with the treatment.',
    url: null,
    placeholder: false,
  },
  {
    author: 'swati bhutani',
    rating: 5,
    date: '2026-03-24',
    dateApprox: true,
    text: 'I am coming here from my childhood and my entire family take treatment from here. I really like to mention that they are wonderful as human and excellent as professional doctor as I was always scared for root canal and it is important to trust someone who have proper knowledge in there field. Lately now I trust them as I have seen there work and most importantly they give all answers of my doutes which is important in medical line. I highly recommend all to visit here.',
    url: null,
    placeholder: false,
  },
  {
    author: 'Suchitra Kholi',
    rating: 5,
    date: '2026-03-24',
    dateApprox: true,
    text: 'I m very thankful for shine dental clinic for my treatment...i have got done my multiple root canal from this clinic all procedure  was very comfortable and painless....afterwards  i got done my fixed multiple teeth fixed bridge...that was very aesthetic comfortable....and whole procedure  was  very less time taking and very accurately they have done my treatment.....highly recommend this clinic for rcts and fixed bridges',
    url: null,
    placeholder: false,
  },
  {
    author: 'Fahim Noori',
    rating: 5,
    date: '2026-01-24',
    dateApprox: true,
    text: 'I have got done my full mouth Implant in this clinic......whole procedure was painless comfortable and less time taking  wound got healed very quickly.....Highly recommend this Clinic for full month Implant.....',
    url: null,
    placeholder: false,
  },
  {
    author: 'ayush kushwaha',
    rating: 5,
    date: '2025-10-24',
    dateApprox: true,
    text: "I'm thoroughly impressed with the exceptional care and expertise provided by the team at Shine Dental Care & Implant Centre. I got my braces and aligners treatment done which has given me a confident & bright smile. Recomended for ortho treatment!",
    url: null,
    placeholder: false,
  },
  {
    author: 'Dally Cr.',
    rating: 5,
    date: '2025-10-24',
    dateApprox: true,
    text: 'Bahut dino se cavity se pareshan tha, par yahan dentist ne itni aasani se filling kar di ki pata hi nahi chala. Clinic ka ambience bhi bahut acha hai aur staff cooperative hai.',
    url: null,
    placeholder: false,
  },
  {
    author: 'Neha Gupta (set_yourself_free)',
    rating: 5,
    date: '2022-10-24',
    dateApprox: true,
    text: 'I was very scared of dental treatment.. But doctors here explained every treatment i have to go through..\nAnd made me comfortable\nI am very happy with the overall experience.\nDefinitely recommend',
    url: null,
    placeholder: false,
  },
];
