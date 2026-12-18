# Affiliate pipeline

Working list of every affiliate program we have seen, where it stands, and whether it fits YourGrowthTools
(SMBs and founders growing across borders). Internal only — not rendered on the site.

How a program goes live on the site:
1. Get approved and copy the personal link from the network dashboard.
2. Paste it into the tool's `affiliateUrl` (in `data/tools.ts` or `data/partner-tools.ts`) and set `status: "approved"`.
3. Every "Visit" button already routes through `/go/[slug]`, so the link is used everywhere at once.

Status: `approved` · `applied` · `to-apply` · `skip` (with reason). Fit: ✅ core · 🟡 adjacent · ❌ off-topic.

## Accounts

| Network | Account | Notes |
|---|---|---|
| PartnerStack | DigiROI / Werrise Digital Ltd | Network application **rejected** (requirements not met). 14 program applications were on hold behind it. |
| Reditus | digiroiio@gmail.com, company "Werrise Digital Ltd (YourGrowthTools)", UK | Opened 2026-12-18. Referral code `werris` (links look like `https://vendor.com/?red=werris`; Sub IDs supported on the Links page). Payment details not added yet. Forms that ask for a phone use +90 535 399 89 99. |
| Dub Partners | — | Not opened yet |
| Impact | — | Not opened yet (most selective; apply once traffic grows) |

## Reditus marketplace (scanned 2026-12-18, 57 programs)

Columns: commission · cookie · avg revenue per account (as shown by Reditus).

### Already on the site (data/partner-tools.ts)

| Program | Commission | Cookie | Avg | Fit | Status |
|---|---|---|---|---|---|
| Joiin | 40–50% for 12 mo (auto-accept) | 90d | $1,080 | ✅ | **approved** — link live |
| Search Atlas | 30% lifetime | 60d | $5,700 | ✅ | applied — no paid ads allowed |
| Algomo | 20–30% for 12–36 mo | 60d | $1,000 | ✅ | **approved** — link live |
| Oneflow | 20% for 12 mo | 60d | €900 | ✅ | applied |
| Woodpecker | 20% lifetime | 30d | $500 | ✅ | **approved** — link live |
| eDesk | 20% for 12 mo | 60d | $519 | ✅ | applied |
| Salesflow | 30% for 12 mo | 60d | $250 | ✅ | applied |
| Snitcher | 15–20% for 12–18 mo | 90d | $240 | ✅ | applied |
| Clonable | 20–25% lifetime | 90d | €175 | ✅ | applied |
| Pricefy | 30% for 12 mo | 60d | $149 | ✅ | applied |
| noCRM (Positive) | 30% for 12 mo | 60d | $130 | ✅ | to-apply — first attempt did not register, retry |
| rapidmail (Positive) | 30% for 12 mo | 90d | €115 | ✅ | applied |
| Signeasy | 25% for 12 mo | 60d | $100 | ✅ | **approved** — link live |
| Geo Targetly | 20% lifetime | 60d | $80 | ✅ | **approved** — link live |

**Not found on the Reditus marketplace:** Miro, Leadpages, Omnimind. The site lists them as `network: "Reditus"` — re-check where their programs live before applying.

### Not on the site yet — candidates to add

