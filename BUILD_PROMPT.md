# Build the TranslateMe Network (TMN) website

You are building the new marketing website for **TranslateMe Network (TMN)**. TMN crowdsources language data from native speakers, cleans it with 9,000+ language experts, and builds LLMs and native AI agents for African languages and industries.

The design is finished. Your job is to turn it into a fast, responsive, production-ready website that matches the design closely.

**Before you write code, read every file in `/design`, then this whole prompt, then `ASSETS.md`.** If something is unclear or you want to change the design, ask first. Do not guess.

---

## 1. Source of truth: the design files

`/design` holds one file per page, plus a shared header and footer. They are HTML files in a small template format. Read them like this:

| In the design file | What it means for you |
|---|---|
| `style="..."` (inline styles) | The exact design: colours, sizes, spacing and layout. Match it. |
| `<dc-import name="Nav" active="home">` | Include the component from `Nav.dc.html`, passing the prop `active="home"`. |
| `<sc-for list="{{items}}" as="item">` | A loop. The data comes from `renderVals()` in the `<script type="text/x-dc">` block at the bottom of the file. |
| `<sc-if value="{{x}}">` | Show this only when `x` is true. |
| `{{something}}` | A value computed in `renderVals()`. |
| `<div data-picture-slot ...>Label</div>` | An image placeholder. Replace it with the real image from `ASSETS.md`, at the same size and aspect ratio. |
| `href="Agents.dc.html"` | A link to another page. Use the routes table below. |
| `href="#contact"` | An anchor on the same page. Keep it. |
| `<script src="./support.js">`, `data-props`, `$preview`, `hint-*` attributes | Design-tool only. Ignore them. |

`canvas.json` lists the pages and their names. You can ignore it.

## 2. Tech stack

- **Astro** (latest stable), as a static site. Plain CSS with CSS variables.
- **No** Tailwind, UI kits or React, unless I approve it. Keep dependencies minimal.
- Use vanilla JavaScript for the two interactive parts: the Data Catalog filters and the Platform app tour.
- Fonts: **Source Serif 4** (headings), **DM Sans** (body) and **JetBrains Mono** (code block on the API page). Self-host them with `@fontsource` or load them from Google Fonts.
- Output must deploy as static files (Cloudflare Pages, Vercel or Netlify).

## 3. Routes

| Design file | Route | Notes |
|---|---|---|
| `Main.dc.html` | `/` | Home |
| `Platform.dc.html` | `/platform` | Has the interactive app tour |
| `Agents.dc.html` | `/ai-agents` | Native AI Agents. `#demo` anchor. |
| `DataCatalog.dc.html` | `/data-catalog` | Has the interactive filters |
| `Api.dc.html` | `/data-api` | Data API & Pricing. Anchors `#api`, `#pricing`, `#contact`. |
| `About.dc.html` | `/about` | About & Team. `#careers` anchor. |
| `Trust.dc.html` | `/trust` | Trust & Security. Anchors `#privacy`, `#terms`. |
| (new) | `/privacy`, `/terms` | Simple text pages in the same style, with placeholder legal text. The "Read the Privacy Policy / Terms" links go here. |
| (new) | `/404` | Simple not-found page in the same style |

Header links (from `Nav.dc.html`): Home, Platform, Native AI Agents, Data Catalog, Data API & Pricing, About, Trust & Security. The "Talk to us" button goes to `/data-api#contact`. Every "Book a demo", "Talk to sales", "Connect with us" and "Request a sample" button also goes to `/data-api#contact`.

## 4. Design tokens

Put these in one `tokens.css`:

```css
--accent: #01dca1;        /* brand mint: header bar, highlights, buttons on light bg */
--accent-ink: #00805C;    /* mint for text on light backgrounds (passes contrast) */
--ink: #0E3A33;           /* main text, dark buttons */
--ink-soft: #3D5752;      /* body text, captions */
--line: #D5DDD9;          /* card borders */
--line-mint: #9BEFD6;
--bg: #FBFAF6;            /* page background */
--tint-1: #E3FAF2;        /* light mint panels */
--tint-2: #CFF7EA;
--tint-3: #E9FBF5;
--container: 1280px;      /* max width, 40px side padding (20px on phones) */
```

Patterns used everywhere. Make these reusable:

