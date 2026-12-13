# Kobobin website

A static multi-page site, plus an in-browser demo that runs on fictional machines, fictional brands and sample payout rates. There is no framework and there are no dependencies. The build needs Node 18 or later.

```
npm run build     # writes dist/ and runs QA checks (links, anchors, one h1 per page, no placeholder text)
npm run preview   # serves dist/ at http://localhost:4328 with clean URLs and the 404 page
```

## Where things live

| Path | What |
|---|---|
| `src/config.json` | **All company facts**: name, domain, email, founders, legal name, address and form endpoint. Blank fields are left off the site; nothing is filled in for them. A founder added here appears on the home page, the About page, the footer and the structured data. |
| `src/pages/*.mjs` | One file per route. The published figures and their sources are in `src/pages/shared.mjs`. |
| `src/lib.mjs` | The layout (head, SEO, JSON-LD, header, footer), icons, logo and product visuals. |
| `src/assets/js/model.js` | The fictional machines, items, brands, sample payout rates, daily limit and counts, plus the rules for a drop-off, payouts, fill levels, collection runs and the brand dashboard. No camera or AI runs: each sample item's result is pre-set. |
| `src/assets/js/demo.js` | The `/demo` app, with three views:<ul><li>at the machine (`#/machine`)</li><li>machines and collection (`#/machines`)</li><li>brand dashboard (`#/sponsor`)</li></ul>State is kept in `localStorage`. |
| `src/assets/css/` | `site.css` (the design system) and `demo.css`. |
| `infra/contact-form/` | An optional AWS Lambda + Amazon SES handler for the contact form. |
| `tools/og.html` | The source for `og-image.png` (1200×630). |

## Routes

| Route | Anchors or parameters |
|---|---|
| `/` | `#team` |
| `/product/` | `#item-recognition`, `#sorting`, `#pay-per-item`, `#instant-payout`, `#machine-alerts`, `#brand-dashboard` |
| `/how-it-works/` | |
| `/solutions/` | `#people`, `#hosts`, `#sponsors`, `#recyclers` |
| `/technology/` | |
| `/security/` | |
| `/pricing/` | |
| `/about/` | `#team` |
| `/demo/` | `#/machine`, `#/machines`, `#/sponsor` |
| `/contact/` | `?plan=host`, `buy`, `sponsor`, `advertise`, `recycler` or `other` |
| `/privacy/` | |
| `/terms/` | |
| `404.html` | |

## Deploying

### Vercel

1. Import the repo. `vercel.json` already sets the build command (`node build.mjs`) and the output directory (`dist`), so there is nothing else to configure.
2. Under Project → Settings → Domains, add **both** `www.<domain>` and `<domain>`.
3. Wait until both show a valid certificate.

If your DNS is on Cloudflare, keep these records set to **DNS only** (grey cloud).

### AWS Amplify Hosting

- Build command: `node build.mjs`
- Output directory: `dist`
- Add a 404 rewrite: source `/<*>`, target `/404.html`, type 404.
