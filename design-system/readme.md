# Shine Dental Care &amp; Implant Centre — Design System

> Your Smile is Our Passion

A single-clinic dental practice in New Delhi, established 2014 by Dr Yogesh Sethi. It positions
itself as a one-stop destination for comprehensive dental care — general dentistry through to
implants and full-mouth rehabilitation — serving local patients as well as people travelling from
elsewhere in India and abroad. The brand voice is warm and reassuring rather than clinical-cold,
and the promise is repeated in the mark itself: *Your Smile, Our Passion.*

This system exists so that anyone producing something for the clinic — a web page, an appointment
card, a Diwali post, a consent form — starts from the same colours, type and tone instead of
re-deciding them.

## What this system was built from

Everything here derives from three files supplied by the client. There was **no codebase, no Figma
file and no live site export**, so no product UI was reverse-engineered; the website UI kit in this
project is an original build applying the brand pack to the clinic's real service copy.

| Source | Path | What was taken from it |
| --- | --- | --- |
| Logo badge (JPEG, 500×500) | `uploads/shine-clinic-logo.png` | The mark, the palette, the tagline lockup |
| Colour sheet | `uploads/shine-brand colors.png` | Six named colours with hex/RGB/Pantone, contrast ratios, one retirement |
| Typography sheet | `uploads/shine-typography.png` | Two families, seven type roles with exact sizes, tracking, line-heights, and the rules |
| Service copy | Client brief (in chat) | The eleven treatment names and their verbatim descriptions |

Two things the sources tell us to *undo*, both carried forward as rules here:

1. **The green→blue gradient is not brand.** The logo was exported onto a design-tool canvas.
   `--retired-export-gradient` is recorded only so it can be recognised and refused.
2. **Yellow samples dirty in the JPEG** (`#F0FB26`). The standard is Pantone Yellow C → `#FFF200`.

## Index

| File | What's in it |
| --- | --- |
| `styles.css` | The one stylesheet consumers link. `@import` list only. |
| `tokens/` | `fonts` `colors` `typography` `spacing` `radius` `elevation` `motion` `base` |
| `guidelines/` | Foundation specimen cards (Colors, Type, Spacing, Brand groups) |
| `components/` | 23 components — full list below |
| `templates/clinic-page/` | Starting-point template: full clinic marketing page |
| `ui_kits/website/` | Clinic marketing site — Home, Treatments, Treatment detail, About, Contact |
| `assets/` | `logo-badge.png` (transparency-masked), `logo-badge-original.png` (as supplied) |
| `SKILL.md` | Agent-skill wrapper so this folder works inside Claude Code |
| `thumbnail.html` | Homepage tile for this design system |

---

## Components

**core** — Button, IconButton, Link, Field, Input, Textarea, Select, Checkbox, Radio, Switch
**surfaces** — Card, TreatmentCard, Badge, Eyebrow, SectionHeading, Stat, Accordion, Divider
**site** — Logo, Icon, MediaPlaceholder, SiteHeader, SiteFooter, Hero, Testimonial, CTABand

`TreatmentCard`, `MediaPlaceholder` and `CTABand` are brand-specific: TreatmentCard encodes the
treatment-blurb copy shape, MediaPlaceholder stands in for the photography that was never supplied,
CTABand is the single blue booking band allowed per page. Each component directory holds
`<Name>.jsx`, `<Name>.d.ts` and `<Name>.prompt.md`, plus one specimen card.

---

## Content fundamentals

**Person.** Second person to the patient, first-person plural for the clinic. "**Our** skilled team
ensures durable, natural-looking solutions for **your** confident, healthy grin." Never "the
patient", never "one".

**Structure of a treatment blurb.** One or two sentences, always in the same shape: *benefit verb →
what it is → the outcome you get.* "Experience pain relief and preserve your natural tooth with our
precise Root Canal Treatment, ensuring lasting oral health and comfort." The outcome clause is
non-negotiable; a description that stops at the procedure is unfinished.

**Openings are imperatives with a promise.** Revitalise. Restore. Rediscover. Straighten. Elevate.
"Revolutionise your smile with Dental Implants." Copy leads with what changes for the reader, not
with the technique.

**Warmth words are allowed; fear words are not.** *Radiant, confident, gentle, comfort, joyfully,
nurturing, painless, smooth.* No decay-and-consequence framing, no urgency pressure, no
before/after shaming.

**Spelling and casing.** British/Indian English throughout: revitalise, personalised, aesthetics,
paediatric, centre. Treatment names are Title Case and stay intact, abbreviation included — "Root
Canal Treatment (RCT)", "Full Mouth Rehabilitation (Dentures)", "Crowns & Bridges". Sentence case
for headings and buttons; all-caps only for eyebrow labels and signage, never below 12px.

