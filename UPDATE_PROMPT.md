# Update 03: Home community and payments section

Make **only** this change. Replace `/design` with the new `/design` folder first. Then rebuild the section marked `<!-- PAYMENTS -->` in `Main.dc.html`.

**Left side.** Put back the community text, exactly:
- Eyebrow: **OUR COMMUNITY**
- Heading: **Better AI. Fair pay for the people behind it.**
- Text: **Every contributor is paid directly for their work. Their language becomes their income.**
- Outline button: **Become a contributor**, linking to `/platform`

Remove the 3 check-mark lines.

**Right side.** This is now an **information card, not a selection UI**. Remove the "Your earnings / [Amount]" text, the radio circles, the selected border and the "Withdraw" bar.

The card has a light mint gradient background and a thin border. It shows the small title **CHOOSE HOW TO GET PAID**, then 3 plain rows with a divider between them:

| Icon | Title | Line |
|---|---|---|
| Green circle with ₮ | USDT | Stablecoin, sent to your wallet |
| `/images/brand/logo-mark.png` | TMN Coin | Our own token |
| Dark circle with bank icon | Fiat currency | Bank transfer in your local currency |

Remove `[Amount]` from `TODO.md`. Check at 375 and 1440px.

## Also: remove "Trusted by"

Delete the whole "TRUSTED BY" section (the client logo strip) from Home. Then remove the 5 client logo files from `ASSETS.md` and from `TODO.md`.
