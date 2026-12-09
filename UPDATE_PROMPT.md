# Update 04: merge Data Catalog + Data API & Pricing into one "Data & API" page

**Goal:** the site has two pages, `/data-catalog` and `/data-api`. Merge them into **one page at `/data-api`** called **"Data & API"**, with a new data catalog built from `src/data/catalog.json`.

Make only the changes in this file. Ask me before you change anything else.

**Setup**
1. Replace your `/design` folder with the one in this update. `Api.dc.html` is gone. The merged page is now `design/DataCatalog.dc.html`.
2. Copy `src/data/catalog.json` into the project. It **replaces** `src/data/datasets.json`, so delete the old file.

---

## 1. Routes and navigation

| Old | New |
|---|---|
| `/data-catalog` | **301 redirect** to `/data-api#catalog` |
| `/data-api` | The merged "Data & API" page |

**Header:** replace the two links "Data Catalog" and "Data API & Pricing" with **one** link, **"Data & API"** → `/data-api`. The header now has 6 links: Home, Platform, Native AI Agents, Data & API, About, Trust & Security. "Talk to us" goes to `/data-api#contact`.

**Footer:**
- Pricing → `/data-api#pricing`
- Data Catalog → `/data-api#catalog`
- Data API → `/data-api#api`

**Other pages:**
- All "Book a demo", "Talk to sales" and "Request…" buttons → `/data-api#contact`
- Home "Explore Data Catalog" → `/data-api#catalog`
- Home "Explore Data API" → `/data-api#api`
- AI Agents "See pricing" → `/data-api#pricing`

Search the whole codebase for `/data-catalog` and fix every link.

## 2. Page structure (top to bottom)

Copy all text exactly from `design/DataCatalog.dc.html`.

1. **Hero:** the eyebrow "DATA & API", the heading "Language data and models, ready to use.", the sub-text, and 2 buttons: "Browse the catalog" → `#catalog` and "Get API access" → `#contact`.
2. **Stats row:** 41 languages · 4 data types · 154 datasets · 4 regions. Read these numbers from `catalog.json → summary`. Do not hard-code them.
3. **Data catalog** (`id="catalog"`), described in section 3 below.
4. **"Need conversational speech?"** call-to-action box, with a "Request custom data" button → `#contact`.
5. **API** (`id="api"`): **rebuilt.** See section 4 below.
6. **Pricing** (`id="pricing"`): **rebuilt with fixed prices.** See section 5 below.
7. **Contact form** (`id="contact"`): move it from the old page. Change the line to "Tell us what you need. We reply within 1 business day." (no brackets).

Remove the old "Off-the-shelf datasets / Custom data / Models via API" 3-card row. The catalog and the call-to-action now do that job.

## 3. The data catalog (the main work)

### Data model: `catalog.json`
- `dataTypes`: the 4 types, each with `id`, `label`, `unit` and `color`:
  - read speech (hours)
  - spontaneous speech (hours)
  - monolingual text (words)
  - parallel text (sentence pairs)
- `regions`: 4 regions, in display order.
- `languages`: 41 languages. Each has a `region`, text sizes (`words`, `tokens`, `pairs`) and speech hours (`readHours`, `spontaneousHours`). `spontaneousHours` is `null` for 10 languages.
- `datasets`: **154 ready-made cards.** Each has `id`, `language`, `languageSlug`, `region`, `type`, `title`, `amount` and `detail`. Render cards from this list.

**Rules:**
- **Never show data sources** (corpus names, organisations or licences) anywhere.
- **Never show a dataset with 0 data.** These are already removed from `datasets`. Do not add them back.
- There is **no** "dual-channel conversational" type. Do not add it.
- Show amounts exactly as written in the JSON. They are single, definite figures, for example "120M words", "6M pairs", "660 hours", "15 hours". **Never** show ranges, "+", "~" or "Under".

### Filters, in this order

**Step 1: "1. DATA TYPE"** is a row of toggle buttons:
- All data · Read speech · Spontaneous speech · Monolingual text · Parallel text
- Each button shows a live count for the current language choice. For example, with Zulu selected: All 4, Read 1, Spontaneous 1, Monolingual 1, Parallel 1.
- One button is active at a time: dark fill and white text. Use `aria-pressed`.

