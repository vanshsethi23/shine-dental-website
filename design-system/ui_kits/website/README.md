# UI kit — Shine Dental clinic website

A click-through recreation of the clinic's marketing site, composed entirely from the components in
`components/`. **This is a new design, not a recreation of an existing site** — no site export,
codebase or Figma file was supplied, only the brand pack and the clinic's service copy.

## Screens

| File | Screen |
| --- | --- |
| `HomeScreen.jsx` | Hero, trust row, six treatments, about band with stats, patient questions, booking band |
| `TreatmentsScreen.jsx` | All eleven treatments with a live filter |
| `TreatmentDetailScreen.jsx` | One treatment: copy, at-a-glance card, numbered visit sequence, related treatments |
| `AboutScreen.jsx` | Dr Sethi, inside the clinic, testimonial placeholders |
| `ContactScreen.jsx` | Appointment form with validation and a confirmation state |

`data.js` holds the eleven treatments (copy verbatim from the clinic) and the clinic details.

## Interactions

Header nav switches screens; treatment cards open the detail screen; the treatments filter is live;
the appointment form validates name and mobile number and shows a confirmation state.

## Placeholders to replace

- Every `MediaPlaceholder` — no photography was supplied. Captions state the shot needed.
- Phone number, address and clinic hours are invented placeholders.
- Consultation fee, visit counts and chair times are marked "to be confirmed".
- Testimonials are labelled placeholders; this brand does not write its own reviews.
