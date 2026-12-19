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
| Dub Partners | digiroiio@gmail.com, company profile "YourGrowthTools" (Werrise Digital Ltd, UK), @yourgrowthtools | Opened 2026-12-19. Website verified (DNS TXT on Vercel), LinkedIn verified. Network application submitted — pending approval. Payout method not connected yet. Partner API keys available (Settings → API Keys) for a future sync. |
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
| noCRM (Positive) | 30% for 12 mo | 60d | $130 | ✅ | applied |
| rapidmail (Positive) | 30% for 12 mo | 90d | €115 | ✅ | applied |
| Signeasy | 25% for 12 mo | 60d | $100 | ✅ | **approved** — link live |
| Geo Targetly | 20% lifetime | 60d | $80 | ✅ | **approved** — link live |

**Not found on the Reditus marketplace:** Miro, Leadpages, Omnimind. The site lists them as `network: "Reditus"` — re-check where their programs live before applying.

### Not on the site yet — candidates to add

| Program | Category | Commission | Cookie | Avg | Fit | Status |
|---|---|---|---|---|---|---|
| N.Rich | ABM / marketing | 15% for 12 mo | 60d | €2,900 | ✅ | on site · applied |
| Guideflow | Interactive demos | 20% for 12 mo | 60d | $2,000 | ✅ | on site · **approved** — link live |
| Insightful | Workforce analytics | 30% for 12 mo | 60d | $1,000 | ✅ | on site · applied |
| Convert Insights | A/B testing | 20% for 12 mo | 90d | $600 | ✅ | on site · applied |
| Buzz.ai | AI sales outreach | 25% for 12 mo | 60d | $500 | ✅ | on site · applied |
| RecruiterPM | Hiring / ATS | 8–10% for 12 mo | 90d | $449 | ✅ | on site · applied |
| Alli AI | SEO automation | 20% for 12 mo | 60d | $420 | ✅ | on site · applied |
| Pointerpro | Assessments / lead quizzes | 25% for 12 mo | 90d | $400 | 🟡 | on site · applied |
| WarmupInbox | Email deliverability | 20% lifetime | 60d | $340 | ✅ | on site · **approved** — link live |
| EmailListVerify | Email verification | 15% lifetime | 60d | $300 | ✅ | on site · **approved** — link live |
| Mera Work | Productivity | 30% lifetime | 90d | $300 | 🟡 | to-apply |
| Superside | Ad reporting | 30–40% for 12 mo | 60d | $250 | ✅ | to-apply |
| Kosmic AI (kosmic.ai domain expired — skipped) | Business AI | 20–30% lifetime | 30d | $240 | 🟡 | to-apply |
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

## Dub Partners marketplace (scanned 2026-12-20, 78 programs)

Network application **pending** — "Apply" is locked on every program until Dub approves the network profile.
All 24 tools below are already on the site with `"network": "Dub"`, `status: "not-applied"`, empty `affiliateUrl`.
Apply in this order once approved (commission as shown in the Dub marketplace).

| # | Program | Slug | Commission | Category |
|---:|---|---|---|---|
| 1 | beehiiv | beehiiv | 50% for 1 yr, up to $15,000 per customer | marketing-automation |
| 2 | Framer | framer | 50% for 1 yr | website-no-code |
| 3 | Replo | replo | up to 50% for 1 yr | ecommerce |
| 4 | Heyy | heyy | 50% lifetime | marketing-automation |
| 5 | Julius | julius | 50% for 1 yr | ai-tools |
| 6 | Marblism | marblism | 30% lifetime | ai-tools |
| 7 | Superhuman | superhuman | 35% for 1 yr | productivity |
| 8 | Weav | weav | 30% for 2 yrs | customer-support |
| 9 | Fillout | fillout | 30% for 1 yr | website-no-code |
| 10 | Durable | durable | 30% for 1 yr | website-no-code |
| 11 | Chatbase | chatbase | up to 30% for 1 yr | customer-support |
| 12 | Fyxer | fyxer | 20–30% for 12 mo (3 tiers) | ai-tools |
| 13 | Buffer | buffer | 25% for 1 yr | seo-social |
| 14 | Watermelon | watermelon | 25% for 1 yr | customer-support |
| 15 | Superscale | superscale | up to 25% for 1 yr | ai-tools |
| 16 | Granola | granola | $20 per lead | productivity |
| 17 | Viktor.com | viktor | up to 20% for 1 yr | ai-tools |
| 18 | Lindy | lindy | 20% for 1 yr | ai-tools |
| 19 | Privy | privy | up to 20% for 12 mo | marketing-automation |
| 20 | Cal.com | cal-com | 20% for 1 yr | productivity |
| 21 | Papermark | papermark | 20% for 1 yr | security-compliance |
| 22 | Copper | copper | 15% for 1 yr | crm-sales |
| 23 | ScaledMail | scaledmail | 10% for 1 yr | cold-email-deliverability |
| 24 | Kick | kick | 10% for 1 yr | accounting-tax |

