# Kobbin website: handoff

This site was built from *Kobobin: Business concept* (13 Dec 2026). The company was then renamed **Kobbin** at your request, so the site uses Kobbin throughout. The concept's name, domain and LinkedIn checks were for "Kobobin", so the checks below for Kobbin are new or still to do. A trademark search for "Kobbin" has not been done. The items below each need a real fact, a decision or a check before the site goes live or before you apply to AWS Activate.

## 1. Must confirm before publishing

Change these in `src/config.json`, then run `node build.mjs`.

| Item | Current value | Why it matters |
|---|---|---|
| **Domain** | `kobbin.site` | A registrar check on 13 Dec 2026 showed it **available** at US$1.98 for the first year. It has **not been bought**. Buy it, or give me the domain you will use. It should match the email on your AWS application. |
| **Business email** | `hello@kobbin.site` | A working value only. It must be a real mailbox on that domain. |
| **Founders** | Williams Loveday, Founder & CEO | You named the founder; the title "Founder & CEO" is my default, so correct it if needed. The name appears on the home page, About (`#team`), the footer and the structured data. A LinkedIn URL, photo and short bio are optional; add them in `src/config.json`. |
| **Company LinkedIn** | none | Not checked for the new name. Possible URLs are `linkedin.com/company/kobbin` or `kobbin-ng`. Add the URL once the page exists. |
| **Legal entity and country** | none | These are shown once provided. Until a country is set, the Terms have no governing-law clause. |

## 2. Decisions and checks

- **Payments (most important).** Instant payouts need a licensed payment partner. The site says plainly that none has been chosen and that no money moves today. The wallet, bank and airtime options depend on what that partner supports.
- **Permits.** The site says state agency rules haven't been checked. Examples are LAWMA in Lagos and AEPB in Abuja. Check them before placing a machine.
- **Personal data.** Phone numbers, payout records and item images are personal or sensitive data. The site promises a review under the Nigeria Data Protection Act 2023 before the first pilot.
- **Prices and payout rates.** The concept marks its business model as assumptions, and the site says **prices are not set**. Four partner options are shown:
  - host a machine (terms agreed per site)
  - buy or lease machines (plus a monthly software and maintenance fee)
  - sponsor machines
  - screen advertising, marked *Roadmap*

  The demo uses **sample** payout rates: ₦5 per clear PET bottle, ₦3 per coloured PET bottle and ₦8 per can. It also has a sample daily limit of ₦300. Each is labelled as sample data on screen.
- **AWS status.** The concept's six services are all marked *Proposed*:
  - Rekognition Custom Labels
  - IoT Core
  - Lambda
  - DynamoDB
  - S3
  - API Gateway

  I added three more, also *Proposed*:
  - Cognito (sign-in and roles)
  - KMS (encryption keys)
  - CloudWatch + CloudTrail (monitoring and audit)

  The Technology page also lists open questions. One is where recognition runs when a machine is offline. Another is that Custom Labels is billed while a model is running. Make your Activate application match this list, or tell me what to change.
- **Commitments not in the concept.** These are labelled on the site as design commitments. Confirm you are happy to stand behind them:
  - the camera looks only into the intake chamber, not at people
  - Kobbin won't hold users' money itself
  - sponsors and hosts see totals, never individual users
  - unreadable brands are counted as unbranded
- **Sachet-water bags** are shown as *Roadmap* everywhere, matching the concept's "later". The demo machine returns them with that reason.
- **Machine cost** is unknown, and the site says so. Get quotes from local fabricators and importers.
- **Legal review.** Have a lawyer review the Privacy Policy and the Terms.
- **Vercel domains.** Add both `www.` and the bare domain, and confirm that both certificates are issued.

## 3. Content choices made for accuracy

**Figures used.** Each was checked against the linked page on 13 Dec 2026:

- **4.7 million tons** of plastic waste a year in Nigeria, attributed to the World Bank by Packaging Insights (18 Oct 2024). The same article reports **25 reverse vending machines** installed in Abuja under a government-backed scheme. The About page mentions this without naming the operator.
- **₦250/kg** paid to some scavengers for PET, and **₦500–600/kg** charged by large suppliers to recyclers (Nairametrics, 11 Jul 2025).
- **13,000 tonnes a day** of waste in Lagos (LAWMA), and recyclers saying **about 10%** is recycled. This is from BusinessDay, **3 Jul 2018**, and the site says the figures were reported in 2018.
- **70% growth to 3.47 million tonnes by 2030** for the plastic recycling sector (TechnoServe blog, 11 Mar 2026).

**Not used:**

- The TechnoServe PET white paper figures: 500,000 tonnes a year, 40–50% collected and 20–25% recycled. The PDF is too large for an automated check.
- Competitor names: Ecobarter, Wecyclers, RecyclePoints and Scrapays. The comparison table compares ways of working instead: hand collection paid by weight, points programmes and public drop-off bins.

**The concept's own estimate.** "700–900 bottles ≈ 15–20 kg" is shown as *our own estimate, not a sourced figure*.

**The demo** says on screen that everything in it is fictional:

- seven fictional machines, at types of site rather than named places
- three fictional brands: Lagoonfresh, Palmcrest and Sunridge
- recognition results that are pre-set, with no camera or AI
- no payment provider and no money moving; receipt codes have no value

## 4. Consistency across pages

Every page and all the metadata read from `config.json`. These facts are the same everywhere:

- Kobbin · www.kobbin.site · hello@kobbin.site
- founded 2026 · product in development · no machines installed · first market Nigeria
- AWS services proposed only · prices and payout rates not set

The build fails if it finds a broken internal link, a missing anchor, more than one `<h1>` on a page, or placeholder text.