**Length.** Body copy runs to 62 characters per line, max. A treatment card is two lines of
description; a treatment page is three short paragraphs and a numbered visit sequence. If a
paragraph needs a fourth sentence it is usually two paragraphs.

**Clinical claims stay plain.** When the copy has to explain a procedure it drops the marketing
register entirely: "An implant is a small titanium post that takes the place of a tooth root. We
place it, let the bone heal around it, then fit the crown on top. Most people need two visits,
about three months apart." Numbers, timeframes and prices are stated flatly and never hedged.

**Emoji: no.** Not on the site, not in posts, not on appointment cards. Warmth comes from the words
and the tooth mark, not from glyph decoration. The one exception in the wild is WhatsApp replies to
patients, which is outside this system.

**Hindi.** Delhi practice, so Devanagari is a first-class script and never a footnote. Set Hindi one
step larger than the Latin beside it. Treatment names may stay in English inside Hindi sentences —
that is how patients say them.

**Words to avoid.** "Cheap", "deal", "offer" (use *fee* and *estimate*), "world-class",
"state-of-the-art", "painless" as a guarantee rather than an aim, and any comparative claim about
other clinics.

---

## Visual foundations

**The idea.** White space reads as cleanliness. Blue reads as trust. Yellow is the smile. That is
the whole system: a lot of white, disciplined blue, and yellow used in tiny doses so it still
registers.

**Colour.** Six values, and the ratio matters more than the list. Roughly 70% white/`--cool-paper`,
25% `--shine-blue` and `--root-navy`, 5% `--signal-yellow`. Blue is for the primary action, the
header, the signage field and one full-bleed band per page. Navy is all long-form text — never pure
black. `--clinical-grey` handles captions, labels and timings and is deliberately legible for older
patients. Yellow never sits under body copy (1.2:1 on white) and never becomes a section
background; it is an underline, a rule under a heading, a star row, a small badge on blue.
Semantic status colours are an addition, not part of the supplied pack.

**Type.** Poppins SemiBold for anything display-sized, Inter Regular for anything you actually read.
The split is functional: Poppins is geometric and beautiful at 40px, tiring at 14px; Inter's taller
x-height carries a post-operative instruction sheet in a waiting room. Never more than two weights
in one piece. **No italics** — geometric sans faces italicise badly and it reads as marketing rather
than medicine; the base stylesheet neutralises `em`/`i`. All-caps below 12px is banned outright.
Numbers — fees, timings, phone numbers — use Inter tabular figures.

**Spacing.** 4px base scale. Marketing sections are 96px apart vertically (64px tight), page inset
24px mobile / 48px desktop, content maxes at 1200px and text columns at 720px. Generosity is the
point: an empty-feeling section is a layout problem, not a reason to add content.

**Backgrounds.** Flat colour only. White is the default; `--cool-paper` alternates bands and fills
cards and form fields; `--shine-blue` or `--root-navy` for one high-contrast band (a CTA or the
footer). **No gradients** — the one in the source files is a retired export artefact. No repeating
patterns, no textures, no noise, no hand-drawn illustration. Full-bleed photography is the only
"busy" background permitted, and only for a hero.

**Imagery.** Real clinic photography: bright, cool-neutral white balance, natural light, mid-to-high
key, nothing warm-filtered or amber. Patients smiling and looking at camera or at the dentist, faces
included — a person, not a mouth. Rooms shot wide and tidy. When a photo carries text, use a navy
scrim (`--overlay-scrim`, 55%) across the full image, not a bottom-edge protection gradient.
No stock-photo close-ups of instruments, no black-and-white, no grain.

**Cards.** White surface, 12px radius, a 1px `--line-soft` border, and `--shadow-2`. Border *and*
a whisper of shadow — not one or the other. On `--cool-paper` sections cards drop the shadow and
keep the border. Inside a card: 24px padding, heading in Poppins Medium at 20px, two lines of Inter
body, and where the card is a link a blue label at the bottom. No coloured left-border accents.

**Corners.** 12px for cards and inputs, 20px for feature panels and hero media, pill for buttons
and badges, full circle for the badge, avatars and step markers. 4/8px for small chrome. Never
mix a pill button into a square-cornered card.

**Borders and lines.** 1px, and one of three blues: `--line-soft` for card edges, `--line` for
inputs and table rules, `--line-strong` for a secondary button or a focused divider. Grey borders
are wrong even at low opacity — the whole neutral axis is blue-tinted.

**Shadows.** Navy-tinted (`rgba(7,48,110,…)`), never black or grey. Four steps: `--shadow-1` hairline
lift, `--shadow-2` cards, `--shadow-3` dropdowns and sticky header once scrolled, `--shadow-4` modals.
Inner shadow appears in exactly one place, `--shadow-inset-field`. Nothing glows.

