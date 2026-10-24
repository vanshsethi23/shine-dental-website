# Shine Dental Care & Implant Centre: website

Static website for Shine Dental Care & Implant Centre, Lajpat Nagar 1, New Delhi. Built with [Astro](https://astro.build) 7, output to plain HTML in `dist/`. Most of the page JavaScript is small inline scripts; the largest external script is the Motion scroll-reveal bundle (8.7 KB, 3.5 KB gzipped).

- Every clinic fact (name, tagline, phones, WhatsApp, email, address, hours, social links) lives in **one file**: `src/data/clinic.ts`.
- The build **fails** if a phone number, the email or an hours string is typed anywhere else, if the wrong tagline appears, or if a banned superlative ("best", "painless", "guaranteed"...) appears on a page.
- Design rules come from the brand design system in `design-system/` (tokens are imported directly from `design-system/tokens/*.css`).

## Requirements

- **Node.js 22.23 or newer** (Astro 7 requirement; Node 24 LTS recommended). `.nvmrc` says `24`.
- `ffmpeg` only if you want to re-export the logo video clips (`npm run media`).

## Run, build, preview

```bash
npm install
```

```bash
npm run dev
```
Opens the site at http://localhost:4321 with live reload.

```bash
npm run build
```
Builds the site into `dist/` and then runs the facts check (`npm run check:facts`). If the check fails, the build fails and tells you the file and line.

```bash
npm run preview
```
Serves the built `dist/` at http://localhost:4321.

## Deploy

The site is fully static. Any static host works. Set `SITE_URL` to the live domain (for example `https://www.example.in`) in the host's environment variables **before** the first production build, so canonical links, the sitemap, Open Graph tags and structured data use the real domain.

### Netlify
1. Push this folder to a Git repository (GitHub, GitLab or Bitbucket).
2. In Netlify: **Add new site, Import an existing project**, and pick the repository.
3. Build command: `npm run build`. Publish directory: `dist`.
4. **Site configuration, Environment variables:** add `NODE_VERSION` = `24`, `SITE_URL`, and any of the optional variables below.
5. Deploy. `dist/_headers` sets long-term caching for hashed assets and basic security headers.
6. Add the custom domain under **Domain management**, then redeploy so `SITE_URL` takes effect.

### Cloudflare Pages
1. Push this folder to a Git repository.
2. In Cloudflare: **Workers & Pages, Create, Pages, Connect to Git**, and pick the repository.
3. Framework preset: **Astro**. Build command: `npm run build`. Build output directory: `dist`.
4. **Settings, Environment variables (Production):** add `NODE_VERSION` = `24`, `SITE_URL`, and any optional variables.
5. Save and deploy. Cloudflare Pages reads the same `_headers` file and serves `404.html` for unknown URLs.
6. Add the custom domain under **Custom domains**, then redeploy.

## Environment variables

All are optional. The site builds and works with every one empty. Copy `.env.example` to `.env` for local use.

| Variable | What it does | When empty |
| --- | --- | --- |
| `SITE_URL` | Public origin for canonical URLs, sitemap, robots.txt, Open Graph and JSON-LD. | Falls back to `http://localhost:4321`. **Set it for production.** |
| `GA4_ID` | Google Analytics 4 Measurement ID (`G-XXXXXXX`). Loads GA4 after the page is interactive and sends `click_call`, `click_whatsapp`, `click_directions`, `book_submit`, `book_whatsapp`, `click_review`. | No analytics script at all. |
| `FORM_ENDPOINT` | URL that accepts a `POST` of the booking form (Formspree, Basin, Getform, your own handler). The form posts there and shows a confirmation. Also used as the form `action` when JavaScript is off. | The form sends via WhatsApp (primary) or email (secondary). Without JavaScript it opens an email. |
| `GOOGLE_PLACES_API_KEY` + `GOOGLE_PLACE_ID` | Fetch the rating, review count and reviews from the Google Places API (New) at build time, with Google attribution. Never scrapes Google Maps. | Uses `src/data/reviews.ts` and the rating in `clinic.ts`. Any API error also falls back to these. |

Variables are read at **build time**. After changing one, rebuild and redeploy.

## How the owner edits content

All content files are in `src/data/`. Edit, save, then run `npm run build` (or push to Git so the host rebuilds). If you make a mistake the build tells you what and where.

### `clinic.ts`: the clinic's facts (the only place they live)
- **Phones:** each has a `display` form (how people see it) and an `e164` form (digits for tap-to-call). Keep both in step:
  ```ts
  { display: '+91 98918 21130', e164: '+919891821130' },
  ```
  The first phone is the main one (header, hero, Call buttons).
- **Hours:** `openDays` uses 1 = Monday ... 7 = Sunday. Sessions use 24-hour time:
  ```ts
  sessions: [
    { label: 'Morning', opens: '10:30', closes: '14:30' },
    { label: 'Evening', opens: '16:00', closes: '20:00' },
  ],
  ```
  Every hours string on the site (footer, contact page, FAQ answer, form, "Open now" badge, Google structured data) is generated from this.
- **Google:** `rating`, `reviewCount` (set it to a number to show it; `null` hides it), review and Maps links.
- **`consultationFee`:** set to, for example, `'₹500'` to replace "to be confirmed" on every treatment page.
- Never type a phone number, the email or a clinic time into any other file; the build will refuse.

### `treatments.ts`: the eleven treatments
- `name` and `description` are the approved copy. Keep treatment names intact, abbreviations included.
- `featured: true` puts a treatment in the home page's "Comprehensive Care" grid (currently 5).
- `whoFor`, `steps`, `aftercare` and `faqs` are general patient information and **need dentist sign-off** (see `CONTENT-TODO.md`). No prices, success rates, durations in years or promised outcomes.
- `related` lists slugs of treatments shown at the bottom of the page.
- To add a treatment, copy an existing block, give it a new `slug`, and pick an `icon` from: `smile`, `shield-check`, `activity`, `braces`, `sparkles`, `stethoscope`, `syringe`, `baby`. Its page, footer link, sitemap entry and form option appear automatically.

### `team.ts`: Our Professional Team
- Replace `[Name]` and the bracketed credentials. Dentists need degrees and the DCI / State Dental Council registration number.
- `portraitBrief` is shown until a portrait is added; it doubles as the brief for the photographer.

### `reviews.ts`: Google reviews
- Copy reviews from the Google Business Profile **exactly**: reviewer name as shown on Google, star rating, date (`'2026-09-14'`), text, and the link. Set `placeholder: false`.
- Never write, paraphrase, translate or shorten a review, and don't pick only five-star ones. The site shows the most recent first.
- Delete the three placeholder entries once real ones are in. Placeholders are labelled on the page and never appear in structured data.

### `faqs.ts`: patient questions
- Plain, factual answers. The home page shows the first six; the Contact page shows all. The "When is the clinic open?" answer is generated from `clinic.ts`.

### `results.ts`: before and after
- Publish a case **only** with the patient's signed written consent on file.

## Google rating and reviews (auto-updating)

The patient stories section shows the rating ("4.8/5 from Google Reviews"), the count ("Based on 119 reviews on Google") and the reviews. Two sources:

1. **Live from Google (recommended):** set `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` in the host's environment variables. Every build then fetches the current rating, review count and Google's latest reviews (the API returns up to 5) through the official Places API (New), merges them with `src/data/reviews.ts`, and shows "Rating, count and latest reviews from Google". If the request fails, the build quietly uses `reviews.ts` and the figures in `clinic.ts`.
   - **API key:** in Google Cloud Console, create a project, enable **Places API (New)**, create an API key and restrict it to that API.
   - **Place ID:** search "Shine Dental Care And Implant Centre" in Google's [Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id) and copy the ID (it starts with `ChIJ`).
   - **Daily refresh:** a static site only updates when it rebuilds. `.github/workflows/refresh-google-reviews.yml` triggers a rebuild every morning; add your host's build-hook URL as the GitHub secret `BUILD_HOOK_URL`.
2. **Manual:** `src/data/reviews.ts` (word-for-word copies) and `google.rating` / `google.reviewCount` in `clinic.ts`.

Google's Maps pages are never scraped (against Google's terms); only the official API is used.

