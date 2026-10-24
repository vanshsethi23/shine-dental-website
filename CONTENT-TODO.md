# Content to supply before launch

Ordered by impact on patient trust. Every item below is shown on the site today as a clearly labelled placeholder, never as an invented fact. Where to edit is given for each.

## 1. Founder title, degrees and registration number
- Confirm the founder's title as it should appear ("Dr Yogesh Sethi").
- Degrees (for example BDS, MDS with specialty) and the DCI / State Dental Council registration number.
- Edit: `src/data/clinic.ts` (`founder`) and `src/data/team.ts` (first entry, `credentials`).
- Shown on: About page team card, footer, home About band, JSON-LD `founder`.

## 2. Team names and credentials
- **Done 25 Oct 2026:** team photos, names and roles added (About page). The Dental Assistant card was removed.
- **Still needed:** DCI / State Dental Council registration numbers for Dr. Anuj Shankar Tiwari, Dr. Shrey Suri and Dr. Vivek Chaudhary. Higher-resolution photos of Dr. Anuj Shankar Tiwari and Dr. Vivek Chaudhary (the supplied ones are 241 px and 225 px, so they look soft); ideally all on a similar plain background.
- Older notes:
- Two Consultant Dentists: name, degrees, registration number.
- Clinic Manager, Marketing Manager, Dental Assistant: names.
- Edit: `src/data/team.ts`. Set `placeholder: false` per person once filled.

## 3. Clinic photographs (shot list)
**Supplied 22 Oct 2026:** 8 clinic photos (now the About page "Inside the clinic" gallery; the reception shot is also on the home page) and the video tour (home hero). Still needed: the portraits and the founder shots below.

**Placeholder in use (replace before launch):** `src/assets/clinic/waiting-area-illustrative.jpg` on the home About band and the About page story. It is the real waiting corridor with two people added by an image tool, so it must not stand in as a real photo of patients. The brief rules out generated images. Replace it with a real photo, ideally of real patients who have given written consent. Its alt text says it is illustrative.

Things noticed in the supplied material, worth fixing at the clinic or in a reshoot:
- **The services poster inside the clinic says "Your Smile Is Our Passion"**, the retired tagline. It is legible in the video tour and in some photos. Reprint it as "Your Smile, Our Passion".
- That poster also says "Permanent, natural-looking replacement" for implants, a claim the website avoids.
- **The reception sign appears to read "Consultation Rs. 300".** If that is the current fee, tell us and we will set it in `clinic.ts` (see item 6).
- The second treatment room photos (blue chair) show a loose cable hanging on the wall and open waste bins. Consider a reshoot after tidying.
- The video tour ends on the original logo animation with the retired green-to-blue gradient (brand rule: no gradients). Ask the video maker for a version that ends on white.

Real photographs only: bright, cool-neutral white balance, natural light, rooms wide and tidy, people with faces visible. No stock images, no instrument close-ups, no warm filters. Every placeholder caption on the site is the brief:

| Where | Shot |
| --- | --- |
| About page, story | The clinic entrance at I-9 Lajpat Nagar 1 from the street, daytime, sign clearly visible |
| About, team (x6) | Head-and-shoulders portraits: Dr Yogesh Sethi; each consultant dentist; the clinic manager at reception; the marketing manager; the dental assistant |
| Optional | Sterilisation area with autoclave and sealed pouches, shot wide (a strong hygiene signal; not in the current set) |

When photos arrive, put them in `src/assets/photos/` and replace the `MediaPlaceholder` with Astro's `<Picture>` (see README, "Adding photographs").

## 4. Before/after cases: consent on file
- **Supplied 22 Oct 2026:** 15 cases from the clinic's before/after posts (originals in `inputs/before-after/`), cropped to the photos only and paired at one size so they line up in the slider. Home shows 3 (`featuredResultIds` in `src/data/results.ts`); `/results/` shows all 15.
- The site no longer says "with written consent", at your request. **Still keep each patient's signed consent to publish on file.** Faces are partly visible in some (beards, lips), so it is needed for every case.
- Three pairs cannot line up exactly because the source photos are different views: Upper full mouth cement-retained PFM bridge, Nobel implant screw-retained prosthesis, and Screw-retained crown after implant (its "before" is an X-ray). For a sharper slider, send the original before and after photos (same angle) rather than the social posts.
- Case titles are the clinic's own, in sentence case. Dentist to confirm the wording.

