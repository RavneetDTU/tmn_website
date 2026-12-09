# TranslateMe Network website

Marketing site for TranslateMe Network. Static Astro build from the design files in `/design`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:4321.

## Build

```bash
npm run build
npm run preview
```

Output is in `dist/`. Deploy that folder as a static site on Cloudflare Pages, Vercel, or Netlify.

`/data-catalog` redirects to `/data-api#catalog`. Dataset cards come from `src/data/catalog.json`. Plan prices come from `src/data/pricing.json`.

## Environment

Copy `.env.example` to `.env` if you want a local value:

```
PUBLIC_CONTACT_ENDPOINT=
PUBLIC_APP_DOWNLOAD_URL=
```

The contact form on `/data-api#contact` POSTs JSON to this URL:

```json
{
  "fullName": "",
  "workEmail": "",
  "company": "",
  "interest": "",
  "message": ""
}
```

If the variable is empty, the form shows an error and does not send. There is no backend in this repo.

`PUBLIC_APP_DOWNLOAD_URL` is the Play Store link for "Download the app" on `/platform`. If it is empty, those buttons go to `/data-api#contact`.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/platform` | Platform |
| `/ai-agents` | Native AI Agents |
| `/data-catalog` | Redirects to `/data-api#catalog` |
| `/data-api` | Data & API |
| `/about` | About & Team |
| `/trust` | Trust & Security |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Service |

## Images

File names and sizes are in `ASSETS.md`. Place files in `public/` at those paths. Missing files show a tinted placeholder. Open items are listed in `TODO.md`.
