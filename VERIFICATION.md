# Verification

Evidence for every check in the master prompt, run against the final build on 22 October 2026. Raw logs are in `verification/`. To reproduce: `npm run build`, then `npm run preview` in one terminal and `npm run verify` in another.

Environment: macOS 14, Node 24.22.1, Astro 7.4.2, Playwright Chromium 156, Lighthouse 13.5.0, axe-core 4.14 (via @axe-core/playwright 4.14). All environment variables empty (the default the site must work with).

## Summary

| # | Check | Result |
|---|---|---|
| 1 | `npm run build` | Pass. 18 pages, **0 warnings** (`verification/build.log`) |
| 2 | `npm run check:facts` | Pass. Also wired into `build`; 6 of 6 planted violations caught |
| 3 | Lighthouse mobile, every page | Pass. Every threshold met on all 17 indexable pages (re-run after the photo/video/map update) |
| 4 | axe, every page | Pass. **0 violations of any severity**, 18 pages × 2 widths |
| 5 | Link check | Pass. 1,161 internal links/assets, 0 broken; 18 external URLs listed |
| 6 | JSON-LD | Pass. Every block parses; all required fields present on all 18 pages |
| 7 | Screenshots 375 / 768 / 1440 | Pass. 54 shots reviewed; 0 overflow; action bar clear of submit |
| 8 | Form tests | Pass. 27 of 27 |
| 9 | Independent review | Done. 3/3 questions answered from the first screen; 24 findings triaged (below) |

## 1. Build

`npm run build` runs `astro build && node scripts/check-facts.mjs`. Final output: `18 page(s) built`, `check:facts passed (39 src files, 18 HTML pages, 21 fact patterns, 10 banned words)`. `grep -ci warn verification/build.log` gives `0`.

## 2. Facts check (`scripts/check-facts.mjs`)

The forbidden values are read from `src/data/clinic.ts` itself, so the check follows the data:
- every phone and the WhatsApp number in any spacing (`9891821130`, `98918 21130`, `+91-98918-21130`...)
- the email
- every session time in 24-hour form and 12-hour forms (`16:00`, `4:00 pm`, `4pm`, `4 pm`...)

It scans all of `src/` except `src/data/`. It also fails on the wrong tagline in `src/` or `dist/`. Finally it fails on banned words in the rendered HTML: visible text plus `alt`, `aria-label`, `title`, `placeholder` and meta `content`.

Negative tests (a file with one violation dropped into `src/pages/`, exit code in brackets; `verification/check-facts-negative.log`):

```
[1] '+91 98918 21130'            -> hard-coded phone +91 98918 21130
[1] '9999893722'                 -> hard-coded phone +91 99998 93722
[1] 'shinedentalcare...@gmail.com' -> hard-coded email
[1] 'Open until 8:00 pm'         -> hard-coded hours string "8:00 pm"
[1] 'opens 16:00'                -> hard-coded hours string "16:00"
[1] 'Your Smile is Our Passion'  -> wrong tagline
```
Banned words: injecting `<h1>The best painless clinic</h1>` into `dist/about/index.html` gave `banned word "best"` and `banned word "painless"` with surrounding context, and exit 1.

## 3. Lighthouse (mobile, simulated throttling)

3 runs per page; the median-performance run is reported. Every page's runs are listed in `verification/lighthouse.log`, and full reports are in `verification/lighthouse/*.json`. Thresholds: Performance ≥ 95, Accessibility 100, Best Practices ≥ 95, SEO 100, LCP < 2.5 s, CLS < 0.05, TBT < 150 ms.