## 5. Google reviews: switch on the live feed
- **Done 24 Oct 2026:** 9 genuine reviews copied word for word into `src/data/reviews.ts` (shown in "What our patients say"). Rating 4.8 from 119 reviews.
- **To make it update by itself:** create a Places API (New) key and find the Place ID (README, "Google rating and reviews"), set `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` on the host, and add the `BUILD_HOOK_URL` GitHub secret for the daily rebuild.
- Reviewer avatars are initial letters, as on Google. Stock photos are not used for real reviewers; real profile photos only with each reviewer's permission.
- Nishu Singh's review is shown as Google truncates it ("…" plus a link to the full text). Paste the full text from Google if you want it shown complete.
- Review dates are approximate months worked out from Google's "N months ago" on 24 Oct 2026. The live feed replaces them with exact dates.

## 6. Consultation fee and price ranges
- Consultation fee: every treatment page shows "Consultation fee: to be confirmed". Set `consultationFee` in `src/data/clinic.ts` (for example "₹500").
- Price ranges (or "from" fees) for the 5 featured treatments: Full Mouth Rehabilitation (Dentures), Crowns & Bridges, Dental Implants, Root Canal Treatment (RCT), Orthodontic Treatment. Not yet shown anywhere; tell us the figures and the wording you are comfortable with.

## 7. Dentist sign-off on every clinical section and FAQ
A dentist at the clinic must read and approve, line by line:
- Each of the 11 treatment pages: **Who it's for**, **What to expect**, **Aftercare** and the treatment FAQs. Source: `src/data/treatments.ts`. In the HTML, every such section carries the comment `<!-- DENTIST REVIEW REQUIRED -->`.
  - Full Mouth Rehabilitation (Dentures), Crowns & Bridges, Dental Implants, Root Canal Treatment (RCT), Orthodontic Treatment, Teeth Scaling, Dental Filling, Tooth Extraction, Cosmetic Dentistry, Pediatric Dentistry, Mouth Ulcers.
- The 8 general FAQs: `src/data/faqs.ts` (home page shows the first 6; Contact shows all 8).
- The Mouth Ulcers description makes a clinical statement ("most ulcers settle within one to two weeks"); confirm it.
- When signed off, remove the "General information only" note if you wish, and record the reviewer and date here.

## 8. Privacy notice review
- `/privacy/` is marked "Draft: to be reviewed before launch". Have it reviewed against the Digital Personal Data Protection Act, 2023.
- Fill the bracketed gaps: retention period for appointment requests that do not lead to a visit, the name of the person who handles data requests, and the "last updated" date.
- If you set `FORM_ENDPOINT`, name the form service in the notice.

## 9. Teeth whitening as a separate service?
- The original copy called Teeth Scaling "Teeth Whitening (Scaling)". The site now describes scaling accurately and does not claim whitening.
- Tell us whether the clinic offers teeth whitening as its own treatment. If yes, we add it as a 12th treatment (and the "11 treatments" figure updates automatically). The Cosmetic Dentistry FAQ currently says "Please ask at your consultation".

## 10. Google Business Profile must match the site exactly
Check the Google Business Profile shows exactly:
- Name: Shine Dental Care & Implant Centre
- Address: I-9, Basement, Lajpat Nagar 1, New Delhi 110024
- Phones: +91 98918 21130 and +91 99998 93722
- Hours: Monday to Saturday, 10:30 am to 2:30 pm and 4:00 pm to 8:00 pm; Sunday closed
- Website: the live site URL once launched

Any mismatch hurts local search ranking. If Google is right and the site is wrong, change `src/data/clinic.ts`.

## 11. Logo video watermark
- The original `logo-animation.mp4` carries an AI-tool watermark and the retired green-to-blue gradient. Remove the watermark (re-export from the source project, or have it re-made on white) before any social media use.
- The trimmed exports in `public/media/` come from the same source and carry the same problems. They are not used on any page.

## Treatment page graphics (added 24 Oct 2026): fix before launch
The 11 explainer graphics beside each treatment heading are illustrations, labelled "Illustration" on the page. The words inside them can't be checked by the build, so these need editing in the source files (`src/assets/treatments/`):
- **Pediatric Dentistry:** "Gentle & **Painless** Care". "Painless" is on the banned list (a guarantee). Suggest "Gentle & Comfortable Care".
- **Crowns & Bridges, Dental Implants:** "Durable & **Long-Lasting**". Suggest "Durable & Natural-Looking", or drop it.
- **Orthodontic Treatment:** "Effective for **all** complex cases" is an absolute claim. Suggest "Suitable for many complex cases".
- **Root Canal Treatment:** "Ensures Long-Term Health / Keeps your smile healthy for years" is an outcome promise. Suggest "Protects Your Tooth".
- **Mouth Ulcers:** "Safe & Effective / Evidence-based treatment options" and "Helps ulcers heal faster". Dentist to confirm.
- **Cosmetic Dentistry:** shows **Teeth Whitening** as a service. Confirm the clinic offers it (see item 9).
- **Before/after panels and smiling faces** in the graphics are AI-generated, not patients. They are labelled "Illustration"; consider replacing the before/after panels with real consented cases from `/results/`.

