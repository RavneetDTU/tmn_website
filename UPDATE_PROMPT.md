# Update 07: Trust page with full legal centre

**Goal:** finish `/trust`. Remove all placeholders, add a "Connected services" section (Google + WhatsApp), and add all policies and terms. These pages will be submitted to Google (OAuth verification) and Meta (WhatsApp Cloud API app review), so the text must be public, crawlable and exact.

Make **only** these changes. Ask me before you change anything else.

## Setup

1. Replace `/design` with the folder in this update. The page is `design/Trust.dc.html`.
2. Copy `src/data/legal.json` into the project. It holds all legal text: 6 documents, each with `id`, `tab`, `title`, `intro` and `sections` (`h` + `items`). **Use this file as the only source of legal text.** Do not retype it.

## /trust sections, top to bottom

Copy all other text exactly from `design/Trust.dc.html`.

1. **Hero:** unchanged.
2. **4 pillars:** updated text (no placeholders).
3. **The life of a voice recording:** 5 steps, updated text (TLS 1.2+, AES-256, 90 days / 30 days).
4. **Connected services (new):** light mint band, 2 white cards side by side:
   - Google APIs: Sign in with Google · Google Calendar
   - Meta · WhatsApp Cloud API: WhatsApp Business Platform
   - Each card: a dark green rounded icon box, 3 label rows (WE ACCESS / WHY / NEVER or YOU), and a link. The links go to `/trust#google-api` and `/trust#whatsapp` and open that tab.
   - Under the cards: the Google Limited Use sentence, exactly as in the design.
   - **Do not use Google, WhatsApp or Meta logos.** Use the line icons from the design.
5. **Security controls + Your rights under POPIA:** updated. The contact box shows "TranslateMe Network" and `support@translateme.network` as a `mailto:` link.
6. **Legal centre (`id="legal"`):** eyebrow "LEGAL", heading "Policies and terms", "Last updated: 10 December 2026", then a row of 6 pill tabs and one document panel.
   - Tabs (from `legal.json`): Privacy Policy · Terms of Service · Google API Data · WhatsApp & Meta · Contributor Terms · Data Deletion.
   - Panel: left column (mint gradient) with the title, intro and the support email. Right column with the numbered sections and bullet lists.
   - **Render all 6 documents in the HTML** (each in an `<article id="{id}">`). Show one at a time with a small script. Without JavaScript, all 6 must still be readable, one after another.
   - Deep links: `/trust#privacy`, `#terms`, `#google-api`, `#whatsapp`, `#contributors`, `#data-deletion` open the right tab and scroll to the panel.
   - Use proper tab accessibility: `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, arrow keys.
7. **Contact strip:** "Privacy, security or support questions? Write to support@translateme.network" (`mailto:`) + "Request our security pack" → `/data-api#contact`.

## Standalone legal pages (new, required for Google and Meta)

Google and Meta need a direct URL for each document. Create these 3 pages. Each one renders the matching document from `legal.json` as a simple, readable page (header, title, last updated, intro, sections, footer). No tabs.

| URL | Document `id` | Used for |
|---|---|---|
| `/privacy` | `privacy` + `google-api` + `whatsapp` (in that order, on one page) | Privacy policy URL for Google OAuth consent screen and Meta app settings |
| `/terms` | `terms` + `contributors` | Terms of service URL for Google and Meta |
| `/data-deletion` | `data-deletion` | Meta "Data deletion instructions URL" |

Rules for these pages:
- Plain HTML, no login, no redirect, no cookie wall. They must load with JavaScript turned off.
- Add them to `sitemap.xml`. Do not block them in `robots.txt`.
- Each page has `<link rel="canonical">` to itself.

## Footer (all pages)

- LEGAL column: Trust & Security · Privacy Policy (`/privacy`) · Terms of Service (`/terms`) · Google API Data (`/trust#google-api`) · WhatsApp & Meta (`/trust#whatsapp`) · Contributor Terms (`/trust#contributors`) · Data Deletion (`/data-deletion`).
- Replace the bottom line placeholder with `support@translateme.network` as a `mailto:` link.

## Check before you finish

- Search the whole project for `[`, `TODO`, `your-domain`, `lorem` and `placeholder` in visible text. There must be none.
- `/privacy`, `/terms` and `/data-deletion` return HTTP 200 and show the full text with JavaScript off.
- The homepage links to `/privacy` (in the footer).
- All emails on the site are `support@translateme.network`.