## Photos, video, map and icons

- **Clinic photos:** `src/assets/clinic/clinic-1.jpg` to `clinic-8.jpg`, listed with alt text in `src/data/team.ts` (`clinicPhotos`). They render as the expanding gallery on the About page (`ClinicGallery.astro`).
- **Home hero (`ScrollHero.astro`):** the headline, intro and buttons sit on Root Navy; scrolling grows the clinic video from a card into a full-height portrait frame (natural scrolling, no scroll-jacking; static layout for reduced motion or no JS). The video stays 9:16 as filmed and is never cropped. Videos: `public/media/hero/clinic-tour-1080p.{webm,mp4}` (768 px and up) and `clinic-tour-720p.{webm,mp4}` (phones), silent re-encodes of `inputs/hero-video.mov`. Desktop starts playing after the page loads; phones once the visitor scrolls. Never with data-saver; a Pause/Play button is always shown. Poster: `src/assets/clinic/hero-poster.jpg`.
- **Map:** the Google Maps embed and directions links are `google.mapEmbedUrl` and `google.directionsUrl` in `clinic.ts`. The map lazy-loads on the home page ("Find the clinic") and the Contact page.
- **Brand icons:** WhatsApp, Instagram, Facebook, YouTube, LinkedIn and Google glyphs come from Bootstrap Icons (MIT), via `<Icon brand name="..." />`. Everything else is Lucide.

