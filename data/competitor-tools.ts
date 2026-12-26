import type { Tool, ToolProfile } from "./types";

/**
 * Competitors of the Reditus programs applied to on 2026-12-19, listed so comparisons are fair.
 * No affiliate programme (status "not-applied"). Facts come from each vendor's official pages
 * (verification.sources), checked 2026-12-19.
 */
export const competitorTools: Tool[] = [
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