## Why Choose Us page (added 25 Oct 2026): confirm before launch
- **Owner to confirm these are true today:** digital X-rays, rotary endodontics, **laser therapy**, **intraoral cameras**; **digital** treatment records; **multiple payment options and flexible plans** (e.g. UPI, cards, EMI). Remove anything the clinic does not offer.
- Wording changed from the supplied copy to stay within the brand's no-superlatives/no-guarantees rule: "the most trusted dental clinic in Lajpat Nagar destination" became "a trusted dental clinic in Lajpat Nagar"; "We never oversell… We simply deliver what we promise" became "We do not oversell… We aim to deliver what we promise"; "highest hygiene standards" became "high hygiene standards"; "dental specialist" became "dental specialists" (there are three). An earlier draft said "the best dental clinic in Lajpat Nagar"; that line is not used (the build would reject "best").

## Community Outreach page (added 25 Oct 2026): confirm before launch
- **Children's photos:** the school camp and the Shri Ram Katha photos show identifiable children. Keep written permission to publish from the school and the parents (India's DPDP Act requires a parent's consent for a child's data). If you don't have it, tell us and we'll blur faces or remove those photos.
- **Figures:** "3+ Free Dental Camps" and "100+ Senior Citizens Served". Confirm the 100+ count from your camp records.
- **Programme claims to confirm:** dental hygienists on the team, "regularly" organised camps, fluoride applications, portable equipment, Hindi/English materials, and **subsidised referrals** (what discount is offered?). The supplied copy also said camps run in "neighbouring states" and give "free treatments". Those were left out because the photos only show check-ups in Delhi. Add them back if true.
- **Wording changed to pass the site's rules:** "world-class dental care" became "quality dental care" (avoid-list word); "100% free" became "Completely free" ("100%" is on the banned list); "at absolutely no cost" became "at no cost".
- **Dates:** only the Arya Samaj camp date is known (13 Oct 2024, from its poster). Send the dates of the Shri Ram Katha Mahotsav and Valley Of Kids School camps to show them.

## Home page figures (changed 25 Oct 2026): confirm
- **1000+ happy patients:** confirm from patient records (the brief rules out invented numbers). Edit `patientsServed` in `src/data/clinic.ts`.
- **30+ years** is Yogesh Sethi's experience in dentistry (the clinic opened in 2014), so the label reads "Years of experience in dentistry".
- Shown as **11 Advanced treatments**, not "11+": the number comes from the treatments list, so it updates itself if one is added.

## Contact page (rewritten 25 Oct 2026): confirm
- **Travel facts:** about 5 to 8 minutes' walk from Lajpat Nagar / Vinobapuri Metro (Pink Line); street parking nearby; easy access from Ring Road and Mathura Road. Lajpat Nagar station is also on the Violet Line; add it if you'd like.
- **Accessibility:** the clinic is in a basement. Say if there is a ramp or lift, or step-free help, and we'll state it plainly.
- **Wording changed from the supplied copy:** "We are the best dental clinic in Lajpat Nagar" became "We are a local dental clinic for patients from…" (the build rejects "best"). "You will never be kept waiting" became "We aim never to keep you waiting" (no guarantees). "Our front desk is always ready" became "is ready". The emoji on the buttons became the site's WhatsApp and phone icons.
- SEO: the page title, description and headings now name Lajpat Nagar 1, New Delhi, the Metro stations and the nearby localities, and the clinic's structured data lists those localities as areas served.

## Also needed (lower impact)
- **`SITE_URL`** must be set to the live domain before deploying (canonical links, sitemap, Open Graph and JSON-LD use it). Without it they point at `http://localhost:4321`.
- **Hindi:** the brand treats Devanagari as first-class, but no Hindi copy was supplied. If you want Hindi pages, send the translations.
- **Vector logo:** only a 500×500 PNG exists. A vector (SVG) badge would sharpen the favicon and large uses.
- **Retained original copy changes, for your approval:** the About text drops "one of the leading Dental Clinics of Delhi" and "Trust us to illuminate your smile and redefine your dental experience"; the Dental Implants line drops "last a lifetime"; Tooth Extraction drops "painless"; Mouth Ulcers no longer promises healing "within a week". These follow the brief's no-superlatives, no-guarantees rule.