| Page | Perf | A11y | BP | SEO | LCP | CLS | TBT | Transfer |
|---|---|---|---|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 | 1.74 s | 0 | 0 ms | 161 KB |
| `/about/` | 100 | 100 | 100 | 100 | 1.66 s | 0 | 0 ms | 271 KB |
| `/contact/` | 99 | 100 | 100 | 100 | 1.58 s | 0 | 0 ms | 551 KB |
| `/privacy/` | 100 | 100 | 100 | 100 | 1.58 s | 0 | 0 ms | 95 KB |
| `/results/` | 100 | 100 | 100 | 100 | 1.58 s | 0 | 0 ms | 96 KB |
| `/treatments/` | 100 | 100 | 100 | 100 | 1.58 s | 0 | 0 ms | 96 KB |
| `/treatments/cosmetic-dentistry/` | 100 | 100 | 100 | 100 | 1.58 s | 0 | 0 ms | 96 KB |
| `/treatments/crowns-and-bridges/` | 100 | 100 | 100 | 100 | 1.58 s | 0 | 0 ms | 96 KB |
| `/treatments/dental-filling/` | 100 | 100 | 100 | 100 | 1.58 s | 0 | 0 ms | 96 KB |
| `/treatments/dental-implants/` | 100 | 100 | 100 | 100 | 1.58 s | 0 | 0 ms | 96 KB |
| `/treatments/full-mouth-rehabilitation/` | 100 | 100 | 100 | 100 | 1.58 s | 0 | 0 ms | 96 KB |
| `/treatments/mouth-ulcers/` | 100 | 100 | 100 | 100 | 1.58 s | 0 | 0 ms | 96 KB |
| `/treatments/orthodontic-treatment/` | 100 | 100 | 100 | 100 | 1.58 s | 0 | 0 ms | 96 KB |
| `/treatments/pediatric-dentistry/` | 100 | 100 | 100 | 100 | 1.58 s | 0 | 0 ms | 96 KB |
| `/treatments/root-canal-treatment/` | 100 | 100 | 100 | 100 | 1.58 s | 0 | 0 ms | 96 KB |
| `/treatments/teeth-scaling/` | 100 | 100 | 100 | 100 | 1.58 s | 0 | 0 ms | 96 KB |
| `/treatments/tooth-extraction/` | 100 | 100 | 100 | 100 | 1.58 s | 0 | 0 ms | 96 KB |

`/404.html` is not in the table: the server returns HTTP 404 for it, and Lighthouse refuses non-2xx pages. It is covered by axe, links, JSON-LD and screenshots.

**Home page transfer: 161 KB total** (budget 400 KB) across 13 requests on a phone. The reception photo is added; the hero video and map are not loaded on phones. Fonts are 63 KB, the document 23 KB and images 66 KB.

**Update 22 Oct 2026** (clinic photos, hero video, map, brand icons): re-verified end to end. `/contact/` is 551 KB on a phone, because the Google Map embed (about 450 KB, Google-hosted) loads in the side panel; it still scores 99/100/100/100. On screens 1024 px and wider, the home hero video (2.3 MB WebM / 3.4 MB MP4) starts only after the page has loaded, so it does not affect LCP.

**LCP element:** on every page it is a text paragraph, never the logo badge. On the home page it is the hero intro paragraph (`p.hero__intro`) directly under the headline. On a 412 px phone the five-line intro covers more area than the two-line `<h1>`, so Chrome picks it; both paint in the same frame, after no image or script. The badge is 64–88 px with reserved width and height, `fetchpriority="low"` and an animation that starts from opacity 0.

**One fix this check forced:** `/results/` first scored 94 with CLS 0.137. The before/after cards and filter chips changed layout when their script ran. An inline `html.js` class set in `<head>` before first paint now applies the JS layout from the first frame. CLS measured 0.0000 afterwards on `/`, `/results/`, `/treatments/` and `/contact/`.

**JavaScript shipped** (rule: no React hydration; scripts inline or under 5 KB):

| Script | Where | Size |
|---|---|---|
| `html.js` + once-per-session logo flag | inline, every page | 241 B |
| Header scroll shadow + menu close | inline, every page | 541 B |
| Mobile action bar hides while typing | inline, every page | 339 B |
| Open now / Closed now (Asia/Kolkata) | inline, home | 1.1 KB |
| Before/after slider | inline, home + results | 813 B |
| Treatments filter, results chips | inline, those pages | < 1 KB each |
| Booking form | external, contact | 4.8 KB raw / 2.2 KB gz |
| **Motion scroll reveal** (`motion/mini`, requested in chat) | external, every page | **8.7 KB raw / 3.5 KB gz** |

The Motion bundle is the one item over the 5 KB figure if that figure means raw bytes. It is 3.5 KB on the wire and costs 0 ms TBT. If raw size is the rule, delete `<Reveal />` from `BaseLayout.astro`; the page renders identically without it, just without the fade-in.

## 4. axe-core (`verification/axe.log`)

Tags: wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice. Run on all 18 pages at 375 px and 1440 px.

Result: **0 critical, 0 serious, 0 moderate, 0 minor** on every page.

One issue was found and fixed during the build: `label-content-name-mismatch` on the footer logo link. Its `aria-label` didn't contain the visible tagline. The label was removed, so the visible wordmark is now the accessible name.