- **Hero:** gradient from `--accent` at the top, fading to white (`#01dca1 → #CFF7EA → #FBFAF6`), with large serif headings.
- **Eyebrow label:** a 44×4px mint bar, then UPPERCASE text, 15px, letter-spacing 0.2em, weight 600.
- **Card grids:** hairline 1px borders, square corners, no shadows. Use `repeat(auto-fit, minmax(min(300px, 100%), 1fr))`.
- **Buttons:** primary = `--ink` background with white text; outline = 1.5px `--ink` border. Square corners, 17px, weight 600.
- **Stats row:** big serif number, a 160×4px mint bar, then a label.
- **Timeline:** mint top line with circle markers. The last item is filled mint ("Today").
- **Closing call-to-action band:** a gradient back to mint, a big serif headline, then buttons.

## 5. Components to build

`Layout`, `Header` (with an `active` prop), `Footer`, `Eyebrow`, `Button`, `Section`, `CardGrid`, `StatRow`, `Timeline`, `CtaBand`, `ImageSlot` (shows the image, or a tinted placeholder box at the same aspect ratio if the file is missing).

## 6. Interactions and behaviour

1. **Header:** on screens narrower than about 960px, collapse the links into a hamburger menu that opens and closes with the keyboard too. Show the active page as in the design: underlined and bold.
2. **Data Catalog** (`/data-catalog`):
   - Move the dataset list from the design script into `src/data/datasets.json`.
   - Build Type filters, Language filters, a search box, a live "N Results" count and a "Clear filters" state, all as in the design.
   - Use vanilla JS. The page must still list all datasets with JS turned off.
3. **Platform app tour** (`/platform`):
   - 6 steps: Onboarding, Profile, Test task, Main task, Payments, Support.
   - Move the step content into `src/data/app-steps.json`.
   - Build accessible tabs (`role="tablist"`, arrow keys).
   - The phone image changes with the step (`/images/app/step-*.png`).
4. **Agent demo** (`/ai-agents#demo`): each button plays its MP3 from `/audio/`. Only one plays at a time, and the button shows play or pause.
5. **Contact form** (`/data-api#contact`):
   - Do client-side validation.
   - POST the form as JSON to `import.meta.env.PUBLIC_CONTACT_ENDPOINT`.
   - Show success and error messages.
   - **Do not build a backend.** Leave the endpoint as an environment variable.
6. **Home map:** use `/images/map/world-dots.svg` exactly as in the design. The pins are HTML placed on top of the image with percent positions: India 70.74% / 42.65%, South Africa 55.68% / 79.41%, Mauritius 64.91% / 72.94%.
7. Smooth scrolling for anchor links, with an offset so the header does not cover the heading.

## 7. Content rules (important)

- **Copy all text exactly from the design files.** Do not rewrite it, and do not add marketing copy.
- **Do not invent** numbers, client names, testimonials, certifications or legal claims.
- **Keep every `[bracket]` placeholder visible**, for example `[Price]`, `[X] hours`, `[Client name]` and `[year]`. Also list them all in `TODO.md`, with page and section, so the team can fill them in.
- Do **not** mention crypto, tokens, funding or the acquisition anywhere.

## 8. Images

- File names, sizes and formats are in `ASSETS.md`. Put them in `public/images/...` exactly as listed.
- Use Astro's image tools to serve WebP/AVIF with `width`/`height` and `loading="lazy"`. Load the hero image eagerly.
- Every image needs a useful `alt` text. Mark decorative images with `alt=""`.
- If an image is missing, show the `ImageSlot` placeholder. Do not use stock photos.

## 9. Quality bar

- Responsive from 360px to 1440px+. Check every page at 375, 768, 1024 and 1440.
- Use semantic HTML: one `<h1>` per page and headings in order.
- Text contrast must meet WCAG AA, with visible focus styles and touch targets of 44px or more.
- Lighthouse score of 90 or more on Performance, Accessibility, Best Practices and SEO.
- Each page needs its own `<title>` and meta description, Open Graph tags (`/images/brand/og-image.png`), a favicon, `sitemap.xml` and `robots.txt`.

## 10. Order of work

1. Scaffold Astro, add `tokens.css`, fonts, `Layout`, `Header` and `Footer`.
2. Build the pages one at a time, in this order: Home, Platform, AI Agents, Data Catalog, Data API, About, Trust, then Privacy, Terms and 404. After each page, compare it with its design file section by section.
3. Add the interactions from section 6.
4. Write `TODO.md` (all placeholders and missing images) and a `README.md` (how to run, build and deploy, and the env variables).
5. Give me a short summary of anything you could not match, or anything you changed.