**Transparency and blur.** Rare. The sticky header is opaque white with a bottom border; it does not
frost. `--glass-blur` exists for one case: a floating "Book an appointment" bar over hero
photography. Scrims over images are solid navy at 55%, not blurred.

**Motion.** 120/180/280ms with `cubic-bezier(.4,0,.2,1)`. Fades and 8px vertical rises only. No
bounce, no spring, no overshoot, no parallax, no auto-playing carousels — an anxious patient does
not need a moving page. Accordions animate height at 180ms. `prefers-reduced-motion` zeroes all of it.

**Hover.** Filled buttons darken to `--shine-blue-hover` (never lighten, never change opacity).
Secondary buttons tint their background to `--blue-tint-1` and keep the border. Cards lift from
`--shadow-2` to `--shadow-3` and keep position. Links darken and gain a full-strength underline.
Icon-only buttons take a `--blue-tint-1` circle. Opacity fades are not a hover state in this brand.

**Press.** `scale(0.985)` plus the darker `--shine-blue-press` fill. 120ms. No ripple.

**Focus.** Always visible: `0 0 0 3px rgba(0,74,173,.28)`, outside the element, never removed. On
blue surfaces the ring switches to yellow — this is the only place yellow is functional rather than
decorative.

**Disabled.** `--action-disabled-bg` fill with `--action-disabled-fg` text, no shadow, no cursor
change beyond `not-allowed`. Never 50% opacity.

**Layout rules.** One sticky element per page — the header, 72px tall, opaque, gaining `--shadow-3`
after 8px of scroll. Phone number and "Book an appointment" are visible without scrolling on every
page. On mobile a fixed bottom call bar is allowed; nothing else floats. Footer is `--root-navy`.
Grids are 12-column desktop, 4-column mobile, 24px gutters; treatment cards run 3-up desktop,
1-up mobile.

---

## Iconography

**There is no icon set in the supplied sources.** The brand pack is a logo, a colour sheet and a
type sheet — no glyph library, no icon font, no SVG sprite, and no product screenshots to harvest
from.

**Substitution (flagged).** This system uses **Lucide** (`https://unpkg.com/lucide-static`) as the
stand-in, chosen for the closest match to the mark's drawing style: 24×24 grid, 2px round-cap
strokes, outline-only, geometric construction — the same line quality as the tooth in the badge.
Icons are stroked `currentColor` at 2px, sized 20px inline / 24px in buttons / 32px in feature
blocks, and never filled, never two-tone, never given their own colour. **This is a substitution and
should be replaced if the clinic has, or commissions, a real set.**

**Rules regardless of set.**
- Outline only, 2px, round caps and joins. An icon must survive being drawn at 20px in navy on white.
- Icons support labels; they do not replace them. The only unlabelled icons permitted are phone,
  WhatsApp, location and the hamburger.
- No emoji. No Unicode dingbats standing in for icons (`✓` `→` `★` included) — a check inside a
  circle uses the `check` glyph, not the character. The one Unicode exception is `₹` in fees, which
  is typography, not an icon.
- No icon inside a coloured circle unless it is a numbered step marker.
- The tooth mark from the badge is the logo, not an icon. Do not extract it, recolour it, or use it
  as a bullet.

**Logo usage.** `assets/logo-badge.png` is the supplied badge with the export gradient masked away
to transparency; `assets/logo-badge-original.png` is the untouched file. Minimum size 44px (below
that the ring lettering fills in). Clear space equal to 25% of the badge diameter on all sides.
Place it on white, `--cool-paper` or `--root-navy` — never on `--shine-blue`, where the ring
disappears, and never on photography without a white circle behind it. Do not add a drop shadow,
do not crop it to a semicircle, do not separate the tooth from the ring.

**Known asset gaps** — see the ask at the end of this document: no vector logo, no photography, no
Hindi wordmark lockup, no icon set, no font binaries.

---

## Intentional additions

Everything below was added because the system needs it to function; none of it appears in the
supplied pack. Replace any of it if the clinic already has a convention.

- **Spacing, radius, elevation and motion scales.** The pack specifies colour and type only.
- **Semantic status colours** (`--status-success`, `--status-caution`, `--status-danger`) for form
  validation and appointment states.
- **Derived blues** — hover/press steps and three tint levels, all interpolated inside the blue
  family so nothing new enters the palette.
- **Component inventory.** With no source component library, this is a standard small-marketing-site
  set (Button, Input, Card, Badge, Accordion, header/footer, …) plus one brand-specific
  component, `TreatmentCard`, which encodes the treatment-blurb copy shape described above, and an
  `Icon` wrapper for the substituted glyph set.
- **The website UI kit** is a new design, not a recreation — there was no existing site to copy.