| Program | Category | Commission | Cookie | Avg | Fit | Status |
|---|---|---|---|---|---|---|
| N.Rich | ABM / marketing | 15% for 12 mo | 60d | €2,900 | ✅ | on site (2026-12-18) · to-apply |
| Guideflow | Interactive demos | 20% for 12 mo | 60d | $2,000 | ✅ | on site (2026-12-18) · to-apply |
| Insightful | Workforce analytics | 30% for 12 mo | 60d | $1,000 | ✅ | on site (2026-12-18) · to-apply |
| Convert Insights | A/B testing | 20% for 12 mo | 90d | $600 | ✅ | on site (2026-12-18) · to-apply |
| Buzz.ai | AI sales outreach | 25% for 12 mo | 60d | $500 | ✅ | on site (2026-12-18) · to-apply |
| RecruiterPM | Hiring / ATS | 8–10% for 12 mo | 90d | $449 | ✅ | on site (2026-12-18) · to-apply |
| Alli AI | SEO automation | 20% for 12 mo | 60d | $420 | ✅ | on site (2026-12-18) · to-apply |
| Pointerpro | Assessments / lead quizzes | 25% for 12 mo | 90d | $400 | 🟡 | on site (2026-12-18) · to-apply |
| WarmupInbox | Email deliverability | 20% lifetime | 60d | $340 | ✅ | on site (2026-12-18) · to-apply |
| EmailListVerify | Email verification | 15% lifetime | 60d | $300 | ✅ | on site (2026-12-18) · to-apply |
| Mera Work | Productivity | 30% lifetime | 90d | $300 | 🟡 | to-apply |
| Superside | Ad reporting | 30–40% for 12 mo | 60d | $250 | ✅ | to-apply |
| Kosmic AI | Business AI | 20–30% lifetime | 30d | $240 | 🟡 | to-apply |
| SalesTarget.ai | Sales prospecting | 25% for 12 mo | 60d | $200 | ✅ | to-apply |
| FirstQuote.ai | Sales quoting | 35% for 12 mo | 60d | $200 | ✅ | to-apply |
| Compass | Onscreen guidance | 20–35% for 12 mo | 110d | $200 | 🟡 | to-apply |
| Leavo | HR / leave management | 35% for 36 mo–lifetime | 90d | $200 | ✅ | to-apply |
| BabyLoveGrowth.ai | SEO content | 25–35% for 12 mo | 60d | $150 | ✅ | to-apply |
| Page Pulse | Marketing | 30–40% for 12–24 mo | 60d | $149 | ✅ | to-apply |
| Team Pulse | Team productivity | 30–40% for 12–24 mo | 60d | $149 | 🟡 | to-apply |
| Reditus | Affiliate software for SaaS | 30–40% for 24–36 mo | 30d | $120 | 🟡 | to-apply |
| Signitic (Positive) | Email signatures | 30% for 12 mo | 90d | €115 | ✅ | to-apply |
| TextExpander | Productivity | 20% for 12 mo | 60d | $103 | ✅ | to-apply |
| Gixo | Business | 30% for 12 mo | 60d | $100 | 🟡 | check product first |
| Orateur | Business | 30% for 24 mo | 60d | $99 | 🟡 | check product first |
| Expandi | LinkedIn automation | 20–30% for 12 mo | 60d | $99 | ✅ | to-apply |
| TrueReview | Review collection | 20% lifetime | 60d | $75 | ✅ | to-apply |
| Teemyco | Virtual office | 30% for 12 mo | 30d | $75 | 🟡 | to-apply |
| WebinarGeek | Webinars | 20% lifetime | 30d | €75 | ✅ | to-apply |
| RankBolt | Google & AI search visibility | 30% for 36 mo | 60d | $69 | ✅ | to-apply |
| UptimeRobot | Website monitoring | 20% lifetime | 30d | $50 | ✅ | to-apply |
| AltText.ai | SEO alt text | 25% for 12 mo | 60d | $50 | 🟡 | to-apply |
| SEOSpace | SEO | 25% for 12 mo | 60d | $30 | 🟡 | to-apply |
| AuthoredUp | LinkedIn content | 25% for 12 mo | 30d | $25 | 🟡 | to-apply |
| Eurekaa.io | Productivity | 25% for 12 mo | 30d | $25 | 🟡 | check product first |
| Billing Now | Invoicing | 35% for 36 mo–lifetime | 90d | $20 | ✅ | to-apply |
| SocialDesk | Social media | 30% for 24 mo | 60d | $19 | 🟡 | to-apply |
| Simplybook.me | Booking software | 25% for 24 mo | 90d | — | ✅ | to-apply |
| Grape Leads | Lead generation | 25% for 12 mo | 60d | — | ✅ | to-apply |
| Positive User | Marketing | 30% for 12 mo | 90d | — | 🟡 | check product first |
| Audiorista | Audio app builder | 20–35% for 12 mo | 90d | $600 | ❌ | skip — off-topic |
| Charlie Chat | AI for multifamily investors | 20% for 12 mo | 30d | $300 | ❌ | skip — off-topic |
| Moby Tick Trading | Stock trade setups | 20–25% for 24 mo | 60d | $80 | ❌ | skip — off-topic |

Adding a new tool to the site means researching it from official pages first (pricing, countries, features), like every other entry —
the commission never affects the Tool Match Score.