## Adding photographs

1. Put the photo in `src/assets/photos/` (JPEG or PNG, at least 1600 px wide).
2. In the page, replace the `<MediaPlaceholder ... />` with:
   ```astro
   ---
   import { Picture } from 'astro:assets';
   import reception from '../assets/photos/reception.jpg';
   ---
   <Picture src={reception} formats={['avif', 'webp']} widths={[480, 800, 1200]} sizes="(min-width: 1024px) 560px, 100vw"
     alt="Reception and waiting area at Shine Dental Care" style="border-radius: 20px" />
   ```
   Astro converts it to AVIF/WebP at several sizes, with width and height set so the page does not jump.
3. Real clinic photography only: no stock images, no generated images.

## Project layout

```
src/
  data/          clinic.ts, treatments.ts, team.ts, faqs.ts, reviews.ts, results.ts, site.ts
  lib/           hours.ts (formats hours), jsonld.ts, env.ts, google-reviews.ts
  components/    Astro ports of the design-system components (no React)
  layouts/       BaseLayout.astro (head, header, footer, mobile action bar)
  pages/         one file per page; treatments/[slug].astro makes the 11 treatment pages
  styles/        global.css (imports design-system tokens; self-hosted Poppins + Inter)
public/          _headers, favicons, og-image.png, media/ (unused logo clips)
scripts/         check-facts.mjs, make-brand-assets.mjs, export-media.mjs, verify/*
design-system/   the brand design system (binding rules, unzipped from inputs/)
verification/    screenshots and Lighthouse reports (see VERIFICATION.md)
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run check:facts` | Facts, tagline and banned-word check (also runs in `build`). |
| `npm run verify` | Runs every check below in sequence. Start `npm run preview` first. |
| `npm run verify:links` | Internal links and `#anchors` across `dist/`; lists external links. |
| `npm run verify:jsonld` | Parses every JSON-LD block and checks required fields. |
| `npm run verify:axe` | axe-core accessibility scan of every page at 375 and 1440 px. |
| `npm run verify:form` | Booking form tests (errors, Sunday rule, WhatsApp encoding, endpoint, no-JS). |
| `npm run verify:screens` | Screenshots at 375 / 768 / 1440 px into `verification/screenshots/`. |
| `npm run verify:lighthouse` | Lighthouse mobile, 3 runs per page, into `verification/lighthouse/`. |
| `npm run media` | Re-exports the 4-second logo clips to `public/media/` (not used on any page). |
| `node scripts/make-brand-assets.mjs` | Regenerates the favicon set and the Open Graph image from the badge. |