Manual accessibility checks:
- skip link, landmarks, and one `<h1>` per page
- visible focus ring everywhere, yellow on blue and navy surfaces
- tap targets ≥ 44 px
- body text 16–17 px
- the open/closed state is in words, not colour alone
- every placeholder has a descriptive `aria-label`
- reduced motion stops all animation, and the logo is static

## 5. Links (`verification/links.log`)

1,161 internal `href`/`src`/`srcset` references across 18 pages resolve to built files, and every `#anchor` exists on its target page. External (listed, not fetched):

- Google review link, Google Maps short link
- `wa.me/918178729394` (plain, plus 11 per-treatment prefilled messages)
- Instagram, Facebook, YouTube, LinkedIn

## 6. JSON-LD (`verification/jsonld.log`)

Every block parses. Assertions on every page:
- **Dentist** has `name`, `url`, `logo`, `image`, `telephone` (both numbers), `email`, `openingHoursSpecification` (2 sessions, Monday to Saturday), `sameAs` (4 social + Maps), `foundingDate` 2014 and `hasMap`.
- Its `address` is a `PostalAddress` with locality Lajpat Nagar 1, region Delhi, postal code 110024 and country IN.
- There is **no `aggregateRating`**.
- Inner pages have a `BreadcrumbList`.
- The 11 treatment pages have a `Service` whose `provider` points to the Dentist `@id`.
- `FAQPage` appears on home (6), contact (8) and each treatment page.
- No placeholder review text appears in structured data.

## 7. Screenshots (`verification/screenshots/`)

54 full-page shots (18 pages × 375 / 768 / 1440), plus:
- `home-375-first-viewport.png`
- `logo-animation-frames.png` (ring at 150 ms and 500 ms, badge in at 900 ms, settled at 1400 ms)
- `nojs-results-375.png`

The script fails on horizontal overflow. It also measures the mobile action bar against the form's submit button: the button ends at 360 px and the bar starts at 594 px. The bar also slides away while a field has focus.

Note: full-page captures draw `position: fixed` elements once at their viewport position, so the 375 px shots show the bottom bar partway down the page. On a phone it sits at the bottom of the screen.

Looking at the shots found these problems, all fixed:
- `/about/` overflowed 148 px at 375: `aspect-ratio` set a minimum width on grid items.
- Error summary and confirmation boxes were visible before submit: CSS `display` overrode `[hidden]`.
- Before/after placeholder captions overlapped each other.
- No phone number in the header at 768 px.

## 8. Form tests (`verification/form.log`, 27 of 27 pass)

- **Empty submit:** name, mobile and consent errors appear, each linked with `aria-describedby`, `aria-invalid` is set, focus moves to the first error, and the summary lists 3 linked errors.
- **Mobile number:** `12345` and `5876543210` are rejected. `98765 43210`, `+91 98765 43210`, `+919876543210` and `09876543210` are accepted.
- **Dates:** Sunday 25 Oct 2026 is rejected with *"Sorry, we are closed on Sundays. Please choose a day from Monday to Saturday."* (the wording comes from `clinic.ts`). A past date is rejected, and Monday is accepted.
- **WhatsApp:**
  - The send opens `wa.me/918178729394`, which WhatsApp redirects to `api.whatsapp.com/send?phone=918178729394`.
  - With input containing `&`, `#`, `%`, `?` and newlines, the text is fully percent-encoded and every detail survives the round trip.
  - The confirmation state then shows.
- **`FORM_ENDPOINT` path** (simulated by setting the endpoint and intercepting the request): a POST is sent with the form data, and the confirmation state is shown and focused.
- **No JS:**
  - The form `action` is `mailto:` and the 3 `required` attributes give native validation.
  - The WhatsApp button is hidden (it needs JS) and "Send by email" is shown.
  - The `<noscript>` block shows the email address and both phone numbers.
  - The action bar still works.
- `?treatment=dental-implants` preselects Dental Implants.

## 9. Independent review

A separate general-purpose agent that had not seen the build was used.

**Phase 1:** it was given only `home-375-first-viewport.png`. It answered:
> 1. "A dental clinic, Shine Dental Care & Implant Centre: everything from check-ups and fillings to dental implants and full mouth rehabilitation."
> 2. "Lajpat Nagar 1, New Delhi. It has been there since 2014."
> 3. "Tap the big blue 'Book an appointment' button. A bottom bar also offers Call, WhatsApp and Directions."