**Added to the site on 2026-12-20** (researched from official pricing pages, `network: "Dub"`, not applied yet):

| Program | Slug | Category | Commission |
|---|---|---|---|
| Peec AI | peec-ai | ai-search-visibility | 20% for 6 mo |
| Ranked AI | ranked-ai | ai-search-visibility | 20% lifetime |
| Comp AI | comp-ai | security-compliance | 20% for 1 yr |
| Testimonial | testimonial | marketing-automation | 30% for 1 yr |
| Interact | interact | marketing-automation | $20 first sale |
| Dub | dub | marketing-automation | 30% for 1 yr |
| Postiz | postiz | seo-social | 30% lifetime |
| Tella | tella | screen-recording-demos (new) | 30% lifetime |
| Kite | kite | screen-recording-demos (new) | 20% for 1 yr |
| Cap | cap | screen-recording-demos (new) | 40% for 1 yr |
| Supercut | supercut | screen-recording-demos (new) | 20% for 1 yr |
| CleanShot X | cleanshot | screen-recording-demos (new) | 25% for 1 yr |
| Circleback | circleback | productivity | 30% for 6 mo |
| Krisp | krisp | productivity | 30% for 1 yr |
| Wispr Flow | wispr-flow | productivity | up to 50% for 1 yr |
| Superlist | superlist | productivity | 25% lifetime |
| Jace | jace | ai-tools | 50% for 1 yr |
| Demi | demi-ai | ai-tools | $50 first sale |
| Chipp | chipp | website-no-code | 20% for 1 yr |
| Dex | dex | crm-sales | $40 first sale |

Skipped: off-topic for SMBs going global (Polymarket, TradeZella, Medal.TV, Superpower, Rythm Health, pliability, Hundred Health, Unusual Whales, Pinnacle Odds Dropper, intellijend, Carry, Maple, Subscribr, LottieFiles, Spline), developer APIs (CodeRabbit, Firecrawl, Context.dev, treg, Zernio, Knock), Anything (new plans no longer sold), Riverflow (no public prices), and general AI assistants that overlap existing picks (AI Fiesta, Runable, Magica, Polar, Appy.AI, Littlebird, Fabric, Anara, Superwhisper, VoiceOS, FLORA).

**Linking approved programs:** list each program's state and personal link from partners.dub.co > Programs into a JSON file, then run
`npx tsx scripts/dub-sync.ts --from dub-states.json --dry` to preview and without `--dry` to write. The script only touches `"network": "Dub"` tools and refuses an enrolled program without a valid https link.

## Where the core tools' programs live (researched 2026-12-19, official pages)

