import type { Tool, ToolProfile } from "./types";

/**
 * Competitors of the Reditus programs applied to on 2026-12-19, listed so comparisons are fair.
 * No affiliate programme (status "not-applied"). Facts come from each vendor's official pages
 * (verification.sources), checked 2026-12-19.
 */
export const competitorTools: Tool[] = [
 {
  "slug": "taxjar",
  "name": "TaxJar",
  "category": "sales-tax-vat",
  "network": "Other",
  "status": "not-applied",
  "tagline": "US sales tax calculation, nexus tracking and AutoFile, from Stripe",
  "description": "TaxJar, a Stripe company, calculates US sales tax in real time across 11,000 jurisdictions, tracks economic nexus with alerts and files returns with AutoFile. It connects to Shopify, Amazon, WooCommerce, BigCommerce, eBay, Etsy, Walmart, QuickBooks and NetSuite.",
  "bestFor": [
   "US online sellers on Shopify, Amazon or WooCommerce",
   "Sellers who want returns filed automatically",
   "Small businesses tracking economic nexus"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.taxjar.com/",
  "affiliateUrl": "",
  "regions": [
   "US"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "stripe-tax",
  "name": "Stripe Tax",
  "category": "sales-tax-vat",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Sales tax, VAT and GST on Stripe payments in 100+ countries",
  "description": "Stripe Tax calculates and collects sales tax, VAT and GST on Stripe Billing, Checkout, Invoicing and Payment Links, monitors registration thresholds and can register and file for you, directly or through partners. It supports over 100 countries and all US states.",
  "bestFor": [
   "Businesses already taking payments with Stripe",
   "SaaS and digital sellers with customers worldwide",
   "Teams that want tax collected without extra software"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://stripe.com/tax",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "a2x",
  "name": "A2X",
  "category": "accounting-tax",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Ecommerce accounting for Amazon, Shopify, eBay, Etsy and more in Xero or QuickBooks",
  "description": "A2X turns Amazon, Shopify, eBay, Etsy, Walmart, TikTok Shop and PayPal payouts into categorised summaries of sales, fees and taxes matched to deposits in QuickBooks Online, Xero, Sage or NetSuite. Most channels start at $29 a month for up to 200 orders, with a free trial and no card.",
  "bestFor": [
   "Amazon and Shopify sellers using Xero or QuickBooks",
   "Accountants and bookkeepers with ecommerce clients",
   "Multichannel sellers that need clean payout reconciliation"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.a2xaccounting.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "link-my-books",
  "name": "Link My Books",
  "category": "accounting-tax",
  "network": "Other",
  "status": "not-applied",
  "tagline": "UK-built ecommerce bookkeeping for Amazon, eBay, Shopify and Etsy into Xero or QuickBooks",
  "description": "Link My Books auto-posts Amazon, eBay, Shopify, Etsy, Walmart, TikTok Shop, WooCommerce and Square settlements to Xero or QuickBooks Online, with HMRC VAT files attached to each entry, COGS tracking and profit by channel. It has a 14-day free trial with no card; prices depend on orders and channels.",
  "bestFor": [
   "UK sellers who need accurate VAT on marketplace sales",
   "Amazon sellers selling in several marketplaces",
   "Sellers using Xero or QuickBooks Online"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://linkmybooks.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "later",
  "name": "Later",
  "category": "seo-social",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Visual social media scheduling for Instagram, TikTok, Pinterest and more",
  "description": "Later schedules and auto-publishes posts to Instagram, TikTok, Facebook, Threads, YouTube, Pinterest, LinkedIn and Snapchat from a visual content calendar, with AI captions and a social inbox on higher plans. Starter costs $18.75 a month billed yearly, with a 14-day free trial.",
  "bestFor": [
   "Instagram and TikTok-first brands",
   "Creators and small teams planning visual content",
   "Shops promoting products on social media"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://later.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "sprout-social",
  "name": "Sprout Social",
  "category": "seo-social",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Social media management for teams: publishing, inbox, listening and reports",
  "description": "Sprout Social is a social media management platform for teams, with publishing at optimal send times, a shared inbox, profile and post-level reporting, listening and an AI assistant. It is priced per seat, from $79 a month billed annually, with a 30-day free trial and no card.",
  "bestFor": [
   "Marketing teams managing many brands",
   "Agencies reporting to clients",
   "Companies that need social listening and approvals"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://sproutsocial.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "metricool",
  "name": "Metricool",
  "category": "seo-social",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Social media scheduling and analytics with a free plan, priced by brand",
  "description": "Metricool schedules posts and analyses social networks, ads and competitors from one dashboard, with link-in-bio, reports and Canva and Google Drive integrations. The free plan covers 1 brand and 20 scheduled posts a month; Starter costs €16 or $20 a month billed annually.",
  "bestFor": [
   "Freelancers and agencies managing several brands",
   "Small businesses that start on a free plan",
   "Teams that want social and ads analytics together"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://metricool.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "otter",
  "name": "Otter.ai",
  "category": "ai-tools",
  "network": "Other",
  "status": "not-applied",
  "tagline": "AI meeting notes for Zoom, Teams and Google Meet with a free plan",
  "description": "Otter.ai joins Zoom, Microsoft Teams and Google Meet to transcribe live, identify speakers and write summaries with action items, with AI chat across your meetings. The free plan covers 300 transcription minutes a month; Pro costs $8.33 a month billed annually.",
  "bestFor": [
   "Individuals who want free meeting transcripts",
   "Small teams sharing meeting notes",
   "Sales teams logging calls to Salesforce or HubSpot"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://otter.ai/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "fireflies",
  "name": "Fireflies.ai",
  "category": "ai-tools",
  "network": "Other",
  "status": "not-applied",
  "tagline": "AI notetaker with unlimited transcription, summaries and meeting search",
  "description": "Fireflies.ai records and transcribes meetings on Zoom, Google Meet, Teams and more in 100+ languages, writes AI summaries and action items and lets you search every meeting. The free plan includes unlimited transcription; Pro costs $10 per seat a month billed annually.",
  "bestFor": [
   "Teams that want unlimited transcription",
   "Multilingual teams (100+ languages)",
   "Sales and customer teams tracking topics across calls"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://fireflies.ai/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "storylane",
  "name": "Storylane",
  "category": "website-no-code",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Interactive product demos made from your app, screenshots or videos",
  "description": "Storylane turns your product, screenshots or videos into interactive demos you can embed on your site or send to prospects, with personalisation tokens, lead capture and HubSpot and Salesforce integrations. The free plan keeps 1 demo live.",
  "bestFor": [
   "SaaS marketing teams adding demos to their website",
   "Sales teams sending personalised demos",
   "Founders who want a free demo to start"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.storylane.io/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "navattic",
  "name": "Navattic",
  "category": "website-no-code",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Interactive demo platform with A/B testing and account identification",
  "description": "Navattic builds interactive HTML and media demos with an AI copilot, A/B testing, account identification and integrations with Salesforce, HubSpot, Marketo, Gong and Outreach. The free Starter plan includes 1 demo; Base costs $500 a month billed annually.",
  "bestFor": [
   "B2B SaaS teams running demo-led growth",
   "Marketing teams testing demo variants",
   "Sales teams using Gong, Salesloft or Outreach"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.navattic.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "vwo",
  "name": "VWO (Wingify)",
  "category": "website-no-code",
  "network": "Other",
  "status": "not-applied",
  "tagline": "A/B testing, personalisation and behaviour analytics platform, now Wingify",
  "description": "VWO, now sold under the Wingify name, runs A/B, multivariate and multi-armed bandit tests with a visual editor, plus personalisation, feature experimentation, heatmaps and session recordings. Pricing is by quote, with a 30-day free trial and no card.",
  "bestFor": [
   "Mid-size and large companies running many experiments",
   "Teams that want testing and heatmaps in one platform",
   "Product teams adding feature experimentation"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://wingify.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "hotjar",
  "name": "Hotjar",
  "category": "website-no-code",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Heatmaps, session replays, funnels and surveys, now part of Contentsquare",
  "description": "Hotjar, now sold as Contentsquare Experience Analytics, records session replays, shows heatmaps and funnels and runs on-site surveys. The free plan covers 200,000 monthly sessions with 1 month of data; Growth starts at $39 a month.",
  "bestFor": [
   "Marketers finding where visitors drop off",
   "Product teams watching session replays",
   "Small businesses that want a free heatmap tool"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://contentsquare.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "microsoft-clarity",
  "name": "Microsoft Clarity",
  "category": "website-no-code",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Free heatmaps and session recordings with no traffic limits",
  "description": "Microsoft Clarity records sessions and shows heatmaps and AI insights on your website for free, with no traffic limits, no sampling and no limit on the number of sites. It integrates with Google Analytics and consent platforms; recordings are kept for 30 days.",
  "bestFor": [
   "Small businesses on no budget",
   "Sites with high traffic that would outgrow paid limits",
   "Teams adding heatmaps next to Google Analytics"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://clarity.microsoft.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "outscraper",
  "name": "Outscraper",
  "category": "lead-data",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Pay-as-you-go Google Maps business data, reviews and contact scraping",
  "description": "Outscraper extracts local businesses from Google Maps with phones, websites, addresses and reviews, enriches them with emails and contacts, and exports to CSV, Excel or JSON or sends leads to HubSpot. The first 500 businesses are free, then $3 per 1,000.",
  "bestFor": [
   "Agencies building local business lead lists",
   "Marketers collecting Google Maps reviews",
   "Developers who want business data by API"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://outscraper.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "fathom",
  "name": "Fathom",
  "category": "accounting-tax",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Management reporting, forecasting and consolidation for accountants and businesses",
  "description": "Fathom, part of The Access Group, builds branded management reports, three-way cash flow forecasts and multi-currency consolidations from Xero, QuickBooks, MYOB and FreeAgent. Pro costs $59 a month per company, with a 14-day free trial and no card.",
  "bestFor": [
   "Accountants and advisors reporting for clients",
   "Groups consolidating several companies and currencies",
   "Finance teams that need cash flow forecasts"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.fathomhq.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "better-stack",
  "name": "Better Stack",
  "category": "website-no-code",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Uptime monitoring, status pages and on-call alerts with a free plan",
  "description": "Better Stack checks your websites and APIs from many locations, alerts by phone, SMS, Slack and email, runs status pages and on-call schedules, and adds logs and error tracking. The free plan covers 10 monitors and 1 status page.",
  "bestFor": [
   "SaaS teams that need on-call alerts",
   "Developers who want logs and uptime in one tool",
   "Startups that start on a free plan"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://betterstack.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "pingdom",
  "name": "Pingdom",
  "category": "website-no-code",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Website uptime, page speed and real user monitoring by SolarWinds",
  "description": "Pingdom, part of SolarWinds, monitors website uptime, page speed and multi-step transactions, with real user monitoring and public status pages. Plans start at $16.5 a month billed annually, with a 30-day free trial.",
  "bestFor": [
   "Businesses watching website uptime and speed",
   "Teams that want real user monitoring",
   "Agencies reporting uptime to clients"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.pingdom.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "statuscake",
  "name": "StatusCake",
  "category": "website-no-code",
  "network": "Other",
  "status": "not-applied",
  "tagline": "UK uptime, page speed, SSL and domain monitoring with a free plan",
  "description": "StatusCake monitors uptime, page speed, SSL certificates, domains and servers, with alerts on 14 platforms including Slack, Microsoft Teams and PagerDuty. The free plan covers 10 uptime monitors at 5-minute intervals.",
  "bestFor": [
   "Small businesses that want free uptime checks",
   "Agencies watching SSL and domain expiry",
   "UK and European teams paying in pounds"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.statuscake.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "senja",
  "name": "Senja",
  "category": "marketing-automation",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Collect video and text testimonials and show them anywhere",
  "description": "Senja collects video and text testimonials with forms, imports reviews from 18 platforms such as Google, Capterra and Trustpilot, and shows them in widgets and walls of love on your site. The free plan covers 15 testimonials.",
  "bestFor": [
   "SaaS and course creators collecting testimonials",
   "Freelancers and agencies showing social proof",
   "Teams importing reviews from many sites"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://senja.io/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "testimonial-to",
  "name": "Testimonial.to",
  "category": "marketing-automation",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Video and text testimonials, walls of love and brand monitoring",
  "description": "Testimonial.to collects video and text testimonials, imports reviews from social media and 10+ review sites, and embeds walls of love on Webflow, WordPress and other sites. Paid plans add automated invitations and brand monitoring.",
  "bestFor": [
   "Founders collecting video testimonials",
   "Marketers embedding social proof on landing pages",
   "Teams automating review invitations"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://testimonial.to/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "trustpilot",
  "name": "Trustpilot",
  "category": "marketing-automation",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Public review platform with review invitations and TrustScore widgets",
  "description": "Trustpilot Business lets companies invite customers to review them on Trustpilot, reply to reviews and show TrustScore widgets on their site. The free plan includes 50 automated invitations a month; paid plans are priced per domain on 12-month contracts.",
  "bestFor": [
   "Online shops building public trust",
   "Brands that want reviews on an independent platform",
   "Larger companies managing reviews across domains"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://business.trustpilot.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "rewardful",
  "name": "Rewardful",
  "category": "marketing-automation",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Affiliate and referral program software for Stripe and Paddle SaaS",
  "description": "Rewardful runs affiliate and referral programs for SaaS businesses, with two-way Stripe sync, Paddle support, coupon code tracking, double-sided rewards and PayPal and Wise payouts. Plans start at $49 a month with a 14-day free trial.",
  "bestFor": [
   "SaaS companies billing through Stripe",
   "Founders launching a first affiliate program",
   "Teams paying affiliates through PayPal or Wise"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.rewardful.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "firstpromoter",
  "name": "FirstPromoter",
  "category": "marketing-automation",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Affiliate software with multi-tier commissions and many billing integrations",
  "description": "FirstPromoter tracks affiliates and referrals for SaaS and creators, with coupon tracking, multi-tier commissions, long cookie windows and integrations with Stripe, Paddle, Chargebee, Recurly, Braintree, Kajabi and more. Plans start at $49 a month.",
  "bestFor": [
   "SaaS on Chargebee, Recurly or Braintree",
   "Creators selling through Kajabi or ThriveCart",
   "Programs with multi-level commissions"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://firstpromoter.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "tolt",
  "name": "Tolt",
  "category": "marketing-automation",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Affiliate software with unlimited affiliates, auto payouts and tax forms",
  "description": "Tolt runs affiliate programs for SaaS with unlimited affiliates, a branded portal on your own domain, automatic payouts and W-9 and W-8 tax forms with 1099 filing. It integrates with Stripe, Paddle and Chargebee; Growth costs $99 a month.",
  "bestFor": [
   "SaaS teams with many affiliates",
   "US companies that need 1099 tax filing for affiliates",
   "Teams that want a branded portal on their own domain"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://tolt.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "smith-ai",
  "name": "Smith.ai",
  "category": "business-phone",
  "network": "Other",
  "status": "not-applied",
  "tagline": "AI and human receptionists that answer calls, qualify leads and book appointments",
  "description": "Smith.ai answers your business calls 24/7 with an AI receptionist, with optional transfer to North America-based human receptionists. It qualifies leads, books appointments and sends call details to HubSpot, Salesforce, Clio and Zapier. AI plans start at $50 a month for 25 calls.",
  "bestFor": [
   "US law firms and service businesses",
   "Small businesses that miss calls",
   "Teams that want a human backup to an AI receptionist"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://smith.ai/",
  "affiliateUrl": "",
  "regions": [
   "US"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "rosie",
  "name": "Rosie",
  "category": "business-phone",
  "network": "Other",
  "status": "not-applied",
  "tagline": "AI phone answering for small businesses in the US and Canada",
  "description": "Rosie answers your business phone 24/7 with an AI receptionist in English and Spanish, books appointments, transfers calls warmly and filters spam. It is only available for businesses and callers in the United States and Canada. Plans start at $49 a month with a 7-day free trial.",
  "bestFor": [
   "US and Canadian small businesses that miss calls",
   "Home service and local businesses",
   "Businesses serving English and Spanish speakers"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://heyrosie.com/",
  "affiliateUrl": "",
  "regions": [
   "US"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "uscreen",
  "name": "Uscreen",
  "category": "creator-digital-products",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Video membership platform with a storefront, livestreams and branded apps",
  "description": "Uscreen lets creators sell video subscriptions and courses through a Netflix-style storefront, with livestreaming, payments and taxes handled for you. Branded iOS, Android and TV apps come on App Essentials. Plans start at $49 a month with a 14-day free trial.",
  "bestFor": [
   "Fitness, yoga and education creators selling video",
   "Creators who want a Netflix-style catalogue",
   "Businesses moving to branded TV and mobile apps"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.uscreen.tv/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "passion-io",
  "name": "Passion.io",
  "category": "creator-digital-products",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Branded coaching apps with an AI coach, challenges and payments",
  "description": "Passion.io gives coaches and creators their own branded app with an AI coach, interactive programmes, challenges with leaderboards and subscriptions or one-time sales. Your own App Store and Google Play listing comes on Expand. Plans start at $119 a month billed yearly.",
  "bestFor": [
   "Coaches and trainers with paid programmes",
   "Creators building a community in their own app",
   "Course creators who want an AI coach for members"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://passion.io/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "apptweak",
  "name": "AppTweak",
  "category": "app-growth",
  "network": "Other",
  "status": "not-applied",
  "tagline": "ASO and app market intelligence for the App Store and Google Play",
  "description": "AppTweak is an App Store Optimization platform with keyword research across 100+ countries, competitor tracking, store data from App Store Connect and Google Play Console, and an Apple Ads campaign manager.",
  "bestFor": [
   "App teams growing organic downloads",
   "Apps tracking keywords in many countries",
   "Marketers running Apple Ads"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.apptweak.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "mobileaction",
  "name": "MobileAction",
  "category": "app-growth",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Low-cost ASO and Apple Ads tools for app marketers",
  "description": "MobileAction offers App Store Optimization with keyword research, AI keyword suggestions and metadata optimisation, plus an Apple Ads campaign tool. It was acquired by InMobi in May 2026 and still runs as its own platform.",
  "bestFor": [
   "Indie developers starting with ASO on a small budget",
   "Teams optimising App Store metadata",
   "Advertisers managing Apple Ads"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.mobileaction.co/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "sensor-tower",
  "name": "Sensor Tower",
  "category": "app-growth",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Market intelligence on app downloads, revenue, ads and games",
  "description": "Sensor Tower estimates app downloads, revenue, active users and retention, ad spend and game sales. It acquired data.ai (formerly App Annie) in March 2024 and AppMagic in May 2026.",
  "bestFor": [
   "Publishers sizing markets and competitors",
   "Investors and strategy teams tracking app trends",
   "Game studios benchmarking titles"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://sensortower.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "appfigures",
  "name": "Appfigures",
  "category": "app-growth",
  "network": "Other",
  "status": "not-applied",
  "tagline": "App analytics, ASO and download and revenue estimates in one place",
  "description": "Appfigures brings downloads, revenue, subscriptions and payouts for your apps into one dashboard, tracks keyword rankings, reveals competitors' Apple Ads keywords and lets you reply to reviews. It has a free Starter plan.",
  "bestFor": [
   "Indie developers tracking several apps",
   "Teams that want ASO and store analytics together",
   "Studios replying to reviews in one place"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://appfigures.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "localazy",
  "name": "Localazy",
  "category": "app-growth",
  "network": "Other",
  "status": "not-applied",
  "tagline": "App and product localization with AI translations and developer tools",
  "description": "Localazy manages translation keys for apps and websites, with in-context AI translations, Android, iOS, Flutter and React Native support, Figma and GitHub integrations, and App Store and Google Play description translation.",
  "bestFor": [
   "App teams launching in new languages",
   "Developers who want translations in their CI pipeline",
   "Small apps that fit the free plan"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://localazy.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26",
  "commission": {
   "type": "RevShare",
   "offer": "20% of the first purchase for 12 months"
  }
 },
 {
  "slug": "appscreens",
  "name": "AppScreens",
  "category": "app-growth",
  "network": "Other",
  "status": "not-applied",
  "tagline": "App Store and Google Play screenshot maker with translation and direct upload",
  "description": "AppScreens creates App Store and Google Play screenshots for every device size, translates them into 80+ languages, adds AI captions and uploads straight to App Store Connect and Google Play Console. It is free for your own app.",
  "bestFor": [
   "Indie developers making store screenshots fast",
   "Apps localising screenshots for many countries",
   "Agencies producing screenshots for clients (Scale plan)"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://appscreens.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26",
  "commission": {
   "type": "RevShare",
   "offer": "50% of the first eligible sale (60-day cookie)"
  }
 },
 {
  "slug": "amplitude",
  "name": "Amplitude",
  "category": "app-growth",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Product analytics for mobile and web apps, with a free plan",
  "description": "Amplitude tracks how people use your app with product and web analytics, session replay, feature flags and experiments. The free plan covers 2 million events a month, and SDKs exist for iOS, Android, React Native, Flutter and Unity.",
  "bestFor": [
   "Product teams measuring activation and retention",
   "Startups that want a generous free plan",
   "Teams combining analytics with experiments"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://amplitude.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26",
  "commission": {
   "type": "CPA",
   "offer": "Commission per new account that completes data setup (PartnerStack)"
  }
 },
 {
  "slug": "mixpanel",
  "name": "Mixpanel",
  "category": "app-growth",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Event-based product analytics for apps, with a free plan",
  "description": "Mixpanel shows funnels, retention and user behaviour in mobile and web apps, with session replay, experiments and feature flags, warehouse connectors and open-source SDKs. The free plan covers 1 million events a month.",
  "bestFor": [
   "Product teams analysing funnels and retention",
   "Apps with event data in a warehouse",
   "Startups on a free or low-cost plan"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://mixpanel.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "appsflyer",
  "name": "AppsFlyer",
  "category": "app-growth",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Mobile attribution, deep linking and fraud protection for app marketers",
  "description": "AppsFlyer measures which ads and channels bring app installs, with multi-touch attribution, SKAdNetwork tools, deferred deep linking and fraud protection. Organic installs are free, and paid conversions are priced per conversion.",
  "bestFor": [
   "Apps running paid user acquisition",
   "Teams needing SKAdNetwork measurement on iOS",
   "Marketers fighting install fraud"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.appsflyer.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "adjust",
  "name": "Adjust",
  "category": "app-growth",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Mobile measurement and attribution with a free first year",
  "description": "Adjust attributes installs to clicks and impressions, measures iOS with SKAdNetwork at no extra cost, offers deep linking and raw data exports, and keeps data in Germany, the Netherlands and the US. The Base plan is free for the first year.",
  "bestFor": [
   "Apps starting attribution on a free plan",
   "Teams that want iOS SKAN measurement included",
   "European teams that care where data is stored"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.adjust.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "branch",
  "name": "Branch",
  "category": "app-growth",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Deep linking and mobile attribution for app growth teams",
  "description": "Branch combines deferred deep linking, branded links and dynamic routing with mobile measurement, multi-touch attribution and SKAdNetwork tools. Its Basics plan starts with a free trial; other plans are sold by quote.",
  "bestFor": [
   "Apps that rely on deep links from web, email and social",
   "Teams combining deep linking and attribution",
   "Marketers who want branded short links"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.branch.io/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "revenuecat",
  "name": "RevenueCat",
  "category": "app-growth",
  "network": "Other",
  "status": "not-applied",
  "tagline": "In-app subscription backend, paywalls and analytics, free to start",
  "description": "RevenueCat handles in-app subscriptions across iOS, Android and the web, with a paywall editor, A/B tests, subscription analytics and integrations with attribution and analytics tools. It's free until $2,500 in monthly tracked revenue.",
  "bestFor": [
   "Indie developers adding subscriptions",
   "Apps selling on iOS, Android and the web",
   "Teams testing paywalls and prices"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.revenuecat.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "adapty",
  "name": "Adapty",
  "category": "app-growth",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Subscriptions, paywall builder and A/B tests for mobile apps",
  "description": "Adapty provides purchase infrastructure for iOS, Android, Flutter, React Native and Unity, a paywall and onboarding builder with templates and AI, A/B tests on prices and paywalls, and revenue analytics. It's free under $5,000 in monthly revenue.",
  "bestFor": [
   "Apps optimising paywalls and pricing",
   "Teams that want a no-code paywall builder",
   "Apps under $5,000 a month that want to start free"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://adapty.io/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "qonversion",
  "name": "Qonversion",
  "category": "app-growth",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Subscription management and paywall testing with the highest free threshold",
  "description": "Qonversion manages in-app subscriptions with cross-platform SDKs, a no-code paywall builder, price and paywall experiments and a refund tool. It's free up to $7,000 in monthly tracked revenue, then 0.8% of tracked revenue.",
  "bestFor": [
   "Apps that want to stay free for longer",
   "Teams testing paywalls and prices",
   "Apps with many team members (unlimited seats)"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://qonversion.io/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "onesignal",
  "name": "OneSignal",
  "category": "app-growth",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Push notifications, in-app messages and email with a free plan",
  "description": "OneSignal sends mobile and web push notifications, in-app messages, email and SMS, with visual journeys and A/B tests. The free plan covers mobile push for up to 1,000 monthly active users, and Growth starts at $19 a month plus usage.",
  "bestFor": [
   "Apps adding push notifications quickly",
   "Teams combining push, in-app and email",
   "Startups that want a free plan"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://onesignal.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "braze",
  "name": "Braze",
  "category": "app-growth",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Enterprise customer engagement: push, in-app, email, SMS and WhatsApp",
  "description": "Braze runs cross-channel customer engagement with push notifications, in-app messages, content cards, email, SMS and WhatsApp, journeys (Canvases) and experiments. Pricing is by quote based on monthly active users, with a 14-day free trial.",
  "bestFor": [
   "Larger apps running cross-channel lifecycle marketing",
   "Teams that need WhatsApp and SMS next to push",
   "Brands with dedicated CRM teams"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.braze.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "ahrefs",
  "name": "Ahrefs",
  "category": "seo-social",
  "network": "Other",
  "status": "not-applied",
  "tagline": "SEO toolset for keywords, backlinks, site audits and AI search visibility",
  "description": "Ahrefs is an SEO platform with Site Explorer, Keywords Explorer, Site Audit, Rank Tracker and Brand Radar for tracking how brands appear in AI answers. Plans are billed per month with add-ons for content, reporting and more prompts.",
  "bestFor": [
   "SEO teams researching competitors' backlinks",
   "Agencies running audits and rank tracking",
   "Brands tracking visibility in ChatGPT, Gemini and Google AI"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://ahrefs.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "se-ranking",
  "name": "SE Ranking",
  "category": "seo-social",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Lower-cost SEO platform with daily rank tracking and AI visibility",
  "description": "SE Ranking covers daily rank tracking, keyword, competitor and backlink research, website audits, local SEO and AI visibility tracking, with GA4, Search Console and Looker Studio integrations and a 14-day free trial.",
  "bestFor": [
   "Small businesses and freelancers who want daily rank tracking",
   "Agencies managing many client projects",
   "Local businesses tracking map rankings"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://seranking.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "moz-pro",
  "name": "Moz Pro",
  "category": "seo-social",
  "network": "Other",
  "status": "not-applied",
  "tagline": "SEO suite for keyword research, link research, rank tracking and site crawls",
  "description": "Moz Pro offers Keyword Explorer, Link Explorer with Domain Authority, rank tracking across 170+ search engines, site crawls and AI visibility tracking, with yearly billing about 20% cheaper.",
  "bestFor": [
   "Marketers who use Domain Authority to judge links",
   "Small teams tracking a few sites",
   "Consultants who want simple SEO reports"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://moz.com/products/pro",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-26"
 },
 {
  "slug": "calendly",
  "name": "Calendly",
  "category": "productivity",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Scheduling links and booking pages for meetings",
  "description": "Calendly is a scheduling platform that lets invitees book meetings from a booking page synced with your calendar. It has a free plan and per-seat paid plans for individuals and teams.",
  "bestFor": [
   "Sales and client calls",
   "Teams routing meetings",
   "Solo founders sharing a booking link"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://calendly.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19"
 },
 {
  "slug": "gather",
  "name": "Gather",
  "category": "productivity",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Virtual office where remote teams meet, chat and work together",
  "description": "Gather (gather.town) is a virtual office for remote teams with presence, one-click conversations, chat, meeting recordings and transcriptions, and AI meeting notes.",
  "bestFor": [
   "Remote team presence",
   "Onboarding new hires remotely",
   "Teams wanting a custom office space"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.gather.town/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "saas",
   "agency",
   "consulting"
  ],
  "lastVerified": "2026-12-19"
 },
 {
  "slug": "livestorm",
  "name": "Livestorm",
  "category": "marketing-automation",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Browser-based webinar and virtual event platform",
  "description": "Livestorm is browser-based software for live, on-demand and automated webinars and virtual events, EU-hosted and stated as ISO 27001 certified and GDPR compliant.",
  "bestFor": [
   "Marketing webinars",
   "Virtual events",
   "EU-hosted GDPR needs"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://livestorm.co/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "saas",
   "agency",
   "consulting"
  ],
  "lastVerified": "2026-12-19"
 },
 {
  "slug": "pandadoc",
  "name": "PandaDoc",
  "category": "crm-sales",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Create, send and e-sign proposals, quotes and contracts",
  "description": "PandaDoc is a document automation platform for building proposals, quotes and contracts with e-signatures and payments. It integrates with CRMs such as HubSpot, Salesforce and Pipedrive.",
  "bestFor": [
   "Sales teams sending proposals and quotes",
   "Agencies and consultancies",
   "Businesses needing e-signatures with CRM sync"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.pandadoc.com",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "saas",
   "agency",
   "consulting",
   "freelancing"
  ],
  "lastVerified": "2026-12-19"
 },
 {
  "slug": "taplio",
  "name": "Taplio",
  "category": "linkedin-automation",
  "network": "Other",
  "status": "not-applied",
  "tagline": "AI LinkedIn growth tool for posts, scheduling and outreach",
  "description": "Taplio is an AI-powered LinkedIn tool for writing, scheduling and engaging with posts and tracking analytics. Paid plans start with a 7-day free trial with Pro access.",
  "bestFor": [
   "Founders growing a LinkedIn audience",
   "B2B lead generation on LinkedIn",
   "Agencies running LinkedIn for clients"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://taplio.com/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "saas",
   "agency",
   "consulting",
   "freelancing"
  ],
  "lastVerified": "2026-12-19"
 },
 {
  "slug": "text-blaze",
  "name": "Text Blaze",
  "category": "productivity",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Snippet and template tool with forms for Chrome, Windows and Mac",
  "description": "Text Blaze inserts text snippets and templates via keyboard shortcuts, with form fields, if/then rules and team sharing, through a Chrome extension and Windows and macOS apps.",
  "bestFor": [
   "Low-cost text expansion",
   "Dynamic templates with forms",
   "Teams sharing snippet folders"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://blaze.today/",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19"
 },
 {
  "slug": "timetastic",
  "name": "Timetastic",
  "category": "productivity",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Staff leave planner with team calendar and mobile app",
  "description": "Timetastic is a UK-made staff leave and absence planner with a team calendar, mobile app and calendar sync; a separate Rota & Time Clock subscription covers shifts.",
  "bestFor": [
   "Small UK teams booking holidays",
   "Managers approving leave on mobile",
   "Teams on Slack, Google Workspace or Teams"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://timetastic.co.uk",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19"
 },
 {
  "slug": "wisestamp",
  "name": "WiseStamp",
  "category": "marketing-automation",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Email signature generator and company signature management",
  "description": "WiseStamp creates email signatures for individuals and manages company-wide signatures for Google Workspace, Microsoft 365 and Exchange.",
  "bestFor": [
   "Freelancers needing a professional signature",
   "Small teams syncing Gmail or Outlook",
   "Companies managing signatures centrally"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.wisestamp.com",
  "affiliateUrl": "",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19"
 }
 ,{
  "slug": "melio",
  "name": "Melio",
  "category": "spend-management",
  "network": "Other",
  "status": "not-applied",
  "tagline": "Bill pay and invoicing for US small businesses",
  "description": "Melio lets US small businesses pay vendors and contractors by ACH, card, wire or check, including international payments in USD or local currencies, and get paid through invoices and payment links. It has a free plan and paid plans with accounting sync.",
  "bestFor": [
   "US small businesses paying bills",
   "Paying vendors by card where cards aren't accepted",
   "Teams syncing payables with QuickBooks or Xero"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://meliopayments.com/",
  "affiliateUrl": "",
  "regions": [
   "US"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19"
 }
];

export const competitorProfiles: Record<string, ToolProfile> = {
 "taxjar": {
  "useCases": [
   "vat-tax"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 39,
   "note": "Starter $39/month and Professional $99/month (billed monthly, for 200 orders/month; price rises with order volume); save 10% or more with annual pricing; AutoFile: 2 credits a year on Starter (extra $50 each), 4 on Professional (extra $55); 30-day free trial, no credit card"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "shopify",
   "amazon",
   "woocommerce",
   "bigcommerce",
   "ebay",
   "etsy",
   "walmart",
   "quickbooks",
   "netsuite",
   "square"
  ],
  "benefits": [
   "Real-time US sales tax calculation across 11,000 jurisdictions.",
   "Economic nexus checker, dashboard and alerts.",
   "AutoFile submits your sales tax returns.",
   "30-day free trial with no credit card."
  ],
  "limitations": [
   "Only 2 (Starter) or 4 (Professional) AutoFile credits a year are included; extra filings cost $50 or $55 each.",
   "Starter allows up to 3 data integrations and Professional up to 10.",
   "Built for US sales tax; no Xero integration is listed."
  ],
  "ctaLabel": "Try TaxJar free",
  "complements": [
   "quickbooks"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://www.taxjar.com/pricing",
    "https://www.taxjar.com/product/integration",
    "https://www.taxjar.com/terms-of-service"
   ]
  }
 },
 "stripe-tax": {
  "useCases": [
   "vat-tax"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "usage",
   "note": "Tax Basic: 0.5% per transaction where you're registered (no-code integration) or 50¢ per transaction with the API (10 calculation calls included, then 5¢ each); Tax Complete from $90/month on a 1-year contract; extra fees may apply for registrations and filings outside the US"
  },
  "ease": 5,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "stripe",
   "woocommerce",
   "netsuite",
   "taxjar"
  ],
  "benefits": [
   "Calculates and collects tax on Stripe Billing, Checkout, Invoicing and Payment Links.",
   "Monitors your Stripe transactions against local tax thresholds, with alerts.",
   "Supports over 100 countries and all US states.",
   "Pay as you go with Tax Basic; no monthly fee."
  ],
  "limitations": [
   "Works on Stripe transactions; sales outside Stripe aren't covered.",
   "Filing outside the US goes through partners, with partner pricing.",
   "Tax Complete needs a 1-year contract, and businesses can't be based in some countries, including Türkiye."
  ],
  "ctaLabel": "Learn about Stripe Tax",
  "complements": [
   "stripe"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://stripe.com/tax/pricing",
    "https://stripe.com/tax",
    "https://docs.stripe.com/tax/supported-countries"
   ]
  }
 },
 "a2x": {
  "useCases": [
   "ecommerce-sync",
   "bookkeeping"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 29,
   "note": "Priced per sales channel and monthly orders: most channels (Amazon, Shopify, eBay, Etsy, TikTok Shop, PayPal) from $29/month for up to 200 orders; Walmart from $85/month; A2X Multi for several channels from $95/month; free trial with no card"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "amazon",
   "shopify",
   "ebay",
   "etsy",
   "walmart",
   "tiktok-shop",
   "paypal",
   "xero",
   "quickbooks",
   "sage",
   "netsuite"
  ],
  "benefits": [
   "Auto-categorised summaries of sales, fees and taxes matched to deposits in QuickBooks Online, Xero, Sage or NetSuite.",
   "Tax rules by transaction type, taxable status and country.",
   "Connects Amazon, Shopify, eBay, Etsy, Walmart, TikTok Shop and PayPal.",
   "Free trial with no credit card; most channels from $29 a month."
  ],
  "limitations": [
   "The trial lets you post only your first three entries to your ledger.",
   "Entry plans cap at 200 orders a month; Walmart starts at $85 a month.",
   "The multichannel plan works only with QuickBooks Online or Xero."
  ],
  "ctaLabel": "Try A2X free",
  "complements": [
   "xero"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://www.a2xaccounting.com/pricing",
    "https://www.a2xaccounting.com/terms"
   ]
  }
 },
 "link-my-books": {
  "useCases": [
   "ecommerce-sync",
   "bookkeeping"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "amazon",
   "ebay",
   "shopify",
   "etsy",
   "walmart",
   "tiktok-shop",
   "woocommerce",
   "square",
   "xero",
   "quickbooks"
  ],
  "benefits": [
   "Auto-posts settlements to Xero or QuickBooks Online.",
   "HMRC VAT files attached to each entry in your accounting software.",
   "COGS tracking and profit and loss by channel.",
   "Unlimited Amazon marketplaces and unlimited users; 14-day free trial with no card."
  ],
  "limitations": [
   "Works only with Xero (not Cashbook) and QuickBooks Online; no Sage or NetSuite.",
   "Prices come from an order and channel calculator; we couldn't read them, so confirm before buying.",
   "Plans upgrade automatically when your rolling average order count goes over the limit."
  ],
  "ctaLabel": "Try Link My Books free",
  "complements": [
   "xero"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "pending",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://linkmybooks.com/pricing",
    "https://linkmybooks.com/terms-of-service",
    "https://linkmybooks.com/referral-program-link-my-books"
   ]
  }
 },
 "later": {
  "useCases": [
   "social-media"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 18.75,
   "note": "Starter $18.75/month billed yearly (1 social set of 8 profiles, 1 user, 30 posts per profile); Growth $37.50/month billed yearly (2 social sets, 2 users, 180 posts per profile); Scale $82.50/month billed yearly (6 social sets, 4 users, unlimited posts); 14-day free trial"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "instagram",
   "tiktok",
   "facebook",
   "threads",
   "youtube",
   "pinterest",
   "linkedin",
   "snapchat"
  ],
  "benefits": [
   "Auto-publishing to Instagram, TikTok, Facebook, Threads, Pinterest and LinkedIn.",
   "Visual content calendar for planning posts.",
   "AI caption and idea generation with monthly AI credits.",
   "14-day free trial; Starter from $18.75 a month billed yearly."
  ],
  "limitations": [
   "Starter allows 30 posts per profile and 1 user.",
   "The social inbox for comments and DMs needs Growth or Scale.",
   "No free plan."
  ],
  "ctaLabel": "Try Later free",
  "complements": [
   "buffer"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://later.com/pricing/",
    "https://later.com/terms/",
    "https://later.com/affiliate-program/"
   ]
  }
 },
 "sprout-social": {
  "useCases": [
   "social-media"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 79,
   "note": "Essentials $79 per seat/month billed annually or $99 billed monthly (5 social profiles); Standard, Professional and Advanced from $199 to $399 per seat/month; Enterprise custom; 30-day free trial, no credit card"
  },
  "ease": 4,
  "scalability": 5,
  "support": 5,
  "integrations": [
   "facebook",
   "instagram",
   "linkedin",
   "tiktok",
   "pinterest",
   "threads",
   "x",
   "salesforce"
  ],
  "benefits": [
   "Publishing with optimal send times across major networks.",
   "Profile and post-level reporting.",
   "Trellis AI assistant included for every customer.",
   "30-day free trial with no credit card."
  ],
  "limitations": [
   "Priced per seat, so costs grow with team size.",
   "Essentials and Standard are limited to 5 social profiles.",
   "Brand keyword listening isn't included on Essentials."
  ],
  "ctaLabel": "Try Sprout Social free",
  "complements": [
   "buffer"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://sproutsocial.com/pricing/",
    "https://sproutsocial.com/terms/"
   ]
  }
 },
 "metricool": {
  "useCases": [
   "social-media"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 20,
   "note": "Free plan (1 brand, 20 scheduled posts/month, 30 days of analytics, no LinkedIn or X); Starter from $20/month billed annually or $25 monthly (€16 / €20; up to 5 brands); Advanced from $53/month billed annually or $67 monthly (€43 / €54; up to 15 brands, approvals and API); Custom on request"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "instagram",
   "facebook",
   "tiktok",
   "linkedin",
   "pinterest",
   "youtube",
   "google-business-profile",
   "canva",
   "zapier",
   "make"
  ],
  "benefits": [
   "Free plan with 1 brand, 20 scheduled posts a month and competitor analysis.",
   "Unlimited publishing and unlimited analytics history from Starter.",
   "Analytics for Facebook Ads, Google Ads and TikTok Ads.",
   "Canva and Google Drive integration; Zapier and Make via the API on Advanced."
  ],
  "limitations": [
   "The free plan excludes LinkedIn and X and keeps 30 days of analytics.",
   "X (Twitter) is a paid add-on.",
   "No refunds for the current billing cycle."
  ],
  "ctaLabel": "Start Metricool free",
  "complements": [
   "buffer"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://metricool.com/pricing/",
    "https://metricool.com/legal-terms/",
    "https://metricool.com/affiliate-program/"
   ]
  }
 },
 "otter": {
  "useCases": [
   "meeting-notes"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 8.33,
   "note": "Basic free (300 transcription minutes/month, 30 minutes per conversation, 3 lifetime file imports); Pro $8.33/user/month billed annually or $16.99 monthly (1,200 minutes, 90 minutes per meeting); Business $19.99/user/month billed annually or $30 monthly (unlimited meetings); Enterprise custom"
  },
  "ease": 5,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "zoom",
   "microsoft-teams",
   "google-meet",
   "salesforce",
   "hubspot",
   "zapier"
  ],
  "benefits": [
   "Joins Zoom, Microsoft Teams and Google Meet to write and share notes automatically.",
   "Live transcription with speaker identification in 17 languages.",
   "AI chat within and across meetings.",
   "Free plan with 300 transcription minutes a month."
  ],
  "limitations": [
   "The free plan stops at 30 minutes per conversation and keeps the 25 most recent conversations.",
   "Fees are in US dollars and non-refundable.",
   "Salesforce and HubSpot integrations start on Pro, subject to user limits."
  ],
  "ctaLabel": "Start Otter free",
  "complements": [
   "granola"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://otter.ai/pricing",
    "https://otter.ai/terms-of-service"
   ]
  }
 },
 "fireflies": {
  "useCases": [
   "meeting-notes"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 10,
   "note": "Free (unlimited transcription, limited AI summaries, 400 minutes of storage per team); Pro $10 per seat/month billed annually or $18 monthly; Business $19 per seat/month billed annually or $29 monthly; Enterprise $39 per seat/month, annual only"
  },
  "ease": 5,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "zoom",
   "google-meet",
   "microsoft-teams",
   "zapier",
   "api"
  ],
  "benefits": [
   "Transcription in 100+ languages with real-time notes.",
   "Free plan with unlimited transcription and API access.",
   "Unlimited AI summaries, video recording and unlimited integrations from Pro.",
   "Conversation intelligence and team analytics on Business."
  ],
  "limitations": [
   "The free plan has limited AI summaries and 400 minutes of storage per team.",
   "Priced per seat; Enterprise is annual only.",
   "Unused credits aren't refunded or rolled over."
  ],
  "ctaLabel": "Start Fireflies free",
  "complements": [
   "granola"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://fireflies.ai/pricing",
    "https://fireflies.ai/terms-of-service",
    "https://fireflies.ai/affiliate"
   ]
  }
 },
 "storylane": {
  "useCases": [
   "product-demos"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 40,
   "note": "Free plan (1 creator seat, 1 published demo, unlimited views, lead capture); Starter $40/month billed yearly or $50 monthly (1 seat, extra seats $40); Growth $500/month billed yearly or $625 monthly (5 seats); Premium $1,200/month billed yearly or $1,500 monthly (10 seats); Enterprise custom"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "hubspot",
   "salesforce",
   "zapier"
  ],
  "benefits": [
   "Turns product videos or screenshots into interactive demos.",
   "Personalisation tokens for names, logos and currencies.",
   "Free plan with 1 published demo, unlimited views and lead capture.",
   "HubSpot and Zapier from Starter; Salesforce integration on Premium."
  ],
  "limitations": [
   "The free plan allows only 1 published demo at a time.",
   "Extra seats cost $40 on Starter and $100 on Growth.",
   "Trials of paid plans are requested through sales."
  ],
  "ctaLabel": "Start Storylane free",
  "complements": [
   "guideflow"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://www.storylane.io/plans",
    "https://www.storylane.io/terms-of-service",
    "https://www.storylane.io/partners"
   ]
  }
 },
 "navattic": {
  "useCases": [
   "product-demos"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 500,
   "note": "Starter free (1 seat, 1 demo, unlimited views); Base $500/month billed annually or $600 monthly (5 seats, unlimited HTML demos); Growth $1,200/month billed annually or $1,400 monthly (10 seats); Enterprise custom; startup pricing on request"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "salesforce",
   "hubspot",
   "marketo",
   "slack",
   "gong",
   "outreach",
   "webhooks"
  ],
  "benefits": [
   "Interactive HTML and media demos with an AI copilot.",
   "A/B testing and account identification on paid plans.",
   "Salesforce, HubSpot and Marketo on Base; Gong, Salesloft and Outreach on Growth.",
   "Free Starter plan with 1 demo and unlimited views."
  ],
  "limitations": [
   "The free plan has 1 seat and 1 demo.",
   "Paid plans start at $500 a month billed annually and are bought through sales.",
   "Custom domains and SSO are Growth and above only."
  ],
  "ctaLabel": "Start Navattic free",
  "complements": [
   "guideflow"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://www.navattic.com/pricing",
    "https://www.navattic.com/legal/terms"
   ]
  }
 },
 "vwo": {
  "useCases": [
   "ab-testing",
   "web-analytics"
  ],
  "companySizes": [
   "mid",
   "large"
  ],
  "pricing": {
   "model": "quote",
   "note": "All plans (Growth, Pro, Enterprise) by quote; no free plan; 30-day free trial, no card"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "api"
  ],
  "benefits": [
   "Visual (WYSIWYG) and code editor with unlimited experiments, variations and metrics.",
   "Multi-armed bandit, multivariate and cross-domain testing (Pro).",
   "Behaviour analytics with heatmaps and session recordings.",
   "30-day free trial with no credit card."
  ],
  "limitations": [
   "No public prices.",
   "Behaviour analytics keeps 1 month of data on Growth, 2 on Pro and 3 on Enterprise.",
   "Growth feature experimentation is limited to 10 feature flags and 3 environments."
  ],
  "ctaLabel": "Start a VWO trial",
  "complements": [
   "page-pulse"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://wingify.com/pricing/",
    "https://wingify.com/terms/",
    "https://wingify.com/partners/affiliate/"
   ]
  }
 },
 "hotjar": {
  "useCases": [
   "web-analytics"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 39,
   "note": "Experience Analytics Free (200k monthly sessions, 1 month data retention); Growth from $39/month (13 months retention; 20% off with annual payment in-app); Voice of Customer Growth from $79/month; Pro and Enterprise custom; 30-day money-back guarantee on Growth"
  },
  "ease": 5,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "google-analytics",
   "hubspot",
   "zapier"
  ],
  "benefits": [
   "Session replays, heatmaps, funnels and surveys on every plan.",
   "Free plan with 200,000 monthly sessions.",
   "Growth keeps 13 months of data.",
   "30-day money-back guarantee on Growth plans."
  ],
  "limitations": [
   "The free plan keeps data for only 1 month.",
   "Growth is billed in euros for European customers and dollars elsewhere.",
   "The annual discount doesn't apply when paying by invoice."
  ],
  "ctaLabel": "Start Hotjar free",
  "complements": [
   "page-pulse"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://contentsquare.com/pricing/",
    "https://contentsquare.com/legal/terms-conditions/"
   ]
  }
 },
 "microsoft-clarity": {
  "useCases": [
   "web-analytics"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 0,
   "note": "Free forever, with no traffic limits, no sampling and unlimited sites"
  },
  "ease": 5,
  "scalability": 5,
  "support": 2,
  "integrations": [
   "google-analytics"
  ],
  "benefits": [
   "Free forever with no traffic limits and no sampling.",
   "Session recordings and heatmaps with AI insights.",
   "No limit on the number of sites per account.",
   "Integrates with Google Analytics and cookie consent platforms."
  ],
  "limitations": [
   "Recordings are kept for up to 30 days.",
   "Microsoft provides no support obligation under the terms.",
   "No A/B testing or surveys."
  ],
  "ctaLabel": "Start Clarity free",
  "complements": [
   "page-pulse"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://learn.microsoft.com/en-us/clarity/faq",
    "https://clarity.microsoft.com/terms"
   ]
  }
 },
 "outscraper": {
  "useCases": [
   "find-buyers",
   "contact-data"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "usage",
   "note": "Pay as you go, no subscription: first 500 businesses free each month, then $3 per 1,000 businesses up to 100,000 and $1 per 1,000 above; same tiers for reviews and email and contact enrichment; prepaid credits never expire; a payment method is needed before first use"
  },
  "ease": 4,
  "scalability": 5,
  "support": 3,
  "integrations": [
   "hubspot",
   "zapier",
   "api"
  ],
  "benefits": [
   "Extracts local businesses with emails, websites, phones and addresses from Google Maps.",
   "Enriches lists with emails and contact details.",
   "First 500 businesses free each month, then $3 per 1,000.",
   "Exports to CSV, Excel or JSON, with API access and a HubSpot integration."
  ],
  "limitations": [
   "A payment method is required before first use.",
   "Purchases are non-refundable.",
   "Postpaid invoices are charged to your card after 3 days."
  ],
  "ctaLabel": "Start Outscraper free",
  "complements": [
   "hunter"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://outscraper.com/pricing/",
    "https://outscraper.com/terms-of-service/",
    "https://outscraper.com/google-maps-scraper/"
   ]
  }
 },
 "fathom": {
  "useCases": [
   "consolidation",
   "bookkeeping"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 59,
   "note": "Fathom Pro $59/month for 1 company, plus $59 per extra company; Fathom Portfolio $67/month for 100 companies; Enterprise custom (51+ companies); monthly, no contract; 14-day free trial, no card"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "xero",
   "quickbooks",
   "myob",
   "freeagent",
   "excel"
  ],
  "benefits": [
   "Branded management reports per client.",
   "Three-way cash flow forecasting.",
   "Multi-currency consolidations with eliminations, for up to 300 entities.",
   "14-day free trial with no credit card; monthly, no contract."
  ],
  "limitations": [
   "Fees are billed in advance and non-refundable, with no partial-month credits.",
   "Cancellation only counts when done in the app.",
   "No free plan."
  ],
  "ctaLabel": "Try Fathom free",
  "complements": [
   "xero"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://www.fathomhq.com/pricing",
    "https://www.fathomhq.com/terms"
   ]
  }
 },
 "better-stack": {
  "useCases": [
   "uptime-monitoring"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "note": "Free plan (10 monitors and heartbeats, 1 status page, Slack and email alerts); extra 50 monitors $25/month ($21/month billed annually); on-call responder $34 per licence/month ($29 billed annually); extra status page $15/month ($12 billed annually); 60-day money-back guarantee"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "slack",
   "microsoft-teams",
   "zapier",
   "webhooks",
   "api",
   "terraform"
  ],
  "benefits": [
   "Checks as often as every 30 seconds from multiple locations, with SSL monitoring.",
   "Unlimited phone call alerts and on-call scheduling.",
   "Free plan with 10 monitors, 1 status page and Slack and email alerts.",
   "Zapier, webhooks, REST API and a Terraform provider."
  ],
  "limitations": [
   "Usage-based pricing: extra monitors, responders and status pages are each charged separately.",
   "The free plan keeps logs for only 3 days.",
   "White-label status pages cost $250 a month ($208 billed annually)."
  ],
  "ctaLabel": "Start Better Stack free",
  "complements": [
   "uptimerobot"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://betterstack.com/pricing",
    "https://betterstack.com/terms"
   ]
  }
 },
 "pingdom": {
  "useCases": [
   "uptime-monitoring",
   "web-analytics"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 16.5,
   "note": "Synthetic Monitoring from $16.5/month billed annually ($198/year for 10 uptime checks, 1 advanced check, 50 SMS alerts); Real User Monitoring from $16.5/month billed annually (100,000 page views); no free plan; 30-day free trial"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "slack",
   "pagerduty",
   "opsgenie",
   "webhooks",
   "api"
  ],
  "benefits": [
   "Uptime, page speed and multi-step transaction monitoring.",
   "Real user monitoring with 13-month data retention.",
   "Public status pages and reports, with unlimited users.",
   "30-day free trial including synthetic and real user monitoring."
  ],
  "limitations": [
   "No free plan.",
   "The base plan includes only 10 uptime checks and 50 SMS alerts.",
   "Real user monitoring is priced by page views."
  ],
  "ctaLabel": "Try Pingdom free",
  "complements": [
   "uptimerobot"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://www.pingdom.com/pricing/",
    "https://www.pingdom.com/product/alerting/"
   ]
  }
 },
 "statuscake": {
  "useCases": [
   "uptime-monitoring"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "note": "Free plan (10 uptime monitors, 5-minute intervals); Superior £12.49/month billed annually or £14.99 monthly (100 monitors, 1-minute intervals); Business £41.66/month billed annually or £49.99 monthly; Enterprise custom; 7-day free trial, no card"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "slack",
   "microsoft-teams",
   "pagerduty",
   "opsgenie",
   "datadog",
   "discord",
   "telegram",
   "webhooks"
  ],
  "benefits": [
   "Free plan with 10 uptime monitors plus page speed, domain and SSL monitors.",
   "Superior covers 100 monitors at 1-minute intervals and 50 SSL monitors.",
   "Alerts on 14 platforms, including Slack, Microsoft Teams, PagerDuty and phone calls.",
   "7-day free trial on any plan, no credit card."
  ],
  "limitations": [
   "The free plan checks every 5 minutes and has no server monitors.",
   "Superior includes 1 team member; Business 9.",
   "Invoice-paid yearly plans must be cancelled well before renewal."
  ],
  "ctaLabel": "Start StatusCake free",
  "complements": [
   "uptimerobot"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://www.statuscake.com/pricing/",
    "https://www.statuscake.com/terms-and-conditions/",
    "https://www.statuscake.com/integrations/"
   ]
  }
 },
 "senja": {
  "useCases": [
   "reviews"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 29,
   "note": "Free plan (15 video and text testimonials); Starter $29/month (unlimited testimonials, 3 forms, 1 project); Pro $59/month (unlimited forms, 5 projects); yearly billing gives 2 months free"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "stripe",
   "zapier",
   "webhooks",
   "api"
  ],
  "benefits": [
   "Collects video and text testimonials with branded forms.",
   "Imports social proof from 18 social media and review sites.",
   "Unlimited testimonial widgets and walls of love.",
   "Free plan with 15 testimonials; Starter from $29 a month."
  ],
  "limitations": [
   "On the free plan, testimonials beyond 15 are hidden.",
   "Rich snippets and translation are Pro-only.",
   "Zapier and webhooks start on Starter."
  ],
  "ctaLabel": "Start Senja free",
  "complements": [
   "truereview"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://senja.io/pricing",
    "https://senja.io/legal/terms-of-service"
   ]
  }
 },
 "testimonial-to": {
  "useCases": [
   "reviews"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 25,
   "note": "Free plan (2 video and 10 text testimonials in total); Starter $25/month billed annually ($300/year); Ultimate $50/month per space billed annually ($600/year); Ultimate + $95/month per space billed annually; Enterprise custom; 7-day free trial on every paid plan"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "zapier",
   "make",
   "webhooks",
   "api",
   "webflow",
   "wordpress"
  ],
  "benefits": [
   "Wall of Love widgets for your website.",
   "Imports from social media and 10+ review sites.",
   "Brand Monitor (2,000 mentions) and 1,000 automated invitations on higher plans.",
   "7-day free trial on every paid plan."
  ],
  "limitations": [
   "Starter keeps only 2 video testimonials in total.",
   "Videos are limited to 2 minutes on Free and Starter.",
   "Ultimate is priced per space; extra spaces cost more."
  ],
  "ctaLabel": "Try Testimonial.to free",
  "complements": [
   "truereview"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://testimonial.to/pricing",
    "https://testimonial.to/affiliates"
   ]
  }
 },
 "trustpilot": {
  "useCases": [
   "reviews"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 319,
   "note": "Free plan (50 automated invitations/month, 1 user); Plus from $319/month per domain billed annually; Premium from $799/month per domain billed annually; Enterprise by quote; 12-month prepaid contracts; 14-day free trial of Plus"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "shopify",
   "salesforce",
   "api"
  ],
  "benefits": [
   "Reviews on an independent public platform with a TrustScore.",
   "Review invitations and collection widgets for your site.",
   "Free plan with 50 automated invitations a month.",
   "Premium adds AI visibility tracking and analytics."
  ],
  "limitations": [
   "Paid plans are priced per domain on 12-month prepaid contracts.",
   "API access is an add-on from Premium.",
   "Final prices depend on a quote based on traffic and revenue."
  ],
  "ctaLabel": "Start Trustpilot free",
  "complements": [
   "truereview"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://business.trustpilot.com/pricing"
   ]
  }
 },
 "rewardful": {
  "useCases": [
   "referral-programs"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 49,
   "note": "Starter $49/month or $490/year (up to $7,500/month affiliate revenue); Growth $99/month or $990/year (up to $15,000); Enterprise from $149/month; 0% transaction fee; 14-day free trial"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "stripe",
   "paddle",
   "paypal",
   "wise",
   "api"
  ],
  "benefits": [
   "Two-way Stripe sync, plus Paddle support.",
   "Coupon code tracking and double-sided incentives.",
   "Self-referral fraud detection.",
   "0% transaction fee on affiliate revenue; 14-day free trial."
  ],
  "limitations": [
   "Plans are capped by affiliate-attributed revenue.",
   "Starter allows 1 campaign and up to 2 team members.",
   "A branded portal and custom domain aren't included on Starter."
  ],
  "ctaLabel": "Try Rewardful free",
  "complements": [
   "reditus"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://www.rewardful.com/pricing",
    "https://www.rewardful.com/terms"
   ]
  }
 },
 "firstpromoter": {
  "useCases": [
   "referral-programs"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 49,
   "note": "Starter $49/month or $490/year (up to $5,000/month affiliate revenue, 1,000 affiliates, 3 campaigns); Business $99/month or $990/year (up to $15,000/month); Enterprise custom; 14-day free trial, no card"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "stripe",
   "paddle",
   "chargebee",
   "recurly",
   "braintree",
   "kajabi",
   "zapier",
   "make",
   "paypal",
   "wise"
  ],
  "benefits": [
   "Integrates with Stripe, Paddle, Chargebee, Recurly and Braintree.",
   "Multi-tier commissions up to 3 levels and cookies up to 9,999 days.",
   "Payouts by PayPal, Wise, Stripe, crypto and bank transfer.",
   "14-day free trial with no credit card."
  ],
  "limitations": [
   "Starter is capped at 1,000 affiliates and 3 campaigns.",
   "A custom dashboard domain starts on Business.",
   "White-labelling and SSO are Enterprise only."
  ],
  "ctaLabel": "Try FirstPromoter free",
  "complements": [
   "reditus"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://firstpromoter.com/pricing",
    "https://firstpromoter.com/affiliate-program"
   ]
  }
 },
 "tolt": {
  "useCases": [
   "referral-programs"
  ],
  "companySizes": [
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 99,
   "note": "Growth $99/month billed monthly (up to $20k/month partner revenue); Pro $199/month (up to $50k); Enterprise custom; yearly billing gives 2 months free; auto payouts 2% of the amount paid; 14-day free trial, no card"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "stripe",
   "paddle",
   "chargebee",
   "paypal",
   "wise",
   "webhooks",
   "api"
  ],
  "benefits": [
   "Unlimited affiliates and referrals.",
   "Branded portal on your own domain.",
   "W-9 and W-8 tax forms and 1099 filing.",
   "14-day free trial with no card, and a 30-day refund."
  ],
  "limitations": [
   "Automatic payouts cost 2% of what's paid out.",
   "Fraud protection and removing Tolt branding are Pro-only.",
   "No free plan."
  ],
  "ctaLabel": "Try Tolt free",
  "complements": [
   "reditus"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://tolt.com/pricing"
   ]
  }
 },
 "smith-ai": {
  "useCases": [
   "calling",
   "ai-voice",
   "scheduling"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 50,
   "note": "AI Receptionist Basic $50/month (25 calls, then $3 per call); Pro from $150/month (75 calls); Custom from $500/month; human receptionists from $300/month (30 calls); month-to-month with 30 days' notice; 30-day money-back guarantee"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "hubspot",
   "salesforce",
   "clio",
   "zapier",
   "calendly"
  ],
  "benefits": [
   "24/7 AI call handling with lead qualification and intake.",
   "Appointment booking and custom call routing.",
   "Transfer to a live North America-based receptionist at any time.",
   "Call details sent to HubSpot, Salesforce, Clio or Zapier."
  ],
  "limitations": [
   "Billed per call, and answered spam calls count toward the quota.",
   "AI Basic has no live support and no custom integrations.",
   "30 days' notice to cancel; human receptionist plans start at $300 a month."
  ],
  "ctaLabel": "Start with Smith.ai",
  "complements": [
   "aircall"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://smith.ai/pricing/ai-receptionist",
    "https://smith.ai/pricing/receptionists",
    "https://smith.ai/partners"
   ]
  }
 },
 "rosie": {
  "useCases": [
   "calling",
   "ai-voice",
   "scheduling"
  ],
  "companySizes": [
   "solo",
   "small"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 49,
   "note": "Professional $49/month (250 minutes); Scale $149/month (1,000 minutes); Growth $299/month (2,000 minutes); annual billing gives 2 months free; website chat free; 7-day free trial"
  },
  "ease": 5,
  "scalability": 3,
  "support": 4,
  "integrations": [
   "google-calendar",
   "calendly",
   "zapier",
   "shopify"
  ],
  "benefits": [
   "24/7 AI answering in English and Spanish on every call.",
   "Books appointments on your calendar and warm-transfers calls (Scale and above).",
   "Pick your area code, with iOS and Android apps and spam detection.",
   "7-day free trial; Professional from $49 a month."
  ],
  "limitations": [
   "Only for use in the United States and Canada, including callers.",
   "Plans are capped by minutes; calendar booking needs Scale ($149 a month) or higher.",
   "English and Spanish only."
  ],
  "ctaLabel": "Try Rosie free",
  "complements": [
   "aircall"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://heyrosie.com/pricing",
    "https://heyrosie.com/legal/terms"
   ]
  }
 },
 "uscreen": {
  "useCases": [
   "website",
   "webinars"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 49,
   "note": "Starter $49/month (monthly only, up to 100 subscribers, no subscriber fee); Growth $149/month billed annually or $199 monthly plus $1.99 per subscriber; App Essentials $449/month billed annually or $499 monthly plus $0.99 per subscriber; Custom by quote; 14-day free trial"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "stripe",
   "paypal",
   "zapier",
   "mailchimp"
  ],
  "benefits": [
   "Netflix-style catalogue and storefront on every plan.",
   "Subscriptions, one-off sales, payments, payouts and taxes handled for you.",
   "Built-in livestreaming with one live hour included.",
   "14-day free trial; branded apps in the App Store and Google Play on App Essentials."
  ],
  "limitations": [
   "Starter is capped at 100 subscribers and uses a Uscreen domain.",
   "Growth and App Essentials add a fee per subscriber.",
   "Branded apps start at $449 a month and need a sales call."
  ],
  "ctaLabel": "Try Uscreen free",
  "complements": [
   "webinargeek"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://www.uscreen.tv/pricing/",
    "https://www.uscreen.tv/partners/"
   ]
  }
 },
 "passion-io": {
  "useCases": [
   "website"
  ],
  "companySizes": [
   "solo",
   "small"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 119,
   "note": "Launch $119/month billed yearly (250 users, 3.9% payment fee); Scale $279/month billed yearly (1,000 users, 2.7%); Expand $599/month billed yearly (unlimited users, own App Store listing, 2.0%); Plus by quote; monthly billing costs up to 20% more; 30-day money-back guarantee for first-time subscribers"
  },
  "ease": 4,
  "scalability": 3,
  "support": 4,
  "integrations": [
   "stripe",
   "calendly",
   "typeform",
   "zapier",
   "kajabi"
  ],
  "benefits": [
   "Every plan includes your own branded app and a context-aware AI coach.",
   "Interactive products, exercises, check-ins and challenges with a leaderboard.",
   "Subscriptions, memberships, one-time or free products.",
   "30-day money-back guarantee for first-time subscribers."
  ],
  "limitations": [
   "Launch is capped at 250 users, 25 videos and 3 products.",
   "Your own App Store listing starts on Expand ($599 a month billed yearly).",
   "Payment fees of 2.0–3.9% on top of Apple, Google and Stripe fees."
  ],
  "ctaLabel": "Start with Passion.io",
  "complements": [
   "webinargeek"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://passion.io/pricing",
    "https://passion.io/terms-of-service",
    "https://passion.io/partners"
   ]
  }
 },
 "apptweak": {
  "useCases": [
   "aso",
   "app-intelligence"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 79,
   "note": "Essential from $79/month billed monthly ($949/year billed annually); Grow from $299/month ($3,590/year); Expand from $549/month ($6,590/year); Enterprise by quote; 7-day free trial; Apple Ads Campaign Manager free up to $25,000/month ad spend"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "app-store-connect",
   "google-play-console",
   "slack",
   "appsflyer",
   "adjust",
   "branch"
  ],
  "benefits": [
   "12+ keyword research tools on a database of over 30 million keywords in 100+ countries.",
   "Connects App Store Connect and Google Play Console to show real store data next to keyword rankings.",
   "Slack and email alerts, plus AppsFlyer, Adjust, Branch and Singular integrations.",
   "7-day free trial; the Apple Ads Campaign Manager is free up to $25,000 a month in ad spend."
  ],
  "limitations": [
   "Keyword limits and history grow by plan (500 keywords and 6 months of history on Essential).",
   "All ranked keywords analysis, Apple Ads keyword intelligence and SSO are Enterprise-only.",
   "Business plans are paid by card or PayPal; wire transfer is for Enterprise only."
  ],
  "ctaLabel": "Try AppTweak free",
  "complements": [
   "appscreens",
   "appsflyer"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://www.apptweak.com/en/pricing",
    "https://www.apptweak.com/en/legal/terms-of-services",
    "https://www.apptweak.com/en/about/partners"
   ]
  }
 },
 "mobileaction": {
  "useCases": [
   "aso",
   "app-intelligence"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 12.5,
   "note": "Lite $15/month ($12.5/month billed yearly); Basic $69/month ($59/month billed yearly); Pro $239/month ($199/month billed yearly); Enterprise by quote; 7-day trial on Basic and Pro (card required); Apple Ads campaign tool free up to $10,000/month ad spend"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "app-store-connect",
   "google-play-console",
   "slack"
  ],
  "benefits": [
   "Keyword research with AI-powered suggestions, volume and difficulty scores.",
   "Metadata optimisation tool and a localization performance report.",
   "Lite plan from $12.5 a month billed yearly.",
   "Apple Ads campaign tool free up to $10,000 a month in ad spend."
  ],
  "limitations": [
   "Lite covers 100 keywords, 5 apps, 3 months of history and 1 seat.",
   "Ad creative insights, paid keyword insights and SSO are Enterprise-only.",
   "The 7-day trial needs billing details and is one per user per product."
  ],
  "ctaLabel": "Try MobileAction",
  "complements": [
   "appscreens",
   "adjust"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://www.mobileaction.co/pricing/",
    "https://www.mobileaction.co/terms-of-service/",
    "https://helpcenter.mobileaction.co/en/integrations",
    "https://advertising.inmobi.com/company/press/inmobi-acquires-mobileaction-leading-ai-platform-for-ios-growth"
   ]
  }
 },
 "sensor-tower": {
  "useCases": [
   "app-intelligence",
   "market-research",
   "competitor-intel"
  ],
  "companySizes": [
   "mid",
   "large"
  ],
  "pricing": {
   "model": "quote",
   "note": "Custom pricing by quote on an annual subscription; free account for tracking your own apps"
  },
  "ease": 3,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "api",
   "snowflake",
   "slack",
   "salesforce"
  ],
  "benefits": [
   "Estimates of app downloads, revenue, active users, retention, ratings and reviews.",
   "Ad intelligence with ad spend, impressions and share of voice, plus web and video game insights.",
   "Data by API, scheduled feed, Snowflake or alerts, with Slack and Salesforce integrations.",
   "Owns data.ai (formerly App Annie) since 2024 and AppMagic since 2026."
  ],
  "limitations": [
   "No public prices; sold on annual subscriptions through sales.",
   "Built for larger teams; small apps may find it more than they need.",
   "The Salesforce app is only for customers with certain data products."
  ],
  "ctaLabel": "Request a Sensor Tower demo",
  "complements": [
   "apptweak",
   "amplitude"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://sensortower.com/demo",
    "https://sensortower.com/product/connect",
    "https://sensortower.com/tos",
    "https://sensortower.com/press/press-release-sensor-tower-acquires-market-intelligence-platform-data-ai"
   ]
  }
 },
 "appfigures": {
  "useCases": [
   "aso",
   "app-intelligence",
   "reviews"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 7.99,
   "note": "Free Starter plan; Connect $9.99/month ($7.99/month billed annually), Monitor $44.99/month, Optimize $149.99/month, Boost $399.99/month; Market Intelligence from $599.99/month; free trial of Optimize, no card"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "app-store-connect",
   "google-play-console",
   "slack",
   "dropbox",
   "api"
  ],
  "benefits": [
   "Consolidates downloads, revenue, subscriptions, spend and payouts for all your apps.",
   "Tracks keyword rankings and reveals competitors' Apple Ads keywords.",
   "Reply to reviews from the same dashboard.",
   "Free Starter plan, and a no-card free trial of the Optimize plan."
  ],
  "limitations": [
   "Keyword and competitor limits depend on the plan (Monitor: 100 keywords, no competitors).",
   "5 connected apps included, then $1.99 each.",
   "Charges are not refundable; rankings update hourly only on higher plans."
  ],
  "ctaLabel": "Try Appfigures free",
  "complements": [
   "appscreens",
   "revenuecat"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://appfigures.com/platform/pricing",
    "https://appfigures.com/terms",
    "https://appfigures.com/analytics/integrations"
   ]
  }
 },
 "localazy": {
  "useCases": [
   "localization"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 34,
   "note": "Free up to 200 source keys; Professional $34/month billed annually ($41 monthly); Autopilot $78/month billed annually ($94 monthly); Business $175/month billed annually ($210 monthly); 14-day trial of Business, no card"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "figma",
   "github",
   "gitlab",
   "android",
   "ios",
   "flutter",
   "react-native",
   "wordpress",
   "shopify",
   "zapier"
  ],
  "benefits": [
   "Free plan up to 200 source keys, with unlimited seats, projects and languages.",
   "In-context AI translations with DeepL, Google Translate, Amazon Translate and Azure.",
   "Integrations for Figma, GitHub Actions, GitLab, Android, iOS, Flutter, React Native and Unity.",
   "Translates App Store and Google Play descriptions too."
  ],
  "limitations": [
   "Professional excludes webhooks, automations and third-party integrations such as Figma.",
   "Branching and CSV import and export are Business and Enterprise only.",
   "SSO and audit logs are Enterprise only."
  ],
  "ctaLabel": "Try Localazy free",
  "complements": [
   "appscreens",
   "apptweak"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://localazy.com/pricing",
    "https://localazy.com/compare-plans",
    "https://localazy.com/integrations",
    "https://localazy.com/terms-and-conditions"
   ]
  }
 },
 "appscreens": {
  "useCases": [
   "app-screenshots",
   "aso"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 8.25,
   "note": "Free for your own app; Pro $8.25/month billed annually ($99/year); Scale $15/month billed annually ($180/year)"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "app-store-connect",
   "google-play-console",
   "api"
  ],
  "benefits": [
   "Screenshots for every iOS and Android device size.",
   "Translates and localises into 80+ languages.",
   "Direct upload to App Store Connect and Google Play Console on paid plans.",
   "Free for your own app, with no card required."
  ],
  "limitations": [
   "The free plan has 1 saved project, up to 5 screens and no localizations.",
   "Client work needs the Scale plan's extended licence.",
   "Monthly-billing prices aren't shown on the pricing page."
  ],
  "ctaLabel": "Try AppScreens free",
  "complements": [
   "apptweak",
   "localazy"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://appscreens.com/pricing",
    "https://appscreens.com/terms",
    "https://appscreens.com/licence",
    "https://appscreens.com/blog/appscreens-affiliate"
   ]
  }
 },
 "amplitude": {
  "useCases": [
   "app-analytics",
   "web-analytics"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "note": "Free up to 2M events/month; Plus starts at $0 for the first 2M events/month (card required); Growth and Enterprise by quote; eligible startups get a free year of Growth"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "ios",
   "android",
   "react-native",
   "flutter",
   "unity",
   "snowflake",
   "bigquery",
   "segment"
  ],
  "benefits": [
   "Free plan with 2 million events a month, no credit card.",
   "Product and web analytics, session replay for web and mobile, and unlimited feature flags.",
   "SDKs for iOS, Android, React Native, Flutter and Unity; Snowflake and BigQuery integrations.",
   "Startups with under $10M in funding and fewer than 20 employees get a free year of Growth."
  ],
  "limitations": [
   "The free plan has 10 saved charts, 1 year of data and no behavioural cohorts or support.",
   "A/B testing, SSO and project-level permissions need Growth or Enterprise.",
   "Growth and Enterprise are priced by quote."
  ],
  "ctaLabel": "Try Amplitude free",
  "complements": [
   "appsflyer",
   "revenuecat"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://amplitude.com/pricing",
    "https://amplitude.com/docs/sdks",
    "https://amplitude.com/terms",
    "https://amplitude.com/affiliates"
   ]
  }
 },
 "mixpanel": {
  "useCases": [
   "app-analytics",
   "web-analytics"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 50,
   "note": "Free up to 1M events/month; Growth from $0 for 2M events/month, for example $50/month for 2.5M events billed monthly or $75/month for 3M events billed annually; Enterprise by quote"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "ios",
   "android",
   "react-native",
   "flutter",
   "unity",
   "snowflake",
   "bigquery",
   "segment"
  ],
  "benefits": [
   "Free plan with 1 million events a month, unlimited seats and 10,000 session replays.",
   "Funnels and retention analysis, session replay, experiments and feature flags.",
   "Warehouse connectors for Snowflake, BigQuery, Databricks, Redshift and Postgres.",
   "Open-source SDKs for iOS, Android, React Native, Flutter and Unity."
  ],
  "limitations": [
   "The free plan is capped at 1 million events and 10 active feature flags a month.",
   "Warehouse connectors need a paid plan.",
   "SCIM, anomaly detection and unlimited alerts are Enterprise only."
  ],
  "ctaLabel": "Try Mixpanel free",
  "complements": [
   "appsflyer",
   "revenuecat"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://mixpanel.com/pricing/",
    "https://docs.mixpanel.com/docs/tracking-methods/warehouse-connectors",
    "https://mixpanel.com/legal/terms-of-use/",
    "https://mixpanel.com/partners/"
   ]
  }
 },
 "appsflyer": {
  "useCases": [
   "mobile-attribution"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "usage",
   "note": "Zero plan free (owned media only); Growth pay-as-you-go at $0.07 per conversion after 12,000 free conversions in the first year; Enterprise by quote; organic installs are free"
  },
  "ease": 3,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "ios",
   "android",
   "react-native",
   "flutter",
   "unity",
   "bigquery",
   "snowflake",
   "segment"
  ],
  "benefits": [
   "Mobile and multi-touch attribution with SKAN Conversion Studio for iOS.",
   "Deferred deep linking, smart banners and fraud protection (Protect360).",
   "First 12,000 conversions free, then $0.07 per conversion; organic installs are never charged.",
   "SDKs for Android, iOS, React Native, Unity and Flutter; Data Locker to BigQuery and Snowflake."
  ],
  "limitations": [
   "The free Zero plan isn't suitable for apps with paid campaigns.",
   "Premium add-ons such as API access, Protect360 and Data Locker cost extra after a 30-day trial.",
   "Enterprise pricing is by quote."
  ],
  "ctaLabel": "Start with AppsFlyer",
  "complements": [
   "amplitude",
   "revenuecat"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://www.appsflyer.com/pricing/",
    "https://dev.appsflyer.com/hc/docs/getting-started",
    "https://www.appsflyer.com/legal/msa/"
   ]
  }
 },
 "adjust": {
  "useCases": [
   "mobile-attribution"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "note": "Base free for the first year (up to 1,500 monthly conversions); Core and Enterprise by quote; iOS and SKAN measurement included"
  },
  "ease": 3,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "ios",
   "android",
   "react-native",
   "flutter",
   "unity",
   "segment"
  ],
  "benefits": [
   "Click and impression attribution with unlimited organic installs, impressions and clicks.",
   "iOS and SKAdNetwork measurement included at no extra charge.",
   "Direct and deferred deep linking, with unlimited raw data access.",
   "Data centres in Germany, the Netherlands and the US."
  ],
  "limitations": [
   "Base is free for 12 months, up to 1,500 attributions a month, with English email support only.",
   "Fraud prevention, TrueLink and other growth tools are paid add-ons on Core and Enterprise.",
   "Core and Enterprise pricing is by quote; SSO and 2FA are add-ons."
  ],
  "ctaLabel": "Sign up for Adjust free",
  "complements": [
   "amplitude",
   "revenuecat"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://www.adjust.com/pricing/",
    "https://dev.adjust.com/en/sdk",
    "https://www.adjust.com/terms/general-terms-and-conditions/"
   ]
  }
 },
 "branch": {
  "useCases": [
   "mobile-attribution"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "quote",
   "note": "Basics starts with a free trial; Essentials and Enterprise by quote (no public prices)"
  },
  "ease": 3,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "ios",
   "android",
   "react-native",
   "flutter",
   "unity",
   "segment"
  ],
  "benefits": [
   "Deferred deep linking keeps the context of a user's tap through the app install.",
   "Branded links and dynamic routing across web, email and social.",
   "Real-time measurement, multi-touch attribution and SKAN tools.",
   "Meta, Google, Apple Search Ads and TikTok measurement partner badges."
  ],
  "limitations": [
   "No public prices.",
   "Basics allows only 3 ad partners, 3 data webhooks and 3 postbacks.",
   "CTV and OTT attribution is Enterprise-only."
  ],
  "ctaLabel": "Try Branch",
  "complements": [
   "amplitude",
   "revenuecat"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://www.branch.io/pricing/",
    "https://www.branch.io/products/deep-linking/",
    "https://legal.branch.io/saas/branch-saas-main-services-agreement/"
   ]
  }
 },
 "revenuecat": {
  "useCases": [
   "app-subscriptions"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "note": "Free up to $2,500 monthly tracked revenue, then 1% of tracked revenue; Enterprise custom"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "ios",
   "android",
   "react-native",
   "flutter",
   "unity",
   "stripe",
   "paddle",
   "appsflyer",
   "adjust",
   "amplitude",
   "mixpanel"
  ],
  "benefits": [
   "Free until $2,500 in monthly tracked revenue, then 1% of what you track.",
   "Unified subscription backend for iOS, Android, web and more.",
   "Paywall editor with templates, A/B tests and full-funnel analytics.",
   "Integrates with Stripe, Paddle, AppsFlyer, Adjust, Amplitude, Mixpanel and Braze."
  ],
  "limitations": [
   "The 1% fee is on gross revenue, before the Apple or Google cut.",
   "Without a card on file, parts of the product stop working above $2,500 a month.",
   "The Growth Tools-only option goes through sales."
  ],
  "ctaLabel": "Start RevenueCat free",
  "complements": [
   "amplitude",
   "appsflyer"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://www.revenuecat.com/pricing",
    "https://www.revenuecat.com/docs/getting-started/installation",
    "https://www.revenuecat.com/terms",
    "https://www.revenuecat.com/partners/services-partner-program"
   ]
  }
 },
 "adapty": {
  "useCases": [
   "app-subscriptions"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "note": "Free under $5,000 monthly revenue, then 1% of monthly tracked revenue; Enterprise custom"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "ios",
   "android",
   "flutter",
   "react-native",
   "unity",
   "stripe",
   "paddle",
   "appsflyer",
   "amplitude",
   "firebase"
  ],
  "benefits": [
   "Free while you earn under $5,000 a month; then 1% of monthly tracked revenue.",
   "Flow and paywall builder with 50+ templates and an AI generator.",
   "A/B tests on prices, paywalls and onboarding flows.",
   "Live revenue, MRR, churn, ARPU and conversion metrics."
  ],
  "limitations": [
   "Once billing starts it continues even if revenue later falls below $5,000.",
   "If a payment fails, dashboard access is restricted until it's fixed.",
   "Live chat support is only for paying customers."
  ],
  "ctaLabel": "Start Adapty free",
  "complements": [
   "amplitude",
   "appsflyer"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://adapty.io/pricing/",
    "https://adapty.io/terms/",
    "https://adapty.io/partnerships/"
   ]
  }
 },
 "qonversion": {
  "useCases": [
   "app-subscriptions"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "note": "Free up to $7,000 monthly tracked revenue, then 0.8% of all tracked revenue; Enterprise custom"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "ios",
   "android",
   "flutter",
   "react-native",
   "unity",
   "stripe",
   "paddle",
   "appsflyer",
   "adjust",
   "amplitude",
   "mixpanel"
  ],
  "benefits": [
   "Free up to $7,000 in monthly tracked revenue, with every feature included.",
   "After that, 0.8% of tracked revenue (for example $64 a month at $8,000).",
   "No-code paywall builder and experiments on paywalls, prices and onboarding.",
   "Unlimited apps and seats."
  ],
  "limitations": [
   "Above $7,000 the fee applies to all tracked revenue, not just the part above it.",
   "Its terms allow suspension with 10 business days' notice and cap liability at $100.",
   "Enterprise is priced by quote."
  ],
  "ctaLabel": "Start Qonversion free",
  "complements": [
   "amplitude",
   "appsflyer"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://qonversion.io/pricing",
    "https://qonversion.io/terms-of-service",
    "https://qonversion.io/partners"
   ]
  }
 },
 "onesignal": {
  "useCases": [
   "push-notifications"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 19,
   "note": "Free plan (mobile push for up to 1,000 monthly active users, 10,000 emails/month); Growth from $19/month plus usage ($0.012 per mobile monthly active user); Professional and Enterprise by quote"
  },
  "ease": 5,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "ios",
   "android",
   "react-native",
   "flutter",
   "unity",
   "amplitude",
   "mixpanel",
   "segment",
   "revenuecat"
  ],
  "benefits": [
   "Mobile and web push, in-app messages, email and SMS from one place.",
   "Visual journey builder for cross-channel flows and A/B tests.",
   "Free plan for up to 1,000 monthly active users on mobile push.",
   "SDKs for native, React Native, Flutter, Unity and more; integrates with Amplitude, Mixpanel and RevenueCat."
  ],
  "limitations": [
   "Free keeps 30 days of reporting and Growth 90 days.",
   "Frequency capping is Enterprise only; webhook steps need an annual plan.",
   "Professional and Enterprise are annual contracts priced by quote."
  ],
  "ctaLabel": "Start OneSignal free",
  "complements": [
   "revenuecat",
   "amplitude"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://onesignal.com/pricing",
    "https://documentation.onesignal.com/docs/en/mobile-sdk-setup",
    "https://onesignal.com/tos",
    "https://onesignal.com/partners"
   ]
  }
 },
 "braze": {
  "useCases": [
   "push-notifications"
  ],
  "companySizes": [
   "mid",
   "large"
  ],
  "pricing": {
   "model": "quote",
   "note": "Quote only, based on monthly active users and action credits; no free plan; 14-day free trial"
  },
  "ease": 3,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "ios",
   "android",
   "react-native",
   "flutter",
   "unity",
   "revenuecat"
  ],
  "benefits": [
   "Push, in-app messages, banners, content cards, email, SMS and WhatsApp in every tier.",
   "Campaigns and Canvases for cross-channel journeys, with experimentation.",
   "SDKs for Web, Android, Swift, React Native, Flutter, Unity and more.",
   "14-day free trial."
  ],
  "limitations": [
   "No free plan and no public prices.",
   "Sold on contracts with a pool of action credits.",
   "Built for larger teams; small apps may find it more than they need."
  ],
  "ctaLabel": "Start a Braze trial",
  "complements": [
   "revenuecat",
   "amplitude"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://www.braze.com/pricing",
    "https://www.braze.com/docs/developer_guide/sdk_integration",
    "https://www.braze.com/company/legal/terms"
   ]
  }
 },
 "ahrefs": {
  "useCases": [
   "seo",
   "competitor-intel"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 29,
   "note": "Starter $29/month; Lite $129/month; Standard $249/month; Advanced $449/month (monthly prices; up to 17% off when paid annually); Enterprise by quote; Ahrefs Free for website owners"
  },
  "ease": 3,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "google-search-console",
   "looker-studio"
  ],
  "benefits": [
   "Site Explorer, Keywords Explorer, Site Audit and Rank Tracker are included from the Lite plan.",
   "Brand Radar tracks how brands appear in AI answers from Google, ChatGPT, Gemini, Perplexity and Claude.",
   "API and MCP access on every plan.",
   "Ahrefs Free gives website owners limited access to Site Explorer and Site Audit."
  ],
  "limitations": [
   "No free trial and no refunds in general.",
   "Lite has a 1,000-credit cap per user; Looker Studio connectors need Advanced ($449/month).",
   "Rank Tracker updates weekly on all plans; extra users cost extra each month."
  ],
  "ctaLabel": "Visit Ahrefs",
  "complements": [
   "semrush",
   "search-atlas"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://ahrefs.com/pricing",
    "https://ahrefs.com/legal/terms",
    "https://ahrefs.com/google-data-studio-connectors",
    "https://ahrefs.com/gsc-insights"
   ]
  }
 },
 "se-ranking": {
  "useCases": [
   "seo",
   "competitor-intel"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 103.2,
   "note": "Core $103.20–$129/month (lower price with annual billing; 10 projects, 2,000 keywords tracked daily); Growth $223.20–$279/month; Enterprise custom; 14-day free trial, no card"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "google-analytics",
   "google-search-console",
   "looker-studio",
   "wordpress",
   "wix",
   "zapier",
   "make"
  ],
  "benefits": [
   "Rank tracking runs daily, not weekly.",
   "Keyword, competitor and backlink research, website audits and local SEO in one plan.",
   "AI visibility tracking across AI Overviews, AI Mode, Gemini, ChatGPT and Copilot.",
   "14-day free trial with no credit card."
  ],
  "limitations": [
   "Core keeps 6 months of history and 1 manager seat; Growth keeps all history.",
   "Features are tied to each plan tier; you upgrade to unlock more.",
   "The included AI visibility tracking is capped at 25 prompts a day."
  ],
  "ctaLabel": "Try SE Ranking free",
  "complements": [
   "semrush",
   "buffer"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://seranking.com/subscription.html",
    "https://seranking.com/integrations.html",
    "https://seranking.com/legal/terms-of-service.html"
   ]
  }
 },
 "moz-pro": {
  "useCases": [
   "seo",
   "competitor-intel"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 49,
   "note": "Starter $49/month; Standard $99/month ($79/month billed yearly); Medium $179/month ($143/month billed yearly); Large $299/month ($239/month billed yearly); free trial on Medium monthly (card required)"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "google-analytics"
  ],
  "benefits": [
   "Keyword Explorer, Link Explorer with Domain Authority, rank tracking and site crawls in one suite.",
   "Tracks keywords across 170+ search engines.",
   "AI visibility tracking with prompts across GPT, Gemini and Google AI Mode.",
   "Yearly billing saves about 20%."
  ],
  "limitations": [
   "The free trial covers Medium monthly only, needs a card and renews automatically.",
   "Standard lacks site re-crawls, branded reports and report templates.",
   "Local SEO needs the separate Moz Local subscription; extra users cost $49/month each."
  ],
  "ctaLabel": "Visit Moz Pro",
  "complements": [
   "semrush",
   "search-atlas"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://moz.com/products/pro/pricing",
    "https://moz.com/pro-general-conditions",
    "https://moz.com/terms-of-use",
    "https://moz.com/help/your-account/getting-started/free-trial"
   ]
  }
 },
 "calendly": {
  "useCases": [
   "scheduling"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 10,
   "note": "Free $0 (1 event type, 1 calendar); Standard $10/seat/month and Teams $16/seat/month, billed yearly (monthly billing costs more); Enterprise from $15k/year (from 50 seats)"
  },
  "ease": 5,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "google-calendar",
   "outlook",
   "gmail",
   "zoom",
   "google-meet",
   "microsoft-teams",
   "hubspot",
   "salesforce",
   "mailchimp",
   "stripe",
   "paypal",
   "zapier",
   "google-analytics"
  ],
  "benefits": [
   "Free plan includes one event type, one calendar connection and a customizable booking page.",
   "Standard plan adds HubSpot, Mailchimp, Stripe and PayPal integrations.",
   "Teams plan adds Salesforce, Marketo and Pardot integrations.",
   "Works with Zoom, Google Meet and Microsoft Teams for video meetings."
  ],
  "limitations": [
   "Free plan is limited to one event type and one calendar connection.",
   "Paid plans are priced per seat.",
   "Enterprise pricing starts at $15k per year."
  ],
  "ctaLabel": "Try Calendly Free",
  "complements": [
   "cal-com",
   "hubspot"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-26",
   "sources": [
    "https://calendly.com/pricing",
    "https://calendly.com/legal/acceptable-use-policy"
   ]
  }
 },
 "taplio": {
  "useCases": [
   "social-media"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 39,
   "note": "Starter $39/mo billed monthly; Growth $69/mo billed monthly; Pro $199/mo billed monthly; 7-day free trial; 30-day money-back guarantee (comparison table also shows $32/$49/$149 without explanation)"
  },
  "ease": 4,
  "scalability": 3,
  "support": 3,
  "integrations": [
   "linkedin",
   "chrome",
   "zapier",
   "claude",
   "chatgpt"
  ],
  "benefits": [
   "Schedules LinkedIn posts and tracks analytics.",
   "Growth plan adds AI post writing and team collaboration.",
   "Pro plan adds unlimited AI posts/comments and automated lead outreach.",
   "Offers Zapier, API and an MCP for AI assistants."
  ],
  "limitations": [
   "Focused only on LinkedIn.",
   "Higher entry price than simpler LinkedIn editors.",
   "Pricing page shows two different sets of prices without explanation."
  ],
  "ctaLabel": "Try Taplio Free",
  "complements": [
   "expandi",
   "salesflow"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "partial",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://taplio.com/pricing",
    "https://taplio.com/terms-of-service"
   ]
  }
 },
 "pandadoc": {
  "useCases": ["e-signature", "sales-crm"],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 19,
   "note": "Starter $19/seat/month billed annually ($35 billed monthly); Business $49/seat/month billed annually ($65 billed monthly); Enterprise custom; 14-day free trial; FAQ mentions a Free plan for up to 5 documents/month"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "hubspot",
   "salesforce",
   "pipedrive",
   "monday",
   "stripe",
   "paypal",
   "square",
   "quickbooks",
   "zapier",
   "slack"
  ],
  "benefits": [
   "Builds proposals, quotes and contracts with templates and legally binding e-signatures.",
   "Collects payments in documents via Stripe, PayPal, Square and others.",
   "Integrates with HubSpot, Salesforce, Pipedrive and Monday."
  ],
  "limitations": [
   "Per-seat pricing adds up for larger teams.",
   "Salesforce integration is a paid add-on on some plans.",
   "The pricing page tables do not show the Free plan mentioned in its FAQ."
  ],
  "ctaLabel": "Try PandaDoc Free",
  "complements": [
   "hubspot",
   "pipedrive",
   "signnow"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.pandadoc.com/pricing/",
    "https://www.pandadoc.com/master-services-agreement/"
   ]
  }
 },
 "livestorm": {
  "useCases": ["webinars"],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "usage",
   "note": "Pro: €2.50 per attendee, bought as a yearly pack of attendee credits used over 12 months; Enterprise: custom."
  },
  "ease": 5,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "hubspot",
   "zapier"
  ],
  "benefits": [
   "Runs in the browser with no download for attendees.",
   "Up to 3,000 live attendees per event and 25 simultaneous speakers on both plans.",
   "Pro includes unlimited events, recordings and team members.",
   "EU-hosted, ISO 27001 certified and GDPR compliant according to the official site."
  ],
  "limitations": [
   "No free plan is listed; Pro is billed as a yearly credit pack.",
   "Salesforce, Marketo, Pardot, Microsoft Dynamics and Brevo integrations are Enterprise-only.",
   "Pro sessions are limited to 4 hours."
  ],
  "ctaLabel": "Try Livestorm",
  "complements": [
   "hubspot"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "sources": [
    "https://livestorm.co/",
    "https://livestorm.co/pricing",
    "https://livestorm.co/terms-of-use"
   ],
   "checkedAt": "2026-12-19"
  }
 },
 "gather": {
  "useCases": [
   "project-management",
   "meeting-notes"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 12,
   "note": "Essential Plan $12 USD per month per member (yearly billing -20%); Custom Plan by quote. 30-day free trial."
  },
  "ease": 4,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "google-calendar",
   "github",
   "spotify",
   "chrome"
  ],
  "benefits": [
   "Essential includes a custom virtual office with unlimited meetings and chat.",
   "Meeting recordings and transcriptions are included.",
   "Billing is per team member; guests are not charged.",
   "30-day free trial with all features and no credit card."
  ],
  "limitations": [
   "No free tier is listed.",
   "SSO and regional pricing require the Custom Plan.",
   "Named integrations are limited to Google Calendar, GitHub, Spotify and webhooks."
  ],
  "ctaLabel": "Try Gather Free",
  "complements": [
   "clickup",
   "miro"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "sources": [
    "https://www.gather.town/",
    "https://www.gather.town/pricing",
    "https://www.gather.town/terms-of-service"
   ],
   "checkedAt": "2026-12-19"
  }
 },
 "text-blaze": {
  "useCases": ["text-snippets"],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 2.99,
   "note": "Free $0 USD; Pro $2.99 USD/month billed yearly or $3.49 billed monthly; Business $6.99 USD/user/month billed yearly or $8.39 billed monthly; Enterprise custom."
  },
  "ease": 5,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "chrome"
  ],
  "benefits": [
   "A free-forever plan is available.",
   "Pro adds full form access, images and tables in snippets, and dynamic if/then rules.",
   "Business adds unlimited snippet sharing, roles and org-wide usage reporting.",
   "Available as a Chrome extension plus Windows and macOS apps."
  ],
  "limitations": [
   "The free plan limits snippets and sharing.",
   "Getting data from outside sources works only in the Chrome extension.",
   "SAML SSO and SCIM are Enterprise-only."
  ],
  "ctaLabel": "Try Text Blaze Free",
  "complements": [],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "partial",
   "sources": [
    "https://blaze.today/",
    "https://blaze.today/plans/",
    "https://blaze.today/termsofservice.html"
   ],
   "checkedAt": "2026-12-19"
  }
 },
 "wisestamp": {
  "useCases": ["email-signatures"],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 9,
   "note": "Billed annually: Pro+ $9/mo (up to 10 team members at $2/mo each); Basic $19/mo +$1/mo per employee; Grow $49/mo +$1/mo per employee; Platform $189/mo +$1/mo per employee; Enterprise custom price; 14-day free trial, no credit card"
  },
  "ease": 5,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "google-workspace",
   "microsoft-365",
   "gmail",
   "outlook",
   "exchange"
  ],
  "benefits": [
   "One-click Gmail and Outlook sync on Pro+.",
   "Google Workspace and Microsoft 365 (Entra) integration from the Basic plan.",
   "14-day free trial with no credit card that ends without a charge."
  ],
  "limitations": [
   "No free plan is listed; paid plans are billed annually.",
   "Company plans add a per-employee fee on top of the base price."
  ],
  "ctaLabel": "Try WiseStamp Free",
  "complements": [
   "hubspot",
   "brevo"
  ],
  "verification": {
   "features": "partial",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "sources": [
    "https://www.wisestamp.com/pricing/",
    "https://www.wisestamp.com/terms/"
   ],
   "checkedAt": "2026-12-19"
  }
 },
 "timetastic": {
  "useCases": [
   "time-tracking",
   "scheduling"
  ],
  "companySizes": [
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 1.5,
   "note": "Per user per month, billed monthly: Business $1.50, Pro $2.50, Rota & Time Clock $5.50 (separate subscription); page structured data/FAQ show GBP 1.20, GBP 2.00 and £4; free trial (30 days / one month), no card"
  },
  "ease": 5,
  "scalability": 3,
  "support": 4,
  "integrations": [
   "slack",
   "google-workspace",
   "microsoft-teams",
   "google-calendar",
   "outlook",
   "apple-calendar",
   "quickbooks",
   "sage"
  ],
  "benefits": [
   "Month-to-month billing with no minimum term.",
   "Free trial with no card required.",
   "Calendar sync with Google, Outlook and Apple Calendar.",
   "Direct Debit available for UK bank accounts."
  ],
  "limitations": [
   "Rota & Time Clock is a separate subscription.",
   "Microsoft Teams integration is on the Pro plan only.",
   "The pricing page shows prices inconsistently in USD and GBP."
  ],
  "ctaLabel": "Try Timetastic Free",
  "complements": [
   "gusto",
   "deel"
  ],
  "verification": {
   "features": "partial",
   "countries": "verified",
   "pricing": "partial",
   "integrations": "partial",
   "sources": [
    "https://timetastic.co.uk/pricing/",
    "https://timetastic.co.uk/terms/"
   ],
   "checkedAt": "2026-12-19"
  }
 }
 ,"melio": {
  "useCases": ["payouts", "invoicing", "receive-payments"],
  "companySizes": ["solo", "small", "mid"],
  "pricing": { "model": "free-plan", "note": "Free Go plan (1 user, 5 free ACH payments a month); Core $25/month, Boost $55/month, Unlimited $80/month (lower when billed annually); paid plans free for the first 90 days; transaction fees extra" },
  "ease": 5,
  "scalability": 3,
  "support": 4,
  "integrations": ["quickbooks", "xero", "netsuite"],
  "benefits": [
   "Free Go plan includes 5 free ACH payments a month, then $0.50 per ACH payment.",
   "Pay any bill by credit or debit card, even where the vendor doesn't accept cards (2.9% fee).",
   "International payments in USD or local currencies.",
   "Free invoicing and payment links; bank payments to you are free."
  ],
  "limitations": [
   "Built for US small businesses; both payer and payee must be businesses.",
   "Card payments cost 2.9%, and fast or international payouts add fees.",
   "Free plan is limited to one user."
  ],
  "ctaLabel": "Try Melio Free",
  "complements": ["quickbooks", "xero"],
  "notForCompaniesIn": ["TR", "UK", "EU", "DE", "AE"],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://meliopayments.com/pricing",
    "https://help.melio.com/hc/en-us/articles/4418706496796-Can-my-business-use-Melio",
    "https://help.melio.com/hc/en-us/articles/4415984007708-What-can-you-pay-with-Melio"
   ]
  }
 }
};
