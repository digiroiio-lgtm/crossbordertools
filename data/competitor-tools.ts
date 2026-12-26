import type { Tool, ToolProfile } from "./types";

/**
 * Competitors of the Reditus programs applied to on 2026-12-19, listed so comparisons are fair.
 * No affiliate programme (status "not-applied"). Facts come from each vendor's official pages
 * (verification.sources), checked 2026-12-19.
 */
export const competitorTools: Tool[] = [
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