PartnerStack network application was rejected, so PartnerStack-only programs are blocked for now
(unverified: whether a brand's own PartnerStack link still accepts us — test with one brand first).

| Network | Tools |
|---|---|
| PartnerStack (blocked) | doola (direct invite after a call), Firstbase, Deel, Oyster, Xero, Dext, Synder, Brevo, Sendcloud, Shippo, Pipedrive, Apollo, Volza, ElevenLabs, Gamma, monday.com, ClickUp, Webflow, QuickBooks (US) |
| Impact | Airwallex, Revolut Business, Remote, Omnisend, HubSpot · later (traffic minimums): Semrush 1k+/mo, Lovable 10k+, Shopify (established audience) |
| In-house / own portal (no network) | Zoho Books (in-house), MailerLite (Trackdesk), Hunter (Rewardful), Payoneer (partner portal), Mercury (partner portal) |
| Partnerize | Wise Business |
| CJ | QuickBooks UK (rate not confirmed) |
| No program | Stripe Atlas (none found), 1Password (official page shows reseller programme only) |

## Plan (Dec 2026)

**Phase 1 – this week (no new network):**
1. Add payment details on Reditus.
2. Apply: Zoho Books, MailerLite, Hunter, Payoneer, Mercury.
3. Test one PartnerStack brand link (Synder or Volza); book doola's partner call.
4. Reditus to-apply list (fitting ones): Superside, SalesTarget.ai, Expandi, Leavo, Billing Now, Simplybook.me, WebinarGeek, TrueReview, UptimeRobot.

**Phase 2 – open Impact:** Airwallex, Remote, HubSpot, Omnisend, Revolut Business. Then Partnerize (Wise) and CJ (QuickBooks UK).

**Phase 3 – catalogue gaps (new tools, verified from official pages before listing):**
- UK company formation (0 tools; UK Ltd playbook step 1 has no pick).
- Money tools that accept companies registered in Türkiye (only Payoneer today).
- Second tool for thin jobs: trade data, recruiting, print-on-demand, dropshipping, password manager.

**Phase 4 – after traffic (~1k visitors/month, Upstash data):** re-apply to PartnerStack; Semrush, Shopify, Lovable.

Rule unchanged: commission never affects the score; a tool with no programme can still be the pick.


## 2026-12-19 batch
29 remaining Reditus programs verified on official pages and added to the site (status not-applied). Kosmic AI skipped: kosmic.ai is a parked expired domain. RankBolt, Grape Leads and Reditus prices did not render publicly — pricing marked partial.

Applied same day. Auto-approved and linked: UptimeRobot, TrueReview, BabyLoveGrowth.ai, Compass, Grape Leads (+ Insightful now active). Pending: 23 others. Reditus' own program is joined separately via 'Become a Reditus affiliate'.

Follow-up (same day): country terms read on each vendor's official terms page for 18 of the pending programs; none excludes TR, UK, US, DE, EU or AE companies, so their `countries` is now verified (SalesTarget.ai stays partial: its terms page is incomplete). Competitors added for fair comparisons (no programme, data/competitor-tools.ts): Calendly, Taplio, PandaDoc, Livestorm, Gather, Text Blaze, WiseStamp, Timetastic. New comparisons: simplybook-vs-calendly, calendly-vs-cal-com, authoredup-vs-taplio, webinargeek-vs-livestorm, textexpander-vs-text-blaze, signitic-vs-wisestamp, leavo-vs-timetastic, teemyco-vs-gather, billingnow-vs-zoho-books, rankbolt-vs-semrush, team-pulse-vs-clickup. Guides now include SimplyBook.me, Calendly, SocialDesk, AuthoredUp, Taplio, BillingNow, SalesTarget.ai and Expandi.

2026-12-19: Audiorista added (35% for 12 mo, $600 avg revenue, auto-accepted) — link live.

## Short-term step 1 — direct programs & PartnerStack brand forms (researched 2026-12-19)

Ranked by expected earnings per conversion × audience fit × ease of approval. Sources: official program pages unless marked (3p).

| # | Tool | Commission | Where to apply | Network |
|---|---|---|---|---|
| 1 | Deel | $500 per SQL + $1,000 per paying customer | deel.com/partner/affiliates (own form) | PartnerStack (brand form) |
| 2 | doola | up to $1,000 per referral (VIP tiers) | doola.com/affiliates/apply | own form → PartnerStack |
| 3 | Helium 10 | 100–125% of first month upfront + 25% for 12 mo above 10 subs/mo; annual 25% one-time | helium10.com/affiliates | Impact |
| 4 | Kinsta | $50–$500 one-time + 10% monthly recurring | kinsta.com affiliate (in-house) | Own |
| 5 | Cloudways | up to $125 per sale (slabs), 90-day cookie | cloudways.com/en/web-hosting-affiliate-program.php | Own (also Awin) |
| 6 | Mercury | referral fees per partner agreement; no paid ads without approval | mercury.com/partnerships | Own |
| 7 | Wise Business | CPA, higher for business users (3p: £50 business) | wise.com/gb/affiliate-program | Partnerize |
| 8 | Hostinger | from 40% per sale, grows with volume | hostinger.com/affiliates | Own |
| 9 | Webflow | 50% for up to 12 months | webflow.com/solutions/affiliates | PartnerStack (brand form) |
| 10 | Payoneer | per qualified referral, terms at onboarding | payoneer.com/affiliates | Own |
| 11 | Quo | 20% for first 12 months | dash.partnerstack.com/application?company=quo&group=affiliate | PartnerStack (brand form) |
| 12 | Firstbase | 10% per incorporation (one-time) | firstbase.io/referral-partner-program | PartnerStack |
| 13 | Zoho (Books etc.) | 15% for first 12 months, 90-day cookie | zoho.com/affiliate | Own |
| 14 | sellerboard | 20% recurring | sellerboard.com/partners | Own |
| 15 | SellerApp | 20% of monthly billing, 21-day tracking | sellerapp.com/affiliates.html | Own |
| 16 | Northwest Registered Agent | not public ("among highest payouts") | northwestregisteredagent.com/affiliate-program | Own or Awin |
| 17 | Namecheap | 20–35% per sale (3p) | namecheap.com/affiliates | Impact / CJ |
| 18 | Anytime Mailbox | $20 per converted customer | Awin merchant 61685 | Awin |
| 19 | iPostal1 | 10% of rental, up to 10 months (3p) | — | — |
| — | Hoxton Mix | no affiliate programme found | — | — |

Networks still to open: Impact (Helium 10, Namecheap + Phase 2 list), Partnerize (Wise), Awin (Anytime Mailbox; Northwest/Cloudways alternative).

### Step 1 application status (2026-12-19)
- Approved: Firstbase (PartnerStack, instant) → https://get.firstbase.io/9y52fa57s2ps
- Submitted / pending: Deel (already held on PartnerStack), Quo (PartnerStack), doola (own form), Mercury (Formstack), Payoneer (partner form), Northwest (own form), SellerApp, sellerboard
- Declined: Webflow (auto: audience < 1,000)
- Needs the user (account + password): Hostinger, Kinsta (also PayPal email), Cloudways, Zoho (form creates a Zoho account)
- PartnerStack note: marketplace-locked brand forms (e.g. doola via PartnerStack) open only after the first commission is earned. Applicant name on forms: Oguz Yumuk / DigiROI Digital Operations.

**Content added 2026-12-20 (Dub tools):** country terms read for Cap, Peec AI, Ranked AI, Postiz, Circleback, Krisp, Jace, Buffer, Pointerpro and eDesk (none excludes TR, UK, US, DE, EU or AE companies; Ranked AI excludes only Cuba, North Korea, Iran, Russia, Syria, Belarus and Thailand), so their `countries` is verified. New comparisons: peec-ai-vs-ranked-ai, postiz-vs-buffer, circleback-vs-granola, krisp-vs-granola, jace-vs-superhuman, edesk-vs-gorgias. New guide: screen-recording-software. Guides extended: ai-meeting-note-takers (+Circleback, Krisp), ai-email-assistants (+Jace, Demi), social-media-scheduling-tools (+Postiz). Not compared yet because their terms pages could not be read: Tella, Fyxer, Testimonial, TrueReview, Interact (so cap-vs-tella, jace-vs-fyxer, testimonial-vs-truereview and pointerpro-vs-interact are pending).