Its weak points: no phone number as text, no trust signal above the fold, the logo shown twice on the phone screen, and unclear whether booking works while the clinic is closed. **Fixed:**
- On phones the logo animation now plays on the header badge; the hero badge shows from 768 px.
- The phone number and "4.9 on Google" link sit in the first screen.
- A new line reads "Send a booking request any time. We confirm during clinic hours."

**Phase 2:** it got all screenshots plus the four standards and reported 24 findings. It confirmed that facts, fonts and colours are consistent on every page. What happened to each finding:

| Finding | Action |
|---|---|
| Phones: no phone/Book on first screen of inner pages | **Fixed.** A "Book" button is in the mobile header on every page. "Call" is in the bottom bar on every page. Contact shows both numbers under the heading. |
| Contact buries details on phones | **Fixed.** Both numbers and a "Use the booking form" link are in the first screen. |
| Email breaks mid-word | **Fixed.** It breaks only at "@" (footer and Contact, all widths). |
| Breadcrumb orphan "/", "I- / 9" split, filter placeholder truncated | **Fixed.** |
| Before/after captions at different heights | **Fixed.** Both are top-aligned. |
| Footer divider wider than content; "Privacy notice" twice and misaligned | **Fixed.** |
| "Mon to Sat" wraps; chips wrap to 4 rows | **Fixed.** No wrap; chips scroll in one row on phones. |
| About is a wall of placeholder boxes on phones | **Fixed.** Team cards are two-up on phones; the story image is 4:3. |
| Identical consultant briefs; assistant brief not a portrait; founder in 3 near-identical briefs; "operatory" jargon | **Fixed.** Briefs rewritten. |
| Pediatric FAQ "Do you treat children?" redundant | **Fixed.** Replaced with "What happens at my child's first visit?" (in dentist sign-off list). |
| Mouth Ulcers labelled "Treatment" | **Fixed.** The eyebrow now reads "Diagnosis and treatment". |
| 4.9 rating with no reviews or link | **Partly.** The rating is the owner's real Google figure and links to the Google profile. The link is now underlined, labelled "see reviews", and also in the hero. Review count and real reviews are in CONTENT-TODO (#5). |
| "Real results from real patients" over empty placeholders | **Kept, flagged.** The prompt sets this intro verbatim, and every card says photos are to be added with consent. It becomes true when cases are added (CONTENT-TODO #4). |
| Outcome or flowery lines in treatment cards, About copy, the "Your Smile Matters Most!" sign-off, CTA title in Title Case, "Fill out the form" CTA intro | **Kept, flagged.** All of these are the master prompt's corrected copy, given verbatim, and none uses a banned word (check:facts passes). CONTENT-TODO lists the originals already removed. |
| Code-bracket icon for Orthodontics; reused icons | **Kept, flagged.** The prompt restricts icons to 8 Lucide names for 11 treatments, and `braces` is on that list. A custom icon set is listed as a brand gap. |
| "Pediatric" vs British spelling | **Kept.** The prompt fixes the treatment name as "Pediatric Dentistry". |
| Gradient inside the logo | **Kept.** The badge is the supplied mark (the background gradient is masked away; the inner art is the logo itself). A vector logo is in CONTENT-TODO. |
| Logo animation might slow the first screen | **Checked.** Pure CSS; LCP is a text paragraph at 1.58 s; TBT 0 ms. |
| Logo twice on the home screen | **Fixed on phones**, as above. On desktop it's kept: the prompt asks for the animation beside the headline. |
| Founder credentials missing | **Content.** It is CONTENT-TODO #1. |
| FAQ in a narrow centred column | **Kept.** The design system caps text columns at 720 px for readability. |

## Logo animation and media

- `logo-animation-frames.png`:
  - the ring (Shine Blue) draws clockwise from 12 o'clock over 0.8 s;
  - the badge fades and scales 0.96 → 1 from 0.75 s to 1.25 s;
  - total under 1.5 s.
- First page view: `html.logo-play`. Next page in the same session: class absent, so it doesn't replay. With `prefers-reduced-motion: reduce`: animation `none`, opacity 1. Without JS: static badge.
- `public/media/logo-animation-720p.webm`: 269 KB, VP9, 1280×720, 4.0 s, no audio track.
- `public/media/logo-animation-720p.mp4`: 350 KB, H.264, 1280×720, 4.0 s, no audio track.
- `grep -r logo-animation-720p src dist` finds no page referencing either file.
