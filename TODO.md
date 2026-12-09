# Placeholders and missing files

Keep every `[bracket]` placeholder visible until the team fills it in. Missing images render as tinted boxes at the design aspect ratio.

## Copy placeholders

### Every page (footer)
- `[Company address]`
- `[Contact email]`

### Platform (`/platform`)
- `PUBLIC_APP_DOWNLOAD_URL` is empty, so both "Download the app" buttons go to `/data-api#contact` until the Play Store link is set.

### Native AI Agents (`/ai-agents`)
- isiZulu sample: `Sample call · [0:45]`
- Afrikaans sample: `Sample call · [0:52]`
- WhatsApp sample title: `[Language] · Online order on WhatsApp`
- WhatsApp sample caption: `Sample chat · [0:38]`
- Demo audio is missing: `demo-isizulu-booking.mp3`, `demo-afrikaans-clinic.mp3`, `demo-whatsapp-order.mp3`

### About (`/about`)
- Ryan Lloyd bio: `[Two-line story: background and what he leads at TMN.]`
- Stephan Lagesse bio: `[Two-line story: background and what he leads at TMN.]`
- South Africa team (4): `[Name]`, `[Role]`
- India team (4): `[Name]`, `[Role]`
- Advisors (3): `[Advisor name]`, `[Title, organisation]`
- Community faces (6): `[Name]`, `[Language] · [Country]`

### Trust (`/trust`)
- Where data is stored: `[cloud provider]`, `[region, e.g. South Africa]`
- Encrypted upload: `[TLS 1.2+]`
- Stored safely: `[region]`
- Deleted: After `[X] days`
- Encryption standard: `([standard])`
- Training claim: `[confirm]`
- Information officer: `[Name]`, `[privacy@your-domain]`
- Privacy and Terms cards: `Last updated: [date]`
- Security email: `[security@your-domain]`

### Privacy (`/privacy`) and Terms (`/terms`)
- `Last updated: [date]`
- Placeholder legal text throughout, including `[Add the full list.]`, `[Add processors and purposes.]`, `[Add acceptable use.]`, `[Add licence terms.]`, `[Describe how and when contributors are paid.]`

### Links still waiting for a real URL
- Platform: `PUBLIC_APP_DOWNLOAD_URL` (Play Store). Empty for now, so "Download the app" links to `/data-api#contact`.

## Missing images and audio

`public/images/map/coverage.svg` is in the repo for the Home map. `world-dots.svg` is unused on Home. Put the rest at the paths in `ASSETS.md`.

### Brand
- `images/brand/logo.svg` (PNG wordmark is in place: `images/brand/logo.png`)
- `images/brand/logo-mark.svg` (PNG mark is in place: `images/brand/logo-mark.png`)
- `images/brand/og-image.png` (Open Graph tag already points here)

### Home
- (coverage map is in the repo)

### Native AI Agents
- `audio/demo-isizulu-booking.mp3`
- `audio/demo-afrikaans-clinic.mp3`
- `audio/demo-whatsapp-order.mp3`

### About
- `images/founders/ryan-lloyd.jpg`
- `images/founders/stephan-lagesse.jpg`
- `images/founders/ravneet-punia.jpg`
- `images/team/south-africa-1.jpg` … `south-africa-4.jpg`
- `images/team/india-1.jpg` … `india-4.jpg`
- `images/advisors/advisor-1.jpg` … `advisor-3.jpg`
- `images/community/face-1.jpg` … `face-6.jpg`
