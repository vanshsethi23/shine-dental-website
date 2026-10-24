# Five-second test and 60/90-day measurement plan

The site has to earn trust in its first few seconds. This is a simple way for the clinic to check that with real people, and then to measure whether the site brings in calls and bookings.

## Part 1: Five-second test (run with 5 people)

**Who:** 5 people who are not clinic staff and have not seen the site. Mix ages, and include at least one person over 50 and one who mainly uses Hindi.
**Device:** their own phone, not yours.
**Time:** about 3 minutes each.

### Before you start
1. Open the home page on your own phone to check it loads.
2. Send the link to the participant, or type it into their browser, but **do not open it yet**.
3. Say: *"I'm going to show you a website for 5 seconds, then take it away and ask you three quick questions. There are no wrong answers. We are testing the website, not you."*

### The test
1. Ask them to open the link and look at the screen **without scrolling**.
2. Count 5 seconds, then ask them to lock the phone or turn it face down.
3. Ask, and write down their exact words:
   - **Q1. What is this business, and what does it do?**
   - **Q2. Where is it?**
   - **Q3. If you wanted an appointment, how would you get one?**
4. Then ask: **"Did anything look wrong, confusing or untrustworthy?"**

### Scoring sheet

| # | Age band | Q1: What is it? | Q2: Where? | Q3: How to book? | Anything wrong? |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

**A pass for each question:**
- Q1: mentions "dental clinic" or "dentist".
- Q2: mentions Lajpat Nagar (or New Delhi).
- Q3: mentions the "Book an appointment" button, calling, or WhatsApp.

**Target:** at least 4 of 5 people pass all three questions. If 2 or more people miss the same question, tell the web team which question and what they said; that part of the first screen needs to change.

## Part 2: 60 and 90 day measurement plan

### Set up before launch (one-off)
1. **Google Analytics 4:** create a GA4 property, put its Measurement ID in the hosting setting `GA4_ID`, and redeploy. The site then records these events:
   - `click_call`: someone tapped a phone number or Call button
   - `click_whatsapp`: tapped a WhatsApp link
   - `click_directions`: tapped Directions or the address
   - `book_submit`: sent the booking form (to the form service, or by email)
   - `book_whatsapp`: sent the booking form through WhatsApp
   - `click_review`: tapped a Google review link
   In GA4, mark `click_call`, `click_whatsapp`, `book_submit` and `book_whatsapp` as **key events**.
2. **Google Search Console:** add the live domain, verify it, and submit `/sitemap.xml`.
3. **Google Business Profile:** confirm the website link points to the new site.
4. **Baseline:** write down the numbers below for the **month before launch**. For GA4 numbers that did not exist before, the baseline is "no data", and the first month after launch becomes the baseline for the next review.

### What to record

| Measure | Where to find it | Month before launch | Day 0 to 30 | Day 31 to 60 | Day 61 to 90 |
|---|---|---|---|---|---|
| Calls from the website (`click_call`) | GA4, Reports, Engagement, Events | | | | |
| WhatsApp taps (`click_whatsapp`) | GA4, Events | | | | |
| Booking requests (`book_submit` + `book_whatsapp`) | GA4, Events | | | | |
| Directions taps (`click_directions`) | GA4, Events | | | | |
| Search impressions (local search) | Search Console, Performance, filter queries containing "dentist", "dental", "Lajpat Nagar" | | | | |
| Search clicks | Search Console, Performance | | | | |
| Google Business Profile calls | Business Profile, Performance | | | | |
| Google Business Profile direction requests | Business Profile, Performance | | | | |
| Bookings the front desk says came from the website | Ask "How did you find us?" at booking; tally weekly | | | | |

### Reviews at 60 and 90 days
At each review, compare with the month before launch and the previous period:
- **Working:** calls, WhatsApp taps and bookings are rising; search impressions for "dentist Lajpat Nagar" style queries are rising.
- **Look closer:** lots of visits but few `click_call` / `book_*` events. Re-run the five-second test, and check the Contact page on a phone.
- **Fix first:** anything still on the site as a placeholder (photos, reviews, team credentials). Real photographs, real Google reviews and full credentials are what turn visits into bookings.

Write the results in a table like the one above, with a sentence on what changed, and keep it with this file.