**Step 2: "2. LANGUAGE"** is a `<select>`:
- The first option is "All 41 languages".
- Then the languages, grouped with `<optgroup>` by region in `regions` order: Southern Africa (14), East & Central Africa (10), West Africa & the Horn (9), Under-served EU (8).
- It must have a visible or screen-reader label "Language".

**Next to the select:**
- the live result count, "N datasets"
- a "Clear filters" link, shown only when a filter is active

**Behaviour**
- Filters combine: type AND language.
- Keep the filters in the URL so links can be shared, for example `/data-api?type=read-speech&lang=zulu#catalog`. Read them on page load.
- Show **12 cards** at first. A "Show more (N left)" button adds 12 more. Reset to 12 when a filter changes.
- **Empty state:** "No datasets match. Try another data type or language."
- **Default order:** language order from `languages`. Within each language: read speech, spontaneous speech, monolingual text, parallel text.

### Card design (match the design file)
- White card with hairline grid borders, like the Karya catalogue. 3 columns on desktop, 2 on tablet, 1 on mobile.
- From top to bottom:
  - a small coloured dot + the TYPE LABEL in capitals (colour from `dataTypes[].color`)
  - the title (serif, 27px)
  - the **amount** (serif, 34px)
  - the `detail` line (grey)
  - a divider
  - the region on the left, and a "Request a sample ↗" link on the right
- The "Request a sample" link goes to `#contact`. It also pre-fills the contact form: set the "I'm interested in" field to "Datasets", and put the dataset title in the message box (for example "Sample request: Zulu Read Speech").

### No-JS and SEO
- Without JS, render the cards server-side with the default view: the first 12, plus a link to see all. Or render all of them in a `<noscript>` list.
- Page title: "Data & API · TranslateMe".
- Meta description: "Speech and text datasets in 41 African and European languages, plus translation and LLM APIs."

## 4. API section (rebuilt)

- **Remove** the "ONE SIMPLE API" eyebrow, the "EXAMPLE REQUEST" / "RESPONSE" code block, and every "[confirm]".
- **Top row:** the heading "Start in minutes" on the left, and a dark button **"Request access to APIs and docs"** → `#contact` on the right.
- **Below it, 3 equal cards:**

| Endpoint (monospace, mint-ink) | Line |
|---|---|
| `/translate` | Text translation between African languages and English |
| `/chat` | Our fine-tuned LLM, in local languages |
| `/speech` | Speech-to-text and text-to-speech |

## 5. Pricing (fixed prices, USD)

Put these values in `src/data/pricing.json` and render from it. **No placeholders, no "[Price]", no "[X]".**

- **Heading:** "Simple plans for AI agents"
- **Sub-line:** "All prices in USD. Extra call minutes $0.08 each."

| Plan | Price | For | Includes |
|---|---|---|---|
| Starter | $39 /month | For one location or a small team | 500 call minutes · 5,000 chat messages · 1 channel · 2 languages |
| Growth ("Most popular", highlighted) | $225 /month | For growing businesses | 2,000 call minutes · 20,000 chat messages · Phone, WhatsApp and web · 5 languages · WhatsApp marketing |
| Scale | $450 /month | For busy teams and call centres | 4,000 call minutes · 50,000 chat messages · Phone, WhatsApp and web · 10 languages · CRM and booking integrations |

Every plan button says "Get started" and goes to `#contact`. It also pre-fills the form with "Native AI agents" and the plan name.

**Below the plans is a row of 3 strips:**
- **Enterprise:** "10,000+ call minutes a month", **$0.07 / minute**
- **Model API:** "Pay as you go · up to 500 characters per request", **$6 / 1K requests**
- **Datasets & custom data:** "Priced by language, type and size", "Get a quote ↗" → `#contact`

## 6. Check

- Make sure the page has no `[` brackets, "[confirm]", ranges or "+" figures anywhere.
- Test every filter combination: all types × "All" and 3 sample languages (Zulu, Ndau, Croatian). Ndau must show only 3 datasets, because it has no spontaneous speech.
- Check at 375, 768, 1024 and 1440px.
- Check that every old link and the `/data-catalog` redirect work.
- Update `TODO.md` and `README.md`, then send me a short summary.
