import type { Tool, ToolProfile } from "./types";

/**
 * Tools from the Impact.com, Reditus and Dub Partners marketplaces (added 2026-12-17).
 * Facts come from each vendor's official pages (see verification.sources). `commission`
 * is internal reference only and never rendered or used in scoring.
 */
export const partnerTools: Tool[] = [
 {
  "slug": "remote",
  "name": "Remote",
  "category": "global-hiring",
  "network": "Impact",
  "tagline": "EOR, global payroll and contractor payments in one platform.",
  "description": "Remote employs staff for you in 90+ countries (EOR), runs payroll where you own entities and pays contractors in 190+ countries, with built-in workflows, AI and Remote Agent.",
  "bestFor": [
   "Hiring a first employee abroad without an entity",
   "Paying contractors worldwide",
   "Remote-first teams"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://remote.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "10–15% of fees for 12 months"
  }
 },
 {
  "slug": "upwork",
  "name": "Upwork",
  "category": "global-hiring",
  "network": "Impact",
  "tagline": "Freelancer marketplace to hire and pay talent worldwide.",
  "description": "Upwork connects businesses with 18M+ freelancers in 180 countries, with escrow-protected payments and Uma, an AI hiring agent that drafts job posts, invites and shortlists candidates.",
  "bestFor": [
   "Hiring freelancers for one-off projects",
   "Small teams needing on-demand specialists",
   "Founders outsourcing dev, design or marketing"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.upwork.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "CPA",
   "offer": "70% of first contract spend, capped"
  }
 },
 {
  "slug": "gusto",
  "name": "Gusto",
  "category": "payroll-hr",
  "network": "Impact",
  "tagline": "US payroll, benefits and HR for small businesses.",
  "description": "Gusto runs US payroll with automatic tax filings, benefits and HR, and can pay contractors in 120+ countries. For US-registered businesses with a US bank account.",
  "bestFor": [
   "US LLCs and C-corps with US staff",
   "Founders paying themselves via S corp",
   "Small US teams with global contractors"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://gusto.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "US"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "CPA",
   "offer": "$200+ per customer"
  }
 },
 {
  "slug": "revolut-business",
  "name": "Revolut Business",
  "category": "business-banking",
  "network": "Impact",
  "tagline": "Multi-currency business account with cards and payments.",
  "description": "Revolut Business gives UK, EEA, US and other eligible companies multi-currency accounts, corporate cards, transfers and online/in-person payment acceptance in one app.",
  "bestFor": [
   "UK and EU companies trading in several currencies",
   "Ecommerce stores taking card payments",
   "Teams needing expense cards"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.revolut.com/business",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "UK",
   "EU",
   "DE",
   "US"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "Custom",
   "offer": "Not published"
  }
 },
 {
  "slug": "soldo",
  "name": "Soldo",
  "category": "spend-management",
  "network": "Impact",
  "tagline": "Prepaid company cards and spend management for teams.",
  "description": "Soldo issues prepaid Mastercard company cards with spending rules, receipt capture (OCR on Plus), approvals and accounting sync for UK and EU/EEA incorporated companies.",
  "bestFor": [
   "UK and EU companies controlling team spend",
   "Paying for ads and subscriptions with dedicated cards",
   "Finance teams cutting expense admin"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.soldo.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "UK",
   "EU",
   "DE"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "CPA",
   "offer": "£100–£500 per client"
  }
 },
 {
  "slug": "square",
  "name": "Square",
  "category": "international-payments",
  "network": "Impact",
  "tagline": "Point of sale and online payments for small businesses.",
  "description": "Square combines POS, online store, invoicing and bookings with card processing for sellers based in the US, UK, Ireland, France, Spain, Canada, Australia or Japan.",
  "bestFor": [
   "Retail and food businesses selling in person and online",
   "Service businesses taking bookings and invoices",
   "US and UK small shops"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://squareup.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "US",
   "UK",
   "EU"
  ],
  "businessTypes": [
   "ecommerce",
   "wholesale",
   "consulting"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "Custom",
   "offer": "Not published"
  }
 },
 {
  "slug": "sage",
  "name": "Sage Accounting",
  "category": "accounting-tax",
  "network": "Impact",
  "tagline": "UK cloud accounting and payroll with Sage Copilot AI.",
  "description": "Sage Accounting handles invoicing, bank reconciliation, MTD VAT returns and UK payroll for small businesses, with the Sage Copilot AI assistant in every plan.",
  "bestFor": [
   "UK limited companies and VAT-registered sole traders",
   "Small UK teams running payroll",
   "UK businesses trading in multiple currencies (Plus)"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.sage.com/en-gb/",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "UK"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "Custom",
   "offer": "Not published"
  }
 },
 {
  "slug": "bill",
  "name": "BILL",
  "category": "accounting-tax",
  "network": "Impact",
  "tagline": "AP and AR automation for US businesses.",
  "description": "BILL automates bills, approvals, vendor payments (incl. international in 100+ currencies) and invoicing for US businesses, with AI agents for W-9 collection and invoice coding.",
  "bestFor": [
   "US companies paying many vendors",
   "Accountants managing client payables",
   "US firms paying overseas suppliers"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.bill.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "US"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "Custom",
   "offer": "Not published"
  }
 },
 {
  "slug": "joiin",
  "name": "Joiin",
  "category": "accounting-tax",
  "network": "Reditus",
  "tagline": "Multi-entity consolidation and reporting for Xero, QBO and Sage.",
  "description": "Joiin consolidates several companies' books from Xero, QuickBooks, Sage, Zoho Books and more into group P&L, balance sheet and cash flow, with AI chat, AI agents and MCP.",
  "bestFor": [
   "Founders with companies in several countries",
   "Accountants reporting on group clients",
   "Groups needing multi-currency consolidation"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.joiin.co",
  "affiliateUrl": "https://joiin.co/?red=werris&utm_source=werris&utm_medium=revshare&utm_affiliate_network=reditus",
  "status": "approved",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "40–50% for 12 months"
  }
 },
 {
  "slug": "zoho-books",
  "name": "Zoho Books",
  "category": "accounting-tax",
  "network": "Other",
  "tagline": "Online accounting with local editions and Zia AI.",
  "description": "Zoho Books handles invoicing, bank reconciliation, tax, inventory and multi-currency in country editions (US, UK, DE, UAE and more) plus a global edition, with Zia AI and MCP.",
  "bestFor": [
   "Small businesses wanting a free start",
   "Companies in the UAE, UK, Germany or US needing local tax",
   "Ecommerce sellers syncing Amazon, Etsy, Shopify"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.zoho.com/books/",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL",
   "US",
   "UK",
   "DE",
   "AE"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "15–20% for 12 months"
  }
 },
 {
  "slug": "kick",
  "name": "Kick",
  "category": "accounting-tax",
  "network": "Dub",
  "tagline": "AI bookkeeping that categorises and reconciles for you.",
  "description": "Kick is an agentic ledger for US businesses: it auto-categorises transactions, matches receipts and produces P&L and balance sheet, with MCP/CLI access for Claude, ChatGPT and Cursor.",
  "bestFor": [
   "US LLC owners doing their own books",
   "Founders with several US entities",
   "Accountants managing many clients"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://kick.co",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "US"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "10% for 12 months"
  }
 },
 {
  "slug": "shopify",
  "name": "Shopify",
  "category": "ecommerce",
  "network": "Impact",
  "tagline": "All-in-one platform to build and run an online store",
  "description": "Hosted ecommerce platform for building a store, taking payments and selling on marketplaces and social channels. Every plan includes Sidekick, Shopify's built-in commerce AI assistant.",
  "bestFor": [
   "Brands launching a direct-to-consumer store",
   "Sellers expanding to marketplaces and social channels",
   "Solo founders who want one hosted platform"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.shopify.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "ecommerce",
   "dropshipping",
   "wholesale",
   "digital-products",
   "manufacturing"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "CPA",
   "offer": "Up to $150 per referral"
  }
 },
 {
  "slug": "pricefy",
  "name": "Pricefy",
  "category": "ecommerce",
  "network": "Reditus",
  "tagline": "Competitor price monitoring and repricing for online stores",
  "description": "Tracks competitor prices on websites, Amazon, eBay and Google Shopping, with AI product matching and rule-based or autopilot repricing for ecommerce stores and brands.",
  "bestFor": [
   "Online retailers watching competitor prices",
   "Brands policing MAP/MSRP",
   "Shopify and WooCommerce stores"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.pricefy.io",
  "affiliateUrl": "",
  "status": "pending",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "ecommerce",
   "wholesale",
   "dropshipping",
   "manufacturing"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "30% for 12 months"
  }
 },
 {
  "slug": "replo",
  "name": "Replo",
  "category": "ecommerce",
  "network": "Dub",
  "tagline": "AI platform to build store pages, ads and funnels",
  "description": "AI platform for ecommerce brands to build landing pages and sites, research competitor ads, generate ad variants with matching pages, run A/B tests and ask an AI Analyst about store data.",
  "bestFor": [
   "DTC brands running paid ads",
   "Shopify stores testing landing pages",
   "Founders launching without a dev team"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.replo.app",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "ecommerce",
   "dropshipping",
   "digital-products",
   "agency"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "Up to 50% for 12 months"
  }
 },
 {
  "slug": "hubspot",
  "name": "HubSpot",
  "category": "crm-sales",
  "network": "Impact",
  "tagline": "Free CRM with sales tools and AI agents",
  "description": "CRM platform with a free CRM and paid Sales Hub for pipelines, calling, sequences and forecasting. AI includes Breeze Assistant plus Prospecting, Customer and Data agents.",
  "bestFor": [
   "Small teams starting with a free CRM",
   "Growing sales teams needing automation",
   "Companies wanting marketing and sales in one place"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.hubspot.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "30% for up to 12 months"
  }
 },
 {
  "slug": "woodpecker",
  "name": "Woodpecker",
  "category": "cold-email-deliverability",
  "network": "Reditus",
  "tagline": "Cold email and LinkedIn outreach with built-in deliverability",
  "description": "Cold email platform with free warm-up, inbox rotation, email verification and Lead Finder, plus LinkedIn steps. AI features include an AI email writer and AI interest-level detection on replies.",
  "bestFor": [
   "B2B teams sending cold email",
   "Lead-gen agencies managing clients",
   "Founders doing their own outbound"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://woodpecker.co",
  "affiliateUrl": "https://woodpecker.co/?red=werris",
  "status": "approved",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "saas",
   "agency",
   "consulting",
   "import-export",
   "wholesale",
   "manufacturing"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "20% lifetime"
  }
 },
 {
  "slug": "salesflow",
  "name": "Salesflow",
  "category": "linkedin-automation",
  "network": "Reditus",
  "tagline": "LinkedIn and email outreach automation for sales teams",
  "description": "Cloud-based LinkedIn and email outreach tool with condition-based sequences, a unified inbox and HubSpot sync, for sales teams, startups, agencies and recruiters.",
  "bestFor": [
   "B2B sales teams prospecting on LinkedIn",
   "Lead-gen agencies (white-label)",
   "Recruiters sourcing candidates"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://salesflow.io",
  "affiliateUrl": "",
  "status": "pending",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "saas",
   "agency",
   "consulting",
   "freelancing"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "30% for 12 months"
  }
 },
 {
  "slug": "nocrm",
  "name": "noCRM.io",
  "category": "crm-sales",
  "network": "Reditus",
  "tagline": "Simple lead management CRM for salespeople",
  "description": "Lead-focused sales CRM with visual pipelines, follow-up reminders, quotes and invoices, WhatsApp and VoIP integrations, and an MCP connection so ChatGPT, Claude or Gemini can work with your leads.",
  "bestFor": [
   "Small sales teams that dislike heavy CRMs",
   "Solo salespeople managing one pipeline",
   "European companies wanting EU hosting"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.nocrm.io",
  "affiliateUrl": "",
  "status": "pending",
  "regions": [
   "EU",
   "UK",
   "US"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "30% for 12 months"
  }
 },
 {
  "slug": "copper",
  "name": "Copper",
  "category": "crm-sales",
  "network": "Dub",
  "tagline": "CRM built to work inside Google Workspace",
  "description": "Relationship CRM that runs inside Gmail and Google Calendar for service businesses such as agencies and consultancies, with an AI email template generator and AI email rewriter.",
  "bestFor": [
   "Teams that live in Google Workspace",
   "Agencies and consulting firms",
   "Small service businesses"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.copper.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "agency",
   "consulting",
   "saas",
   "freelancing"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "15% for 12 months"
  }
 },
 {
  "slug": "scaledmail",
  "name": "ScaledMail",
  "category": "cold-email-deliverability",
  "network": "Dub",
  "tagline": "Managed mailboxes and domains for cold email",
  "description": "Managed cold email infrastructure: sets up Google Workspace, Microsoft Outlook and SMTP mailboxes with domains, SPF/DKIM/DMARC and IP rotation within 48 hours, ready for your sequencer.",
  "bestFor": [
   "Agencies sending cold email at volume",
   "Outbound teams scaling sending",
   "Teams using Instantly or Smartlead"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.scaledmail.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "agency",
   "saas",
   "consulting"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "10% for 12 months"
  }
 },
 {
  "slug": "snitcher",
  "name": "Snitcher",
  "category": "lead-data",
  "network": "Reditus",
  "tagline": "See which companies visit your website",
  "description": "B2B website visitor identification that names visiting companies, reveals contacts, runs AI account research and pushes leads to your CRM or outreach tool.",
  "bestFor": [
   "B2B sites with inbound traffic",
   "Sales teams prioritising warm accounts",
   "Marketers running ABM"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://snitcher.com",
  "affiliateUrl": "",
  "status": "pending",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "saas",
   "agency",
   "consulting",
   "manufacturing",
   "wholesale",
   "import-export"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "15–20% up to 18 months"
  }
 },
 {
  "slug": "hunter",
  "name": "Hunter",
  "category": "lead-data",
  "network": "Other",
  "tagline": "Find and verify professional email addresses",
  "description": "Email finder and verifier with a B2B lead database, AI Assistant for building lead lists, AI Writing Assistant and cold email sequences, for teams doing outreach.",
  "bestFor": [
   "Founders finding B2B contacts",
   "Sales and marketing teams doing outreach",
   "Exporters looking for buyer emails"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://hunter.io",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "30% for 12 months"
  }
 },
 {
  "slug": "snov-io",
  "name": "Snov.io",
  "category": "lead-data",
  "network": "Other",
  "tagline": "B2B email finder, verifier and cold outreach in one platform",
  "description": "Snov.io finds and verifies B2B emails, then runs multichannel email and LinkedIn sequences with warm-up, a sales CRM, an AI Assistant, AI email writer and AI reply analysis.",
  "bestFor": [
   "Exporters finding B2B buyers abroad",
   "Small sales teams running cold email",
   "Agencies doing lead generation"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://snov.io",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "import-export",
   "wholesale",
   "saas",
   "agency",
   "consulting",
   "manufacturing"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "40% lifetime"
  }
 },
 {
  "slug": "omnisend",
  "name": "Omnisend",
  "category": "marketing-automation",
  "network": "Impact",
  "tagline": "Email and SMS marketing built for ecommerce stores",
  "description": "Omnisend runs ecommerce email, SMS and web push with pre-built automations, pop-ups and segmentation; Omnisend Agent adds AI forms, chat, product recommendations and send-time optimisation.",
  "bestFor": [
   "Shopify and WooCommerce stores",
   "DTC brands selling internationally",
   "Store owners moving off Klaviyo"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.omnisend.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "ecommerce",
   "dropshipping",
   "digital-products"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "20% for 24 months"
  }
 },
 {
  "slug": "rapidmail",
  "name": "rapidmail",
  "category": "marketing-automation",
  "network": "Reditus",
  "tagline": "GDPR-compliant newsletter software hosted in Germany",
  "description": "rapidmail is a simple German newsletter tool with servers in Germany, double opt-in and shop plugins; AI features suggest subject lines and plan a year of mailing ideas.",
  "bestFor": [
   "German and EU businesses needing GDPR compliance",
   "Small teams sending simple newsletters",
   "Shopware and WooCommerce shops"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.rapidmail.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "DE",
   "EU"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "30% for 12 months"
  }
 },
 {
  "slug": "mailerlite",
  "name": "MailerLite",
  "category": "marketing-automation",
  "network": "Other",
  "tagline": "Affordable email marketing, landing pages and websites",
  "description": "MailerLite combines email campaigns, automations, landing pages, websites and digital product sales; HeyLite Intelligence adds an AI writing assistant, AI landing page builder and smart sending.",
  "bestFor": [
   "Small businesses starting email marketing",
   "Creators selling digital products",
   "EU/UK companies wanting an Irish contracting entity"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.mailerlite.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "30% lifetime"
  }
 },
 {
  "slug": "privy",
  "name": "Privy",
  "category": "marketing-automation",
  "network": "Dub",
  "tagline": "Pop-ups, email and SMS for small online stores",
  "description": "Privy combines website pop-ups and sign-up displays with email and SMS campaigns and automations for Shopify, BigCommerce and Wix stores, with unlimited email sends.",
  "bestFor": [
   "Shopify stores growing their list",
   "Small DTC brands",
   "Stores needing pop-ups plus email in one tool"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.privy.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "US",
   "GLOBAL"
  ],
  "businessTypes": [
   "ecommerce",
   "dropshipping"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "15–20% for 12 months"
  }
 },
 {
  "slug": "beehiiv",
  "name": "beehiiv",
  "category": "marketing-automation",
  "network": "Dub",
  "tagline": "Newsletter platform with website, ads and paid subscriptions",
  "description": "beehiiv runs newsletters, a website and podcasts with an ad network, paid subscriptions (0% take rate) and a recommendation network; AI includes an in-editor writer, AI website builder and beehiiv Agent.",
  "bestFor": [
   "Founders building an audience newsletter",
   "Creators monetising content",
   "B2B brands publishing industry news"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.beehiiv.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "digital-products",
   "saas",
   "agency",
   "consulting",
   "freelancing"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "50% for 12 months"
  }
 },
 {
  "slug": "heyy",
  "name": "Heyy",
  "category": "marketing-automation",
  "network": "Dub",
  "tagline": "AI employees for WhatsApp, Instagram and web chat",
  "description": "Heyy deploys AI employees that answer, sell and support across WhatsApp, Instagram, Messenger, web chat and email (plus SMS and voice), with a shared inbox, campaigns and mini-CRM.",
  "bestFor": [
   "Businesses selling over WhatsApp and Instagram",
   "E-commerce support teams",
   "Clinics and real-estate lead handling"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://heyy.io",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "50% lifetime"
  }
 },
 {
  "slug": "semrush",
  "name": "Semrush",
  "category": "seo-social",
  "network": "Impact",
  "tagline": "All-in-one SEO, competitor research and AI search visibility",
  "description": "Semrush covers keyword research, site audits, backlinks, rank tracking and competitor traffic, plus AI Visibility tracking of how your brand appears in ChatGPT, Perplexity, Gemini and Google AI.",
  "bestFor": [
   "Teams entering new markets via search",
   "Agencies running SEO for clients",
   "Founders checking competitors' traffic"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.semrush.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "CPA",
   "offer": "$100–$300 per sale + $10 per trial"
  }
 },
 {
  "slug": "hootsuite",
  "name": "Hootsuite",
  "category": "seo-social",
  "network": "Impact",
  "tagline": "Social media scheduling, inbox, listening and analytics",
  "description": "Hootsuite schedules and analyses posts across social networks, with a unified inbox, social listening and Wisdom AI for captions, hashtags, listening summaries and smart replies.",
  "bestFor": [
   "Marketing teams managing many brands",
   "Agencies needing approvals and reporting",
   "Brands that need social listening"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.hootsuite.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "20% of first month"
  }
 },
 {
  "slug": "search-atlas",
  "name": "Search Atlas",
  "category": "seo-social",
  "network": "Reditus",
  "tagline": "AI SEO platform that deploys fixes for you with OTTO",
  "description": "Search Atlas is an SEO suite whose OTTO SEO agent deploys on-page and technical fixes, schema and internal links to your live site, plus rank tracking, local SEO/GBP tools and LLM visibility tracking.",
  "bestFor": [
   "SEO agencies managing client sites",
   "Small teams without developers",
   "Local businesses managing Google Business Profiles"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://searchatlas.com",
  "affiliateUrl": "",
  "status": "pending",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "30% lifetime"
  }
 },
 {
  "slug": "buffer",
  "name": "Buffer",
  "category": "seo-social",
  "network": "Dub",
  "tagline": "Simple social media scheduling with a free plan",
  "description": "Buffer schedules posts to 11 networks including Instagram, LinkedIn, TikTok and Google Business Profile, with analytics, a comment inbox and an unlimited AI Assistant to write and repurpose posts.",
  "bestFor": [
   "Solo founders and small teams",
   "Brands posting in several markets",
   "Budget-conscious social schedulers"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://buffer.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "25% for 12 months"
  }
 },
 {
  "slug": "wix",
  "name": "Wix",
  "category": "website-no-code",
  "network": "Impact",
  "tagline": "AI and drag-and-drop website builder with hosting and ecommerce",
  "description": "Wix builds a website from a single AI prompt or a template, with hosting, domains, online store, bookings and marketing tools. AI agents and tools are built in.",
  "bestFor": [
   "Small businesses needing a full site fast",
   "Service businesses taking bookings",
   "First online store"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.wix.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "CPA",
   "offer": "Not published"
  }
 },
 {
  "slug": "squarespace",
  "name": "Squarespace",
  "category": "website-no-code",
  "network": "Impact",
  "tagline": "Designer website builder with built-in selling and AI tools",
  "description": "Squarespace offers designer templates, hosting, an online store, payments and built-in AI tools, plus AI Visibility tracking of your brand in AI search. For brands and service businesses.",
  "bestFor": [
   "Design-led brands",
   "Service businesses selling online",
   "Creators selling memberships"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.squarespace.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "CPA",
   "offer": "$100–$200 per subscription"
  }
 },
 {
  "slug": "lovable",
  "name": "Lovable",
  "category": "website-no-code",
  "network": "Impact",
  "tagline": "AI app and website builder: describe it in chat, it writes the code",
  "description": "Lovable is an AI software engineer: chat to build websites and web apps, with hosting (Cloud), AI features in your app and connectors to Slack, HubSpot, Notion and more. You own the code.",
  "bestFor": [
   "Founders prototyping a SaaS or internal tool",
   "Non-technical teams building web apps",
   "Agencies shipping MVPs"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://lovable.dev",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "saas",
   "agency",
   "digital-products",
   "consulting",
   "freelancing"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "CPA",
   "offer": "Up to $450 per subscriber"
  }
 },
 {
  "slug": "leadpages",
  "name": "Leadpages",
  "category": "website-no-code",
  "network": "Reditus",
  "tagline": "AI landing page builder with A/B testing and lead enrichment",
  "description": "Leadpages builds landing pages, sites and blogs with an AI editor, then adds A/B testing, Smart Traffic AI routing, heatmaps and visitor lead enrichment on higher plans. Unlimited traffic.",
  "bestFor": [
   "Marketers running paid ad campaigns",
   "Small teams doing conversion optimisation",
   "Agencies with many landing pages"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.leadpages.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "20% for 12 months"
  }
 },
 {
  "slug": "clonable",
  "name": "Clonable",
  "category": "website-translation",
  "network": "Reditus",
  "tagline": "AI website translation and multi-country site cloning",
  "description": "Clonable translates your website into 142+ languages with AI and keeps language clones synced, with hreflang, translated URLs and XML product feeds. Works with WordPress, Shopify, WooCommerce, Magento.",
  "bestFor": [
   "Online stores entering new countries",
   "B2B sites going multilingual",
   "Agencies localising client sites"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.clonable.net",
  "affiliateUrl": "",
  "status": "pending",
  "regions": [
   "EU",
   "DE",
   "UK",
   "TR",
   "US",
   "AE",
   "GLOBAL"
  ],
  "businessTypes": [
   "ecommerce",
   "wholesale",
   "import-export",
   "manufacturing",
   "saas",
   "agency"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "20–25% lifetime"
  }
 },
 {
  "slug": "geo-targetly",
  "name": "Geo Targetly",
  "category": "website-translation",
  "network": "Reditus",
  "tagline": "Geo redirects, geo content and geo blocking for any website",
  "description": "Geo Targetly redirects visitors, swaps content and prices, blocks traffic (incl. VPN/proxy) and shows region-specific cookie banners by visitor country, state or city. One script, any CMS.",
  "bestFor": [
   "Brands with country-specific stores or domains",
   "Ecommerce showing local prices",
   "Agencies managing many client sites"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://geotargetly.com",
  "affiliateUrl": "https://geotargetly.com/?red=werris",
  "status": "approved",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "20% lifetime"
  }
 },
 {
  "slug": "framer",
  "name": "Framer",
  "category": "website-no-code",
  "network": "Dub",
  "tagline": "Design-first website builder with CMS, AI agents and localization",
  "description": "Framer is a visual website builder with CMS, hosting, AI agents, built-in localization (translation locales) and A/B testing add-ons. Popular with startups, designers and agencies.",
  "bestFor": [
   "Startup marketing sites",
   "Designers and agencies",
   "Teams needing multilingual sites"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.framer.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "saas",
   "agency",
   "freelancing",
   "digital-products",
   "consulting"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "50% for 12 months"
  }
 },
 {
  "slug": "durable",
  "name": "Durable",
  "category": "website-no-code",
  "network": "Dub",
  "tagline": "AI business builder: website, CRM, bookings and SEO agents",
  "description": "Durable generates a website in about 30 seconds and adds a CRM, online bookings, reviews and AI agents that write blogs, reply to leads and handle SEO and GEO for AI search.",
  "bestFor": [
   "Local service businesses",
   "Solo consultants and coaches",
   "Freelancers needing a site fast"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://durable.co",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "consulting",
   "freelancing",
   "agency"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "30% for 12 months"
  }
 },
 {
  "slug": "fillout",
  "name": "Fillout",
  "category": "website-no-code",
  "network": "Dub",
  "tagline": "Form builder with payments, scheduling and workflows",
  "description": "Fillout builds forms, surveys and quizzes with payments, scheduling, PDF generation, e-signatures and workflows, plus an AI form agent. Unlimited forms and seats, even on the free plan.",
  "bestFor": [
   "Lead capture and onboarding forms",
   "Teams using Airtable or Notion",
   "Order and quote request forms"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.fillout.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "30% for 12 months"
  }
 },
 {
  "slug": "termly",
  "name": "Termly",
  "category": "security-compliance",
  "network": "Impact",
  "tagline": "Privacy policy generator and cookie consent banner",
  "description": "Termly generates privacy, cookie and other legal policies and runs a cookie consent banner with cookie scans, script auto-blocking, Google Consent Mode v2 and IAB TCF for GDPR and US laws.",
  "bestFor": [
   "Small sites needing GDPR cookie consent",
   "Online stores selling to EU, UK and US",
   "Agencies managing client compliance"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://termly.io",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "35%"
  }
 },
 {
  "slug": "papermark",
  "name": "Papermark",
  "category": "security-compliance",
  "network": "Dub",
  "tagline": "Secure document sharing and virtual data rooms with analytics",
  "description": "Papermark is an open-source DocSend alternative for sharing pitch decks and running data rooms, with page-by-page analytics, NDAs, watermarks and custom domains. For founders and deal teams.",
  "bestFor": [
   "Startups fundraising",
   "M&A and due diligence teams",
   "Sending sales proposals"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.papermark.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "saas",
   "consulting",
   "agency",
   "import-export",
   "manufacturing"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "20% for 12 months"
  }
 },
 {
  "slug": "edesk",
  "name": "eDesk",
  "category": "customer-support",
  "network": "Reditus",
  "tagline": "AI helpdesk built for marketplace and online-store sellers",
  "description": "eDesk pulls Amazon, eBay, TikTok Shop, web-store and social messages into one inbox with order data, plus an AI Agent billed at $0.99 per resolved ticket and AI translation.",
  "bestFor": [
   "Multi-marketplace sellers",
   "Ecommerce support teams",
   "Brands selling across EU marketplaces"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.edesk.com",
  "affiliateUrl": "",
  "status": "pending",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "ecommerce",
   "dropshipping",
   "wholesale"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "20% for 12 months"
  }
 },
 {
  "slug": "algomo",
  "name": "Algomo",
  "category": "customer-support",
  "network": "Reditus",
  "tagline": "AI support and sales agents that answer from your live website",
  "description": "Algomo runs multilingual AI agents for support, sales and in-app help that read your live site, act on stock, orders and bookings, and work on web chat, WhatsApp, Instagram and email.",
  "bestFor": [
   "Online stores and SaaS wanting an AI agent",
   "Small teams with no developers",
   "UK/EU firms needing GDPR and EU hosting"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.algomo.com",
  "affiliateUrl": "https://algomo.com/?red=werris",
  "status": "approved",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "25–40% for 36 months"
  }
 },
 {
  "slug": "omnimind",
  "name": "Omnimind",
  "category": "customer-support",
  "network": "Reditus",
  "tagline": "No-code AI chatbot agents plus AI tables for lead research",
  "description": "Omnimind builds no-code AI chatbots trained on your docs for websites and WhatsApp, plus Omnitables, where each AI column researches, enriches leads and drafts outreach.",
  "bestFor": [
   "Small teams building a support bot",
   "Agencies wanting white-label chatbots",
   "Sales teams enriching lead lists"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://omnimind.ai",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "30% lifetime"
  }
 },
 {
  "slug": "chatbase",
  "name": "Chatbase",
  "category": "customer-support",
  "network": "Dub",
  "tagline": "AI support agents trained on your data, with helpdesk and voice",
  "description": "Chatbase builds AI agents trained on your docs that answer on your site, WhatsApp, Instagram and Messenger, take actions, handle voice calls and include a ticketing inbox.",
  "bestFor": [
   "SaaS and online stores",
   "Teams replacing seat-priced helpdesks",
   "Businesses adding AI voice support"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.chatbase.co",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "Up to 30% for 12 months"
  }
 },
 {
  "slug": "weav",
  "name": "Weav",
  "category": "customer-support",
  "network": "Dub",
  "tagline": "AI agents and unified inbox that learn from your site",
  "description": "Weav trains AI agents on your website and docs to resolve customer questions on chat, email and WhatsApp, with a shared inbox, chatbots, knowledge base and Shopify order tools.",
  "bestFor": [
   "Founder-led online stores",
   "Small support teams",
   "Shopify merchants"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://weav.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "ecommerce",
   "saas",
   "digital-products",
   "dropshipping"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "30% for 24 months"
  }
 },
 {
  "slug": "watermelon",
  "name": "Watermelon",
  "category": "customer-support",
  "network": "Dub",
  "tagline": "Dutch AI customer service platform with chat, WhatsApp and calls",
  "description": "Watermelon automates support with multilingual AI agents on web chat, email, WhatsApp, Instagram, Messenger and phone, with a shared inbox, actions and expert setup.",
  "bestFor": [
   "EU ecommerce brands",
   "Teams wanting done-for-you AI setup",
   "Businesses adding an AI phone agent"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://watermelon.ai",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "EU",
   "UK",
   "GLOBAL"
  ],
  "businessTypes": [
   "ecommerce",
   "saas",
   "wholesale"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "25% for 12 months"
  }
 },
 {
  "slug": "sintra",
  "name": "Sintra",
  "category": "ai-tools",
  "network": "Impact",
  "tagline": "A team of 12 AI helpers for social, email, SEO and support",
  "description": "Sintra gives small businesses 12+ AI employees (social media, email, SEO, support, sales, ecommerce, data) that use your Brain AI knowledge and connected apps in 100+ languages.",
  "bestFor": [
   "Solo founders",
   "Small online businesses",
   "Marketers on a tight budget"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://sintra.ai",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "30–50% first sale + 15% renewals"
  }
 },
 {
  "slug": "lindy",
  "name": "Lindy",
  "category": "ai-tools",
  "network": "Dub",
  "tagline": "AI teammate for inbox, meetings and workflows in Slack",
  "description": "Lindy is an AI teammate that manages inboxes, drafts replies in your voice, records meeting notes, schedules meetings and runs routines across 3,000+ apps, with approvals.",
  "bestFor": [
   "Busy founders",
   "Slack-based teams",
   "Sales and ops teams automating admin"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.lindy.ai",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "20% for 12 months"
  }
 },
 {
  "slug": "viktor",
  "name": "Viktor",
  "category": "ai-tools",
  "network": "Dub",
  "tagline": "AI employee in Slack or Teams that does work across your tools",
  "description": "Viktor is an AI employee in Slack, Microsoft Teams and email that logs into 9,800+ tools to run outreach, update CRMs, build reports, ship internal apps and run automations.",
  "bestFor": [
   "Startups living in Slack",
   "Ops and revenue teams",
   "Founders wanting no per-seat AI"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.viktor.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "15–20% for 12 months"
  }
 },
 {
  "slug": "marblism",
  "name": "Marblism",
  "category": "ai-tools",
  "network": "Dub",
  "tagline": "AI employees for inbox, social, leads, SEO, calls and website",
  "description": "Marblism gives small businesses AI employees: Eva (inbox and meetings), Sonny (social), Stan (lead gen), Penny (SEO), Rachel (AI receptionist), Walter (website) and Linda (legal).",
  "bestFor": [
   "Solo founders and local businesses",
   "Small service firms",
   "Teams wanting an AI receptionist"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.marblism.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "US",
   "UK",
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "30% lifetime"
  }
 },
 {
  "slug": "julius",
  "name": "Julius",
  "category": "ai-tools",
  "network": "Dub",
  "tagline": "AI workspace for data analysis, charts and reports",
  "description": "Julius is an AI workspace that analyses spreadsheets and databases, builds charts, reports and presentations, and runs research agents. It connects to Google Drive, Snowflake, BigQuery and Postgres.",
  "bestFor": [
   "Founders analysing sales data",
   "Teams without a data analyst",
   "Consultants building client reports"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://julius.ai",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "50% for 12 months"
  }
 },
 {
  "slug": "fyxer",
  "name": "Fyxer",
  "category": "ai-tools",
  "network": "Dub",
  "tagline": "AI assistant that sorts your inbox and takes meeting notes",
  "description": "Fyxer works inside Gmail and Outlook to label email, draft replies in your tone and record meetings with notes and follow-ups. Built for client-facing teams.",
  "bestFor": [
   "Busy founders with full inboxes",
   "Client-facing agencies and consultancies",
   "Sales and client services teams"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.fyxer.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "agency",
   "consulting",
   "saas",
   "freelancing"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "20–30% for 12 months"
  }
 },
 {
  "slug": "superscale",
  "name": "Superscale",
  "category": "ai-tools",
  "network": "Dub",
  "tagline": "AI ad creative and media buying inside Claude and ChatGPT",
  "description": "Superscale adds an AI marketing team to Claude, ChatGPT and Grok: it researches competitors' ads, makes static and video ads from your product photos and drafts Meta and Google Ads changes.",
  "bestFor": [
   "Ecommerce brands running Meta ads",
   "Small marketing teams",
   "Agencies managing several brands"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://superscale.ai",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "ecommerce",
   "dropshipping",
   "agency",
   "digital-products"
  ],
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "Up to 25% for 12 months"
  }
 },
 {
  "slug": "miro",
  "name": "Miro",
  "category": "productivity",
  "network": "Reditus",
  "tagline": "AI-powered online whiteboard for team collaboration",
  "description": "Miro is a visual workspace for brainstorming, diagrams, roadmaps and workshops, with AI that generates diagrams, summaries, prototypes and slides, plus AI workflows and agents.",
  "bestFor": [
   "Remote and cross-border teams",
   "Product and strategy planning",
   "Agencies running client workshops"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://miro.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "30% for 12 months"
  }
 },
 {
  "slug": "superhuman",
  "name": "Superhuman",
  "category": "productivity",
  "network": "Dub",
  "tagline": "AI email, writing and docs suite (Superhuman Mail, Grammarly)",
  "description": "Superhuman is a suite of Superhuman Mail, Grammarly, Docs and the Go AI agent. AI triages your inbox, drafts replies in your voice, fixes writing and translates across apps.",
  "bestFor": [
   "Founders handling heavy email",
   "Sales teams using HubSpot or Salesforce",
   "Teams writing in English as a second language"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://superhuman.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "35% for 12 months"
  }
 },
 {
  "slug": "granola",
  "name": "Granola",
  "category": "productivity",
  "network": "Dub",
  "tagline": "Bot-free AI meeting notes for any call",
  "description": "Granola captures meeting audio from your device (no bot joins), turns your rough notes into full AI notes, and lets you chat across all past meetings. Works with Zoom, Meet, Teams and in-person.",
  "bestFor": [
   "Founders on back-to-back calls",
   "Sales and investor meetings",
   "Consultants and agencies"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.granola.ai",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "CPL",
   "offer": "$20 per activated user"
  }
 },
 {
  "slug": "cal-com",
  "name": "Cal.com",
  "category": "productivity",
  "network": "Dub",
  "tagline": "Open-source scheduling, free for individuals",
  "description": "Cal.com gives you booking links that sync with your calendars, take Stripe or PayPal payments and send reminders. Teams add round-robin, routing forms and booking analytics.",
  "bestFor": [
   "Freelancers and consultants",
   "Sales teams booking demos",
   "Teams across time zones"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://cal.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "20% for 12 months"
  }
 },
 {
  "slug": "signnow",
  "name": "signNow",
  "category": "productivity",
  "network": "Impact",
  "tagline": "Low-cost e-signatures with unlimited users",
  "description": "signNow (by airSlate) lets teams send documents for legally binding e-signature, reuse templates, bulk send and collect payments, with unlimited users on every plan.",
  "bestFor": [
   "Small teams sending contracts",
   "Businesses on a tight budget",
   "Salesforce and NetSuite users"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.signnow.com",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "CPA",
   "offer": "$40–$1,000 per sale"
  }
 },
 {
  "slug": "signeasy",
  "name": "Signeasy",
  "category": "productivity",
  "network": "Reditus",
  "tagline": "Simple e-signatures with AI contract summaries",
  "description": "Signeasy lets you sign and send documents from web, mobile, Google Workspace and Microsoft apps, with templates, reminders, AI contract summaries and an MCP for Claude and ChatGPT.",
  "bestFor": [
   "Sole proprietors and freelancers",
   "Small teams on Google Workspace or Microsoft 365",
   "HR and sales teams"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://signeasy.com",
  "affiliateUrl": "https://signeasy.com/?red=werris",
  "status": "approved",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "25% for 12 months"
  }
 },
 {
  "slug": "oneflow",
  "name": "Oneflow",
  "category": "productivity",
  "network": "Reditus",
  "tagline": "Contract management with e-signing and AI review",
  "description": "Oneflow is a Swedish contract platform: create interactive contracts, approve, e-sign (incl. EU eIDs) and track renewals, with AI writing, summary, extraction and risk review.",
  "bestFor": [
   "European sales and HR teams",
   "Companies with many recurring contracts",
   "HubSpot and Salesforce users"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://oneflow.com",
  "affiliateUrl": "",
  "status": "pending",
  "regions": [
   "EU",
   "DE",
   "UK",
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-17",
  "commission": {
   "type": "RevShare",
   "offer": "20% for 12 months"
  }
 },
 {
  "pricingNote": "See current plans and pricing on the official website.",
  "affiliateUrl": "",
  "status": "pending",
  "lastVerified": "2026-12-18",
  "network": "Reditus",
  "slug": "n-rich",
  "name": "N.Rich",
  "category": "marketing-automation",
  "tagline": "B2B account-based marketing and intent-led ads.",
  "description": "N.Rich is an ABM platform that tracks intent across topics, runs article, video, cross-channel and display ads to target accounts, syncs LinkedIn audiences and pushes engagement into Salesforce or HubSpot.",
  "bestFor": [
   "B2B companies with a defined target-account list",
   "Marketing teams running ABM on LinkedIn and display",
   "Mid-market and enterprise sales-led SaaS"
  ],
  "officialUrl": "https://nrich.io",
  "regions": [
   "EU",
   "UK",
   "US",
   "GLOBAL"
  ],
  "businessTypes": [
   "saas",
   "agency",
   "consulting",
   "manufacturing"
  ],
  "commission": {
   "type": "RevShare",
   "offer": "15% for 12 months"
  }
 },
 {
  "pricingNote": "See current plans and pricing on the official website.",
  "affiliateUrl": "https://guideflow.com/?red=werris",
  "status": "approved",
  "lastVerified": "2026-12-18",
  "network": "Reditus",
  "slug": "guideflow",
  "name": "Guideflow",
  "category": "website-no-code",
  "tagline": "Interactive product demos that turn visitors into leads.",
  "description": "Guideflow builds clickable, AI-assisted product demos and tours you can embed on your site, share by link or export as video/GIF, with lead forms, visitor identification and analytics.",
  "bestFor": [
   "SaaS teams replacing live demos with self-serve tours",
   "Sales teams sending personalised demos",
   "Marketers adding interactive demos to landing pages"
  ],
  "officialUrl": "https://www.guideflow.com",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "saas",
   "agency",
   "digital-products"
  ],
  "commission": {
   "type": "RevShare",
   "offer": "20% for 12 months"
  }
 },
 {
  "pricingNote": "See current plans and pricing on the official website.",
  "affiliateUrl": "https://www.insightful.io/?red=werris",
  "status": "approved",
  "lastVerified": "2026-12-18",
  "network": "Reditus",
  "slug": "insightful",
  "name": "Insightful",
  "category": "employee-monitoring",
  "tagline": "Time tracking and workforce analytics for remote teams.",
  "description": "Insightful tracks time and attendance, app, website and AI-tool use, workload and project time across office, hybrid and remote teams, with process intelligence on higher tiers.",
  "bestFor": [
   "Remote and distributed teams",
   "Agencies billing by project time",
   "Operations leads measuring capacity and workload"
  ],
  "officialUrl": "https://www.insightful.io",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "commission": {
   "type": "RevShare",
   "offer": "30% for 12 months"
  }
 },
 {
  "pricingNote": "See current plans and pricing on the official website.",
  "affiliateUrl": "",
  "status": "pending",
  "lastVerified": "2026-12-18",
  "network": "Reditus",
  "slug": "convert",
  "name": "Convert",
  "category": "website-no-code",
  "tagline": "Privacy-first A/B testing and experimentation.",
  "description": "Convert Experiences runs A/B, split-URL, multivariate and full-stack tests with heatmaps, feature flags and Shopify price and theme testing, hosted on EU servers.",
  "bestFor": [
   "E-commerce stores optimising conversion",
   "Growth teams running regular experiments",
   "EU companies that need GDPR-friendly testing"
  ],
  "officialUrl": "https://www.convert.com",
  "regions": [
   "EU",
   "UK",
   "US",
   "GLOBAL"
  ],
  "businessTypes": [
   "ecommerce",
   "saas",
   "agency"
  ],
  "commission": {
   "type": "RevShare",
   "offer": "20% for 12 months"
  }
 },
 {
  "pricingNote": "See current plans and pricing on the official website.",
  "affiliateUrl": "",
  "status": "pending",
  "lastVerified": "2026-12-18",
  "network": "Reditus",
  "slug": "buzz-ai",
  "name": "Buzz.ai",
  "category": "linkedin-automation",
  "tagline": "AI sales outreach across LinkedIn, email and phone.",
  "description": "Buzz.ai runs multichannel outbound — LinkedIn and email sequences, calling and voicemail drops — with AI targeting, an optional managed 'AI Employee' and a built-in pipeline CRM.",
  "bestFor": [
   "Founders doing their own outbound",
   "SDR teams running LinkedIn plus email",
   "Agencies offering outbound to clients"
  ],
  "officialUrl": "https://buzz.ai",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "saas",
   "agency",
   "consulting",
   "import-export",
   "wholesale"
  ],
  "commission": {
   "type": "RevShare",
   "offer": "25% for 12 months"
  }
 },
 {
  "pricingNote": "See current plans and pricing on the official website.",
  "affiliateUrl": "",
  "status": "pending",
  "lastVerified": "2026-12-18",
  "network": "Reditus",
  "slug": "recruiterpm",
  "name": "RecruiterPM",
  "category": "global-hiring",
  "tagline": "All-in-one ATS and CRM for recruiters and employers.",
  "description": "RecruiterPM combines an applicant tracking system, recruiting CRM, job-board distribution, branded career pages, AI search & match and email/SMS campaigns for agencies and in-house teams.",
  "bestFor": [
   "Recruitment agencies",
   "Employers hiring at volume",
   "Multi-location businesses with separate pipelines"
  ],
  "officialUrl": "https://www.recruiterpm.com",
  "regions": [
   "US",
   "GLOBAL"
  ],
  "businessTypes": "all",
  "commission": {
   "type": "RevShare",
   "offer": "8–10% for 12 months"
  }
 },
 {
  "pricingNote": "See current plans and pricing on the official website.",
  "affiliateUrl": "",
  "status": "pending",
  "lastVerified": "2026-12-18",
  "network": "Reditus",
  "slug": "alli-ai",
  "name": "Alli AI",
  "category": "ai-search-visibility",
  "tagline": "Automated on-page SEO and AI-search optimisation.",
  "description": "Alli AI applies technical SEO, AEO and GEO fixes across your pages automatically, serves pre-rendered HTML to AI crawlers and installs on WordPress, Shopify, Webflow and other stacks.",
  "bestFor": [
   "Agencies managing many client sites",
   "E-commerce sites with thousands of pages",
   "Teams wanting AI-search (GEO) visibility fixes"
  ],
  "officialUrl": "https://www.alliai.com",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "commission": {
   "type": "RevShare",
   "offer": "20% for 12 months"
  }
 },
 {
  "pricingNote": "See current plans and pricing on the official website.",
  "affiliateUrl": "",
  "status": "pending",
  "lastVerified": "2026-12-18",
  "network": "Reditus",
  "slug": "pointerpro",
  "name": "Pointerpro",
  "category": "marketing-automation",
  "tagline": "Lead-generating quizzes and assessments with automated reports.",
  "description": "Pointerpro builds questionnaires, scored assessments and quizzes with AI, then sends each respondent a personalised report — used for lead generation, consulting diagnostics and training.",
  "bestFor": [
   "Consultants selling with diagnostics",
   "B2B marketers using scorecards for leads",
   "Coaches and trainers assessing clients"
  ],
  "officialUrl": "https://pointerpro.com",
  "regions": [
   "EU",
   "UK",
   "GLOBAL"
  ],
  "businessTypes": [
   "consulting",
   "agency",
   "saas",
   "digital-products"
  ],
  "commission": {
   "type": "RevShare",
   "offer": "25% for 12 months"
  }
 },
 {
  "pricingNote": "See current plans and pricing on the official website.",
  "affiliateUrl": "https://www.warmupinbox.com/?red=werris",
  "status": "approved",
  "lastVerified": "2026-12-18",
  "network": "Reditus",
  "slug": "warmupinbox",
  "name": "Warmup Inbox",
  "category": "cold-email-deliverability",
  "tagline": "Email warm-up to keep cold email out of spam.",
  "description": "Warmup Inbox warms your sending inboxes through a network of 30K+ real inboxes, monitors spam placement and reputation, and adds outreach sequences and an API.",
  "bestFor": [
   "Teams starting cold email on new domains",
   "Agencies running many client inboxes",
   "Anyone seeing outreach land in spam"
  ],
  "officialUrl": "https://www.warmupinbox.com",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "commission": {
   "type": "RevShare",
   "offer": "20% lifetime"
  }
 },
 {
  "pricingNote": "See current plans and pricing on the official website.",
  "affiliateUrl": "https://www.emaillistverify.com/?red=werris",
  "status": "approved",
  "lastVerified": "2026-12-18",
  "network": "Reditus",
  "slug": "emaillistverify",
  "name": "EmailListVerify",
  "category": "cold-email-deliverability",
  "tagline": "Email verification and list cleaning to cut bounces.",
  "description": "EmailListVerify cleans email lists in bulk or via API, finds emails, monitors blacklists and tests inbox placement, verifying 100K+ emails an hour.",
  "bestFor": [
   "Cleaning lists before cold outreach",
   "E-commerce and newsletter senders reducing bounces",
   "Developers verifying sign-ups by API"
  ],
  "officialUrl": "https://www.emaillistverify.com",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": "all",
  "commission": {
   "type": "RevShare",
   "offer": "15% lifetime"
  }
 },
 {
  "slug": "1st-formations",
  "name": "1st Formations",
  "category": "company-formation",
  "network": "Impact",
  "tagline": "UK Ltd formation with a package for non-UK residents.",
  "description": "1st Formations registers UK limited companies and has a Non-Residents Package with the Companies House fee, three London address services and a Revolut, Wise or Payoneer referral. It only accepts residents of a published list of countries, which includes Türkiye.",
  "bestFor": [
   "Non-UK residents forming a UK Ltd",
   "Founders who need a London registered office",
   "Bundled VAT registration and compliance support"
  ],
  "pricingNote": "Non-Residents Package £199.99 + VAT, including the £100 Companies House fee.",
  "officialUrl": "https://www.1stformations.co.uk/package/non-residents/",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "UK"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19",
  "commission": {
   "type": "RevShare",
   "offer": "Up to 15% of net order value, 30-day cookie (Impact)"
  }
 },
 {
  "slug": "rapid-formations",
  "name": "Rapid Formations",
  "category": "company-formation",
  "network": "Impact",
  "tagline": "Low-cost UK Ltd packages for non-residents.",
  "description": "Rapid Formations registers UK limited companies with Non-Residents packages that include three London address services, 12 months of its compliance service and a Wise Business referral. It only accepts residents of a published list of countries, which includes Türkiye.",
  "bestFor": [
   "Lowest upfront cost for non-residents",
   "Founders who want a Wise account referral",
   "VAT and PAYE registration in the Plus package"
  ],
  "pricingNote": "See current non-resident packages on the official website.",
  "officialUrl": "https://www.rapidformations.co.uk/compare-packages/non-residents/",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "UK"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19",
  "commission": {
   "type": "RevShare",
   "offer": "Up to 20% (network to confirm on application)"
  }
 },
 {
  "slug": "paddle",
  "name": "Paddle",
  "category": "sales-tax-vat",
  "network": "PartnerStack",
  "tagline": "Merchant of record for software sellers, global tax handled.",
  "description": "Paddle sells your software or SaaS as merchant of record: it runs checkout and subscriptions, collects and pays global sales tax and VAT, and handles fraud and payment support. It works with software businesses in every country except a published unsupported list, which does not include Türkiye.",
  "bestFor": [
   "Turkish SaaS and software companies selling abroad",
   "Offloading global VAT and sales tax",
   "Subscription billing"
  ],
  "pricingNote": "5% + 50¢ per checkout transaction, no monthly fee.",
  "officialUrl": "https://www.paddle.com/",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "GLOBAL",
   "TR"
  ],
  "businessTypes": [
   "saas",
   "digital-products"
  ],
  "lastVerified": "2026-12-19"
 },
 {
  "slug": "paysera",
  "name": "Paysera",
  "category": "business-banking",
  "network": "Direct",
  "tagline": "EU business account with an IBAN, open to Türkiye-registered companies.",
  "description": "Paysera is a Lithuania-based payment institution with online business accounts. Its official list of countries where business accounts are available includes Türkiye; companies registered outside SEPA pay an opening fee and a monthly fee.",
  "bestFor": [
   "Turkish companies that need an EU IBAN",
   "Receiving EUR from European clients",
   "Opening an account fully online"
  ],
  "pricingNote": "Companies outside SEPA: €10 opening fee, €5/month.",
  "officialUrl": "https://www.paysera.com/v2/en/business-account-opening",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "TR",
   "EU"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19"
 },
 {
  "slug": "iyzico",
  "name": "iyzico",
  "category": "international-payments",
  "network": "Direct",
  "tagline": "Turkish payment gateway that accepts USD, EUR and GBP card payments.",
  "description": "iyzico is a Türkiye-based payment provider with Virtual POS, pay-by-link and marketplace payments for Turkish companies. With its Multi Currency add-on, you can take Visa and Mastercard payments in USD, EUR, GBP, CHF and NOK as well as TRY.",
  "bestFor": [
   "Turkish online shops with foreign buyers",
   "Pay-by-link sales without a website",
   "Marketplaces paying Turkish sub-sellers"
  ],
  "pricingNote": "See current fees on the official website.",
  "officialUrl": "https://www.iyzico.com/isim-icin/sanal-pos",
  "affiliateUrl": "",
  "status": "not-applied",
  "regions": [
   "TR"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19"
 },
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "mera-work",
 "name": "Mera Work",
 "category": "employee-monitoring",
 "tagline": "Low-cost time tracking and employee monitoring.",
 "description": "Mera Work (formerly Mera Monitor) tracks time, app and website use, takes interval screenshots and offers live screen views and productivity reports for remote and office teams.",
 "bestFor": [
  "Small remote teams that need cheap time tracking",
  "Agencies tracking billable hours",
  "Managers who want app and website usage reports"
 ],
 "officialUrl": "https://mera.work",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "commission": {
  "type": "RevShare",
  "offer": "30% lifetime"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "superside-pro",
 "name": "Superside Pro",
 "category": "marketing-automation",
 "tagline": "Ad reporting, AI analysis and creative concepts for paid social.",
 "description": "Superside Pro (formerly Superads) gives paid-social teams AI-built ad reports, competitor research and performance-based ad concepts, with pay-as-you-go access to Superside's creative team.",
 "bestFor": [
  "Brands spending meaningfully on Meta and other paid social",
  "Performance marketers who need creative ideas from data",
  "Agencies reporting on many ad accounts"
 ],
 "officialUrl": "https://www.superads.ai",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "ecommerce",
  "saas",
  "agency",
  "digital-products"
 ],
 "commission": {
  "type": "RevShare",
  "offer": "30–40% for 12 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "salestarget",
 "name": "SalesTarget.ai",
 "category": "cold-email-deliverability",
 "tagline": "Lead data, cold email, LinkedIn automation and CRM in one.",
 "description": "SalesTarget.ai combines a B2B lead database, unlimited-mailbox cold email with warmup, LinkedIn automation, a unified inbox and an optional CRM and dialer.",
 "bestFor": [
  "Founders running their own outbound",
  "Agencies sending cold email for clients",
  "Small SDR teams wanting one outbound tool"
 ],
 "officialUrl": "https://salestarget.ai",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "saas",
  "agency",
  "consulting",
  "import-export"
 ],
 "commission": {
  "type": "RevShare",
  "offer": "25% for 12 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "firstquote",
 "name": "FirstQuote.ai",
 "category": "crm-sales",
 "tagline": "AI auto-replies to Yelp, Thumbtack and Google LSA leads.",
 "description": "FirstQuote.ai answers new job leads from Yelp, Thumbtack and Google Local Services within seconds, filters out duplicates and books estimates straight onto your calendar.",
 "bestFor": [
  "Home-service and trades businesses buying marketplace leads",
  "Contractors who miss leads while on jobs",
  "Local agencies managing lead replies for clients"
 ],
 "officialUrl": "https://firstquote.ai",
 "regions": [
  "US"
 ],
 "businessTypes": [
  "agency",
  "consulting"
 ],
 "commission": {
  "type": "RevShare",
  "offer": "35% for 12 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "https://icompass.io/?red=werris",
 "status": "approved",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "compass",
 "name": "Compass",
 "category": "customer-support",
 "tagline": "Digital adoption: in-app guides, tips and knowledge base.",
 "description": "Compass is a digital adoption platform that adds step-by-step guides, automatic in-app assists and knowledge articles on top of your web app or internal tools.",
 "bestFor": [
  "SaaS teams improving user onboarding",
  "Companies training staff on internal software",
  "Support teams cutting how-to tickets"
 ],
 "officialUrl": "https://icompass.io",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "saas",
  "agency"
 ],
 "commission": {
  "type": "RevShare",
  "offer": "20–35% for 12 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "leavo",
 "name": "Leavo",
 "category": "global-hiring",
 "tagline": "Leave, time-off and shift management for teams.",
 "description": "Leavo handles leave requests and approvals, time tracking, shift planning and overtime with an AI assistant and an audit trail.",
 "bestFor": [
  "Small and mid-size teams tracking holidays in spreadsheets",
  "Managers planning shifts and cover",
  "Remote teams across several countries"
 ],
 "officialUrl": "https://leavo.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "commission": {
  "type": "RevShare",
  "offer": "35% for 36 months to lifetime"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "https://www.babylovegrowth.ai/?red=werris",
 "status": "approved",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "babylovegrowth",
 "name": "BabyLoveGrowth.ai",
 "category": "ai-search-visibility",
 "tagline": "Autopilot SEO and AI-search articles with backlinks.",
 "description": "BabyLoveGrowth writes and publishes branded SEO articles to your site, builds contextual backlinks, posts on Reddit and Quora and tracks visibility on Google, ChatGPT and Perplexity.",
 "bestFor": [
  "Founders who want SEO content without hiring writers",
  "Small SaaS and e-commerce sites",
  "Agencies scaling content for clients"
 ],
 "officialUrl": "https://www.babylovegrowth.ai",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "saas",
  "ecommerce",
  "agency",
  "digital-products"
 ],
 "commission": {
  "type": "RevShare",
  "offer": "25–35% for 12 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "page-pulse",
 "name": "Page Pulse",
 "category": "website-no-code",
 "tagline": "Simple site analytics with heatmaps and AI insights.",
 "description": "Page Pulse is a simple GA4 alternative: visitors, conversions, channels, auto-tracked clicks, heatmaps and AI page grading across all your sites in one dashboard.",
 "bestFor": [
  "Marketers who find GA4 too complex",
  "Agencies tracking many landing pages",
  "Founders who want answers, not reports"
 ],
 "officialUrl": "https://getpagepulse.io",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "commission": {
  "type": "RevShare",
  "offer": "30–40% for 12–24 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "team-pulse",
 "name": "Team Pulse",
 "category": "employee-monitoring",
 "tagline": "Projects and sales pipelines in one simple workspace.",
 "description": "Team Pulse combines drag-and-drop project boards, tasks, chat and a lightweight sales pipeline with leaderboards and AI insights.",
 "bestFor": [
  "Small teams that want projects and a CRM in one app",
  "Agencies tracking client work and deals",
  "Founders replacing Asana plus a CRM"
 ],
 "officialUrl": "https://goteampulse.io",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "commission": {
  "type": "RevShare",
  "offer": "30–40% for 12–24 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "signitic",
 "name": "Signitic",
 "category": "marketing-automation",
 "tagline": "Centrally managed email signatures with banner campaigns.",
 "description": "Signitic (part of Positive) deploys consistent email signatures across Google Workspace and Microsoft 365, with banner campaigns, segmentation, A/B tests and stats.",
 "bestFor": [
  "Companies with 20+ staff wanting consistent signatures",
  "Marketing teams using email signatures as an ad channel",
  "Multi-entity groups"
 ],
 "officialUrl": "https://www.signitic.com",
 "regions": [
  "EU",
  "UK",
  "GLOBAL"
 ],
 "businessTypes": "all",
 "commission": {
  "type": "RevShare",
  "offer": "30% for 12 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "textexpander",
 "name": "TextExpander",
 "category": "productivity",
 "tagline": "Snippets that type your most-used text for you.",
 "description": "TextExpander turns frequently typed replies, templates and code into shortcuts that expand anywhere, with shared team libraries, fill-ins and AI snippet suggestions.",
 "bestFor": [
  "Support and sales teams with repeated replies",
  "Founders writing the same emails daily",
  "Teams wanting consistent messaging"
 ],
 "officialUrl": "https://textexpander.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "commission": {
  "type": "RevShare",
  "offer": "20% for 12 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "gixo",
 "name": "Gixo",
 "category": "ai-tools",
 "tagline": "AI decks, charts, proposals and documents from your files.",
 "description": "Gixo is a set of AI tools (Lumen, Prism, Quill, Keystone, Folio) that turn files into editable PowerPoint decks, Word documents, charts, proposals and PDFs.",
 "bestFor": [
  "Consultants producing decks and proposals",
  "Founders preparing pitch and sales decks",
  "Teams that need editable Office output"
 ],
 "officialUrl": "https://gixo.ai",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "consulting",
  "agency",
  "saas"
 ],
 "commission": {
  "type": "RevShare",
  "offer": "30% for 12 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "orateur",
 "name": "Orateur",
 "category": "ai-tools",
 "tagline": "24/7 AI voice receptionist that books and transfers calls.",
 "description": "Orateur answers calls with an AI voice agent that takes messages, books appointments, transfers calls and can work on WhatsApp, with call history and analytics.",
 "bestFor": [
  "Clinics, salons and local services missing calls",
  "Small businesses without a receptionist",
  "Agencies running phone lines for clients"
 ],
 "officialUrl": "https://orateur.ai",
 "regions": [
  "UK",
  "EU",
  "GLOBAL"
 ],
 "businessTypes": "all",
 "commission": {
  "type": "RevShare",
  "offer": "30% for 24 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "expandi",
 "name": "Expandi",
 "category": "linkedin-automation",
 "tagline": "Cloud LinkedIn and email outreach automation.",
 "description": "Expandi automates LinkedIn connection requests, messages and follow-ups alongside email in multichannel sequences, running from the cloud with dedicated IPs.",
 "bestFor": [
  "Consultants and agencies prospecting on LinkedIn",
  "B2B founders doing social selling",
  "Lead-gen agencies managing many accounts"
 ],
 "officialUrl": "https://expandi.io",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "agency",
  "consulting",
  "saas"
 ],
 "commission": {
  "type": "RevShare",
  "offer": "20–30% for 12 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "https://truereview.co/?red=werris",
 "status": "approved",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "truereview",
 "name": "TrueReview",
 "category": "marketing-automation",
 "tagline": "Get more Google reviews and reply to every one.",
 "description": "TrueReview automates review requests after each job, helps reply to Google reviews and tracks competitors, aimed at local and service businesses.",
 "bestFor": [
  "Local service businesses relying on Google reviews",
  "Clinics and agencies managing reputation",
  "Multi-location businesses"
 ],
 "officialUrl": "https://truereview.co",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "commission": {
  "type": "RevShare",
  "offer": "20% lifetime"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "teemyco",
 "name": "Teemyco",
 "category": "productivity",
 "tagline": "A virtual office for remote and hybrid teams.",
 "description": "Teemyco gives remote teams a visual virtual office with rooms, presence and one-click voice and video, so colleagues can see who is available and talk instantly.",
 "bestFor": [
  "Fully remote teams missing office spontaneity",
  "Hybrid teams across time zones",
  "Agencies with distributed staff"
 ],
 "officialUrl": "https://www.teemyco.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "commission": {
  "type": "RevShare",
  "offer": "30% for 12 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "webinargeek",
 "name": "WebinarGeek",
 "category": "creator-digital-products",
 "tagline": "European webinar platform for live and automated webinars.",
 "description": "WebinarGeek runs live, automated and on-demand webinars in the browser with registration pages, interaction tools, branding and marketing integrations.",
 "bestFor": [
  "B2B marketers using webinars for lead generation",
  "Trainers and educators",
  "EU companies that want EU-hosted webinars"
 ],
 "officialUrl": "https://www.webinargeek.com",
 "regions": [
  "EU",
  "UK",
  "GLOBAL"
 ],
 "businessTypes": "all",
 "commission": {
  "type": "RevShare",
  "offer": "20% lifetime"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "rankbolt",
 "name": "RankBolt",
 "category": "seo-social",
 "tagline": "AI SEO engine that writes and publishes blog posts.",
 "description": "RankBolt researches your market and keywords, writes SEO blog posts and publishes them to WordPress, Webflow or Shopify, and tracks AI-search visibility.",
 "bestFor": [
  "Founders who want automated SEO blogging",
  "Small e-commerce and SaaS sites",
  "Agencies producing content at scale"
 ],
 "officialUrl": "https://rankbolt.ai",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "saas",
  "ecommerce",
  "agency",
  "digital-products"
 ],
 "commission": {
  "type": "RevShare",
  "offer": "30% for 36 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "https://uptimerobot.com/?red=werris",
 "status": "approved",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "uptimerobot",
 "name": "UptimeRobot",
 "category": "website-no-code",
 "tagline": "Website and server uptime monitoring with status pages.",
 "description": "UptimeRobot checks websites, APIs, ports and SSL on a schedule and alerts by email, SMS, Slack, webhooks and more, with public status pages.",
 "bestFor": [
  "Anyone running a website or SaaS",
  "Agencies monitoring client sites",
  "Small dev teams needing alerts"
 ],
 "officialUrl": "https://uptimerobot.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "commission": {
  "type": "RevShare",
  "offer": "20% lifetime"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "alttext-ai",
 "name": "AltText.ai",
 "category": "seo-social",
 "tagline": "Automatic SEO alt text for every image.",
 "description": "AltText.ai generates image alt text for accessibility and SEO, in bulk, for websites and e-commerce catalogues.",
 "bestFor": [
  "E-commerce stores with large catalogues",
  "Publishers fixing accessibility",
  "Agencies doing SEO cleanup"
 ],
 "officialUrl": "https://alttext.ai",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "ecommerce",
  "agency",
  "digital-products"
 ],
 "commission": {
  "type": "RevShare",
  "offer": "25% for 12 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "seospace",
 "name": "SEOSpace",
 "category": "ai-search-visibility",
 "tagline": "SEO plugin and AI agents for Squarespace sites.",
 "description": "SEOSpace audits Squarespace pages, tracks keywords and AI visibility, and on higher plans uses AI agents to draft titles, blog posts and review replies for approval.",
 "bestFor": [
  "Squarespace site owners",
  "Small businesses on Squarespace",
  "Agencies managing Squarespace clients"
 ],
 "officialUrl": "https://www.seospace.co",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "commission": {
  "type": "RevShare",
  "offer": "25% for 12 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "authoredup",
 "name": "AuthoredUp",
 "category": "linkedin-automation",
 "tagline": "LinkedIn post editor, AI writing and content analytics.",
 "description": "AuthoredUp is a LinkedIn writing tool with a formatting editor, previews, AI writing in your voice, saved posts, content analytics and API/MCP access.",
 "bestFor": [
  "Founders building a LinkedIn audience",
  "Ghostwriters and agencies",
  "B2B teams posting from several profiles"
 ],
 "officialUrl": "https://authoredup.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "consulting",
  "agency",
  "saas"
 ],
 "commission": {
  "type": "RevShare",
  "offer": "25% for 12 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "eurekaa",
 "name": "Eurekaa",
 "category": "creator-digital-products",
 "tagline": "Validate and build online courses, books and content ideas.",
 "description": "Eurekaa helps creators, coaches and consultants research and score topics with demand data, then outline and draft courses, books and how-to content with AI.",
 "bestFor": [
  "Coaches and consultants creating courses",
  "Creators validating digital product ideas",
  "Teachers building lesson plans"
 ],
 "officialUrl": "https://eurekaa.io",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "digital-products",
  "consulting",
  "freelancing"
 ],
 "commission": {
  "type": "RevShare",
  "offer": "25% for 12 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "billingnow",
 "name": "BillingNow",
 "category": "accounting-tax",
 "tagline": "AI-assisted invoicing and expenses for freelancers.",
 "description": "BillingNow creates and sends invoices, tracks expenses and payments and offers an AI assistant, with unlimited usage on one flat plan.",
 "bestFor": [
  "Freelancers and consultants",
  "Small agencies invoicing international clients",
  "Founders who want simple billing without an accountant"
 ],
 "officialUrl": "https://billingnow.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "freelancing",
  "consulting",
  "agency"
 ],
 "commission": {
  "type": "RevShare",
  "offer": "35% for 36 months to lifetime"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "socialdesk",
 "name": "SocialDesk",
 "category": "seo-social",
 "tagline": "AI social media scheduling, images and unified inbox.",
 "description": "SocialDesk schedules posts across social networks, generates AI images and captions and brings comments and DMs into one inbox.",
 "bestFor": [
  "Solo creators and small brands",
  "Agencies managing several social accounts",
  "Teams wanting a scheduler plus inbox in one"
 ],
 "officialUrl": "https://socialdesk.ai",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "commission": {
  "type": "RevShare",
  "offer": "30% for 24 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "simplybook",
 "name": "SimplyBook.me",
 "category": "productivity",
 "tagline": "Online booking system with website, payments and apps.",
 "description": "SimplyBook.me gives service businesses a booking website and widget, client app, payments and deposits, POS, SMS and WhatsApp reminders and an AI voice booking add-on.",
 "bestFor": [
  "Salons, clinics and studios",
  "Consultants and coaches selling sessions",
  "Multi-location service businesses"
 ],
 "officialUrl": "https://simplybook.me",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "commission": {
  "type": "RevShare",
  "offer": "25% for 24 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "https://grapeleads.com/?gr_pk=wqma",
 "status": "approved",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "grape-leads",
 "name": "Grape Leads",
 "category": "lead-data",
 "tagline": "Find local businesses that have no website.",
 "description": "Grape Leads searches a map area for small businesses without a website, giving web designers and agencies a ready list of prospects.",
 "bestFor": [
  "Web designers and freelancers",
  "Small agencies selling websites",
  "Local marketing consultants"
 ],
 "officialUrl": "https://grapeleads.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "agency",
  "freelancing"
 ],
 "commission": {
  "type": "RevShare",
  "offer": "25% for 12 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "user-com",
 "name": "User.com",
 "category": "marketing-automation",
 "tagline": "Marketing automation, CRM, chat and CDP for growing companies.",
 "description": "User.com (part of Positive) combines email and multichannel campaigns, marketing automation, forms and landing pages, live chat, a sales CRM and customer data activation.",
 "bestFor": [
  "Mid-size companies replacing several marketing tools",
  "E-commerce brands running automation",
  "EU companies wanting an EU vendor"
 ],
 "officialUrl": "https://user.com",
 "regions": [
  "EU",
  "UK",
  "GLOBAL"
 ],
 "businessTypes": [
  "ecommerce",
  "saas",
  "agency"
 ],
 "commission": {
  "type": "RevShare",
  "offer": "30% for 12 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "https://www.getreditus.com/?red=werris",
 "status": "approved",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "reditus",
 "name": "Reditus",
 "category": "marketing-automation",
 "tagline": "Affiliate and referral program software for B2B SaaS.",
 "description": "Reditus lets B2B SaaS companies launch in-app referral and affiliate programs, track partners and payouts, and get listed in a marketplace of 28,000+ B2B affiliates.",
 "bestFor": [
  "B2B SaaS founders launching an affiliate program",
  "SaaS teams wanting in-app referrals",
  "Companies seeking B2B affiliates"
 ],
 "officialUrl": "https://www.getreditus.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "saas"
 ],
 "commission": {
  "type": "RevShare",
  "offer": "30–40% for 24–36 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "https://ahaslides.com/?red=werris",
 "status": "approved",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "ahaslides",
 "name": "AhaSlides",
 "category": "creator-digital-products",
 "tagline": "Interactive presentations with live polls, quizzes and Q&A.",
 "description": "AhaSlides adds live polls, quizzes, word clouds, Q&A and AI slide generation to presentations, webinars, trainings and team meetings.",
 "bestFor": [
  "Trainers and educators running interactive sessions",
  "Teams hosting all-hands and workshops",
  "Marketers running engaging webinars"
 ],
 "officialUrl": "https://ahaslides.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "commission": {
  "type": "RevShare",
  "offer": "25% for 1 month"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "pixelfree-studio",
 "name": "PixelFree Studio",
 "category": "website-no-code",
 "tagline": "Design-to-code for web, mobile and desktop apps.",
 "description": "PixelFree Studio turns designs (including Figma imports) into front-end code for React, Angular, Vue and desktop apps, with a design prototyper and templates.",
 "bestFor": [
  "Front-end developers speeding up UI work",
  "Agencies building client apps",
  "Startups turning Figma designs into code"
 ],
 "officialUrl": "https://pixelfreestudio.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "agency",
  "saas",
  "freelancing"
 ],
 "commission": {
  "type": "RevShare",
  "offer": "25% for 6 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "https://www.audiorista.com/?red=werris",
 "status": "approved",
 "lastVerified": "2026-12-19",
 "network": "Reditus",
 "slug": "audiorista",
 "name": "Audiorista",
 "category": "creator-digital-products",
 "tagline": "No-code branded apps for audio, video and text creators.",
 "description": "Audiorista lets coaches, publishers, educators and media businesses launch their own branded iOS, Android and web apps for audio, video and text content, with subscriptions and full control of user data.",
 "bestFor": [
  "Coaches and educators selling courses or memberships",
  "Publishers and podcasters launching a branded app",
  "Media businesses moving off marketplaces"
 ],
 "officialUrl": "https://www.audiorista.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "digital-products",
  "agency",
  "consulting"
 ],
 "commission": {
  "type": "RevShare",
  "offer": "35% for 12 months"
 }
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "not-applied",
 "lastVerified": "2026-12-19",
 "network": "Other",
 "slug": "hostinger",
 "name": "Hostinger",
 "category": "domains-hosting",
 "tagline": "Low-cost web hosting with a free domain and AI site builder.",
 "description": "Hostinger offers shared web, WordPress and cloud hosting with a free domain on longer plans, business email, an AI website builder and a 30-day money-back guarantee.",
 "bestFor": [
  "First website for a new company",
  "Small businesses and creators on a tight budget",
  "Freelancers hosting several client sites"
 ],
 "officialUrl": "https://www.hostinger.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all"
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "not-applied",
 "lastVerified": "2026-12-19",
 "network": "Other",
 "slug": "namecheap",
 "name": "Namecheap",
 "category": "domains-hosting",
 "tagline": "Domains, hosting and business email at budget prices.",
 "description": "Namecheap sells domain names with free WHOIS privacy, plus shared and WordPress hosting, business email and SSL, with a free trial on shared hosting.",
 "bestFor": [
  "Registering a company domain",
  "Small sites that need cheap hosting",
  "Founders who want domain, email and hosting in one account"
 ],
 "officialUrl": "https://www.namecheap.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all"
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "not-applied",
 "lastVerified": "2026-12-19",
 "network": "Other",
 "slug": "cloudways",
 "name": "Cloudways",
 "category": "domains-hosting",
 "tagline": "Managed cloud hosting with pay-as-you-go servers.",
 "description": "Cloudways runs managed cloud servers for WordPress, WooCommerce and PHP apps with hourly billing, built-in caching, staging, backups and a firewall.",
 "bestFor": [
  "Growing WordPress and WooCommerce stores",
  "Agencies hosting many client sites",
  "Teams outgrowing shared hosting"
 ],
 "officialUrl": "https://www.cloudways.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "ecommerce",
  "agency",
  "saas",
  "digital-products"
 ]
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "not-applied",
 "lastVerified": "2026-12-19",
 "network": "Other",
 "slug": "kinsta",
 "name": "Kinsta",
 "category": "domains-hosting",
 "tagline": "Premium managed WordPress hosting.",
 "description": "Kinsta provides managed WordPress hosting on Google Cloud with a CDN, staging, daily backups, security and 24/7 expert support in 8 languages.",
 "bestFor": [
  "Business-critical WordPress sites",
  "Agencies managing client sites",
  "Content sites with steady traffic"
 ],
 "officialUrl": "https://kinsta.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "agency",
  "saas",
  "digital-products",
  "ecommerce"
 ]
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "not-applied",
 "lastVerified": "2026-12-19",
 "network": "Other",
 "slug": "helium-10",
 "name": "Helium 10",
 "category": "marketplace-seller-tools",
 "tagline": "All-in-one Amazon seller software for research, listings and ads.",
 "description": "Helium 10 helps Amazon (and TikTok Shop and Walmart) sellers research products and keywords, optimise listings, manage ads and track profits, with training included.",
 "bestFor": [
  "Exporters launching on Amazon",
  "Brands growing on Amazon and TikTok Shop",
  "Sellers managing PPC campaigns"
 ],
 "officialUrl": "https://www.helium10.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "ecommerce",
  "manufacturing",
  "import-export",
  "wholesale"
 ]
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Other",
 "slug": "sellerapp",
 "name": "SellerApp",
 "category": "marketplace-seller-tools",
 "tagline": "Amazon seller analytics and ad automation with a free plan.",
 "description": "SellerApp gives Amazon sellers product and keyword research, listing optimisation and PPC automation, with a freemium plan and plans for agencies.",
 "bestFor": [
  "New Amazon sellers wanting a free start",
  "Sellers automating PPC",
  "Agencies managing Amazon brands"
 ],
 "officialUrl": "https://www.sellerapp.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "ecommerce",
  "agency",
  "import-export"
 ]
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Other",
 "slug": "sellerboard",
 "name": "sellerboard",
 "category": "marketplace-seller-tools",
 "tagline": "Accurate profit analytics for Amazon sellers.",
 "description": "sellerboard calculates real Amazon profit after fees, ads, refunds and costs, and adds inventory management, a repricer, PPC tools and reimbursement tracking.",
 "bestFor": [
  "Amazon sellers who want true profit numbers",
  "Sellers managing inventory and reorders",
  "Brands tracking lifetime value"
 ],
 "officialUrl": "https://sellerboard.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "ecommerce",
  "import-export",
  "wholesale"
 ]
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "not-applied",
 "lastVerified": "2026-12-19",
 "network": "Other",
 "slug": "aircall",
 "name": "Aircall",
 "category": "business-phone",
 "tagline": "Cloud phone system for sales and support teams with AI.",
 "description": "Aircall is a cloud phone system with local and toll-free numbers in many countries, call routing, AI call summaries and voice agents, and 250+ integrations with CRMs and helpdesks.",
 "bestFor": [
  "Sales and support teams calling customers",
  "Companies needing local numbers abroad",
  "Teams wanting calls synced to their CRM"
 ],
 "officialUrl": "https://aircall.io",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all"
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Other",
 "slug": "quo",
 "name": "Quo (OpenPhone)",
 "category": "business-phone",
 "tagline": "Business phone app with shared numbers and AI.",
 "description": "Quo (formerly OpenPhone) gives small teams business phone numbers that work on mobile and desktop, with shared inboxes, texting, AI call summaries and CRM sync.",
 "bestFor": [
  "Founders wanting a business number on their mobile",
  "Small teams sharing one line",
  "Companies needing a US or Canadian number"
 ],
 "officialUrl": "https://www.quo.com",
 "regions": [
  "US",
  "GLOBAL"
 ],
 "businessTypes": "all"
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "not-applied",
 "lastVerified": "2026-12-19",
 "network": "Other",
 "slug": "ringcentral",
 "name": "RingCentral",
 "category": "business-phone",
 "tagline": "Phone, video and messaging for businesses.",
 "description": "RingCentral combines business phone, video meetings and team chat with AI receptionist and call analytics add-ons, for companies across many countries.",
 "bestFor": [
  "Growing companies replacing a desk phone system",
  "Multi-location businesses",
  "Teams wanting phone, video and chat in one"
 ],
 "officialUrl": "https://www.ringcentral.com",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all"
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "not-applied",
 "lastVerified": "2026-12-19",
 "network": "Other",
 "slug": "zadarma",
 "name": "Zadarma",
 "category": "business-phone",
 "tagline": "Cloud PBX and virtual phone numbers worldwide.",
 "description": "Zadarma provides a cloud phone system (PBX), virtual phone numbers, call recording, CRM and an AI voice agent, set up online without hardware.",
 "bestFor": [
  "Small businesses abroad needing local numbers",
  "Startups setting up a cheap phone system",
  "Remote teams sharing a PBX"
 ],
 "officialUrl": "https://zadarma.com",
 "regions": [
  "EU",
  "UK",
  "GLOBAL"
 ],
 "businessTypes": "all"
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "pending",
 "lastVerified": "2026-12-19",
 "network": "Other",
 "slug": "northwest-registered-agent",
 "name": "Northwest Registered Agent",
 "category": "company-formation",
 "tagline": "US registered agent with free mail scanning and privacy.",
 "description": "Northwest Registered Agent acts as your registered agent in every US state, lets you use its address instead of your own, scans mail for free and can also form your LLC.",
 "bestFor": [
  "Non-US founders who need a registered agent after year one",
  "LLC owners who want their home address off public records",
  "Companies registered in several US states"
 ],
 "officialUrl": "https://www.northwestregisteredagent.com",
 "regions": [
  "US"
 ],
 "businessTypes": "all"
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "not-applied",
 "lastVerified": "2026-12-19",
 "network": "Other",
 "slug": "ipostal1",
 "name": "iPostal1",
 "category": "company-formation",
 "tagline": "Virtual mailbox with real street addresses worldwide.",
 "description": "iPostal1 gives you a real street address at 4,250+ locations, receives your post, scans it to an app and forwards, shreds or deposits it, with business and virtual office plans.",
 "bestFor": [
  "Founders running a US company from abroad",
  "Remote businesses needing a mailing address",
  "Companies wanting mail scanned and forwarded"
 ],
 "officialUrl": "https://ipostal1.com",
 "regions": [
  "US",
  "GLOBAL"
 ],
 "businessTypes": "all"
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "not-applied",
 "lastVerified": "2026-12-19",
 "network": "Other",
 "slug": "anytime-mailbox",
 "name": "Anytime Mailbox",
 "category": "company-formation",
 "tagline": "Digital mailboxes at 2,500+ locations.",
 "description": "Anytime Mailbox offers virtual mailboxes with street addresses at 2,500+ locations in the US and abroad, with mail scanning, forwarding, check deposit and shredding.",
 "bestFor": [
  "Founders who want to pick a specific city address",
  "Small businesses needing mail handling",
  "Expats and digital nomads with a company"
 ],
 "officialUrl": "https://www.anytimemailbox.com",
 "regions": [
  "US",
  "GLOBAL"
 ],
 "businessTypes": "all"
},
{
 "pricingNote": "See current plans and pricing on the official website.",
 "affiliateUrl": "",
 "status": "not-applied",
 "lastVerified": "2026-12-19",
 "network": "Other",
 "slug": "hoxton-mix",
 "name": "Hoxton Mix",
 "category": "company-formation",
 "tagline": "London virtual office and registered office address.",
 "description": "Hoxton Mix provides a London virtual office address (Paul Street, EC2A) you can use as your registered office and trading address, with mail handling and business tools.",
 "bestFor": [
  "Non-UK residents with a UK Ltd",
  "UK companies wanting a London address",
  "Founders keeping their home address off Companies House"
 ],
 "officialUrl": "https://www.hoxtonmix.com",
 "regions": [
  "UK"
 ],
 "businessTypes": "all"
},
{
 "slug": "lemlist",
 "name": "lemlist",
 "category": "cold-email-deliverability",
 "network": "PartnerStack",
 "tagline": "Multichannel outbound: email, LinkedIn and calls with a built-in lead database.",
 "description": "lemlist is an outbound sales platform combining a 650M+ lead database, email and LinkedIn automation, calling, inbox warm-up and AI agents for multichannel prospecting campaigns.",
 "bestFor": [
  "Sales teams running email + LinkedIn sequences",
  "SDR teams that want built-in lead data",
  "Teams that sync outbound with their CRM"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://www.lemlist.com",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-19",
 "commission": {
  "type": "RevShare",
  "offer": "25% recurring for 12 months"
 }
},
{
 "slug": "instantly",
 "name": "Instantly",
 "category": "cold-email-deliverability",
 "network": "PartnerStack",
 "tagline": "Cold email at scale with unlimited inboxes and unlimited warm-up.",
 "description": "Instantly is a cold email platform with unlimited email accounts and warm-up, campaign automation and a unified inbox, plus a separate credits plan for a 450M+ B2B lead database.",
 "bestFor": [
  "Agencies sending high cold email volume",
  "Founders starting outbound on a budget",
  "Teams managing many sending inboxes"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://instantly.ai",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-19",
 "commission": {
  "type": "RevShare",
  "offer": "20–40% recurring (tiered)"
 }
},
{
 "slug": "smartlead",
 "name": "Smartlead",
 "category": "cold-email-deliverability",
 "network": "Other",
 "tagline": "Cold email with unlimited mailboxes, auto-rotation and agency white-label.",
 "description": "Smartlead is a cold email platform with unlimited email accounts and warm-up, automatic mailbox rotation, verified prospect emails and agency client workspaces with white-label.",
 "bestFor": [
  "Lead generation agencies",
  "High-volume cold email senders",
  "Teams needing white-label client workspaces"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://www.smartlead.ai",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-19",
 "commission": {
  "type": "RevShare",
  "offer": "15–35% recurring (tiered, Rewardful)"
 }
},
{
 "slug": "hubstaff",
 "name": "Hubstaff",
 "category": "employee-monitoring",
 "network": "PartnerStack",
 "tagline": "Time tracking, productivity monitoring and team payments in one app.",
 "description": "Hubstaff is a time tracking app with timesheets, activity levels, screenshots, app and URL tracking, scheduling, attendance and team payments for remote and distributed teams.",
 "bestFor": [
  "Remote and distributed teams",
  "Agencies billing clients by the hour",
  "Teams paying international contractors"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://hubstaff.com",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-19",
 "commission": {
  "type": "RevShare",
  "offer": "Up to 30% for 12 months"
 }
},
{
 "slug": "time-doctor",
 "name": "Time Doctor",
 "category": "employee-monitoring",
 "network": "PartnerStack",
 "tagline": "One-plan time tracking and workforce analytics with AI included.",
 "description": "Time Doctor tracks time and activity, attendance, payroll records, screenshots and workload in a single per-user plan, with Time Doctor AI included.",
 "bestFor": [
  "Distributed and BPO teams",
  "Ops leaders who want every feature without tiers",
  "Teams that bill or pay by tracked hours"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://www.timedoctor.com",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-19",
 "commission": {
  "type": "RevShare",
  "offer": "30% year 1, 15% year 2, 10% year 3"
 }
},
{
 "slug": "activtrak",
 "name": "ActivTrak",
 "category": "employee-monitoring",
 "network": "Other",
 "tagline": "Workforce analytics for productivity, utilization and AI impact.",
 "description": "ActivTrak is a workforce analytics platform that tracks time, schedule adherence, app and website use and productivity trends, with an optional add-on that measures AI adoption.",
 "bestFor": [
  "Mid-size and large companies",
  "HR and operations analytics teams",
  "IT and compliance teams"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://www.activtrak.com",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-19"
},
{
 "slug": "desktime",
 "name": "DeskTime",
 "category": "employee-monitoring",
 "network": "Direct",
 "tagline": "Automatic time tracking with productivity reports and shift scheduling.",
 "description": "DeskTime is an automatic time tracker that records app, URL and document use, calculates productivity, and adds screenshots, shift scheduling and absence calendars on higher plans.",
 "bestFor": [
  "Small teams and startups",
  "Hybrid and growing teams",
  "Teams needing shift scheduling on a budget"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://desktime.com",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-19",
 "commission": {
  "type": "RevShare",
  "offer": "30% for 9 months"
 }
},
{
 "slug": "weglot",
 "name": "Weglot",
 "category": "website-translation",
 "network": "Other",
 "tagline": "AI website translation with multilingual SEO, live in minutes",
 "description": "Weglot translates websites with AI plus human editing, connects natively to 70+ platforms, and handles multilingual SEO with subdomains or subdirectories, visitor language redirection and translated URLs.",
 "bestFor": [
  "Small businesses on no-code site builders",
  "Shopify and WooCommerce stores",
  "Agencies managing client sites"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://www.weglot.com",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-19",
 "commission": {
  "type": "RevShare",
  "offer": "20% recurring (in-house); agency hub 10–25%"
 }
},
{
 "slug": "wpml",
 "name": "WPML",
 "category": "website-translation",
 "network": "Other",
 "tagline": "The most popular WordPress multilingual plugin.",
 "description": "WPML is a WordPress plugin for multilingual sites, with AI or human translation, a side-by-side translation editor, WooCommerce and page-builder support, and per-language SEO controls.",
 "bestFor": [
  "WordPress site owners",
  "WooCommerce stores",
  "Agencies building many WordPress sites"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://wpml.org",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-19"
},
{
 "slug": "localize",
 "name": "Localize",
 "category": "website-translation",
 "network": "Other",
 "tagline": "No-code localization platform for websites and web apps.",
 "description": "Localize installs with one JavaScript tag, detects website and web-app content automatically, and handles AI translation, human review and real-time publishing with SOC 2 Type II, HIPAA and SAML SSO.",
 "bestFor": [
  "B2B SaaS companies localizing web apps",
  "Enterprises with compliance needs",
  "Teams localizing help centers and docs"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://localizejs.com",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-19"
},
 {
  "slug": "ramp",
  "name": "Ramp",
  "category": "spend-management",
  "tagline": "Free corporate cards and spend management for US companies",
  "description": "Ramp combines corporate cards, expense management, bill pay and accounting automation, with AI receipt matching, AI expense reviews and AP agents. For US-registered companies.",
  "bestFor": [
   "US-incorporated startups and SMBs",
   "Founders with a US LLC or C-corp",
   "Finance teams closing books in QuickBooks or Xero"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://ramp.com",
  "affiliateUrl": "",
  "network": "Direct",
  "status": "not-applied",
  "regions": [
   "US"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19",
  "commission": {
   "type": "Custom",
   "offer": "Accounting partner referral bonus (where eligible): $500 for Partner and Silver tiers, $750 for Gold and Platinum tiers. Customer referral amount is shown in-ap"
  }
 },
 {
  "slug": "brex",
  "name": "Brex",
  "category": "spend-management",
  "tagline": "Corporate cards, banking and spend management for US startups",
  "description": "Brex offers global corporate cards, a business account, bill pay, reimbursements and travel, with AI-powered expense rules and compliance audits. For US-incorporated companies.",
  "bestFor": [
   "VC-backed US startups",
   "US companies with overseas subsidiaries",
   "Teams needing cards in local currencies"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.brex.com",
  "affiliateUrl": "",
  "network": "Direct",
  "status": "not-applied",
  "regions": [
   "US"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19",
  "commission": {
   "type": "Custom",
   "offer": "Customer referral: you and the referred company each get a $500 gift card if they spend $5,000 on Brex cards in the first month; another $500 each if they activ"
  }
 },
 {
  "slug": "pleo",
  "name": "Pleo",
  "category": "spend-management",
  "tagline": "Smart company cards and expense management for European teams",
  "description": "Pleo gives every employee a company card, captures receipts automatically (incl. Fetch from Gmail/Outlook), handles invoices and reimbursements, and adds AI spend guidelines and AI expense reviews.",
  "bestFor": [
   "UK and EU SMBs",
   "Teams replacing expense reports",
   "Companies using Xero, QuickBooks or DATEV"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.pleo.io",
  "affiliateUrl": "",
  "network": "Direct",
  "status": "not-applied",
  "regions": [
   "UK",
   "EU",
   "DE",
   "US"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19",
  "commission": {
   "type": "Custom",
   "offer": "Customer referral: the referrer receives a €400 PayPal transfer per eligible referred company (not available in Denmark). Partners get revenue share, discounts "
  }
 },
 {
  "slug": "payhawk",
  "name": "Payhawk",
  "category": "spend-management",
  "tagline": "Corporate cards and spend management run by AI finance agents",
  "description": "Payhawk combines Visa corporate cards, expenses, invoices and procurement with AI agents (Financial Controller, Procurement, Travel) that chase receipts, code spend and prep month-end close.",
  "bestFor": [
   "Multi-entity companies in the UK, EU and US",
   "Mid-size finance teams on NetSuite or SAP",
   "Companies needing multi-currency cards"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://payhawk.com",
  "affiliateUrl": "",
  "network": "Direct",
  "status": "not-applied",
  "regions": [
   "UK",
   "EU",
   "DE",
   "US"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19",
  "commission": {
   "type": "Custom",
   "offer": "Customer referral: €1,000 cash per referred company that becomes a customer; the referred company gets one month free. Accounting/ERP partners get revenue share"
  }
 },
 {
  "slug": "spendesk",
  "name": "Spendesk",
  "category": "spend-management",
  "tagline": "Spend management, cards and procurement for European mid-market",
  "description": "Spendesk combines unlimited company cards, expense reimbursements, invoice payments and procurement, with OCR receipt capture, AI for bookkeeping and an MCP connector for AI assistants.",
  "bestFor": [
   "European mid-size companies",
   "Multi-entity finance teams",
   "Companies needing procurement and AP in one tool"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.spendesk.com",
  "affiliateUrl": "",
  "network": "Direct",
  "status": "not-applied",
  "regions": [
   "UK",
   "EU",
   "DE",
   "US"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19",
  "commission": {
   "type": "Custom",
   "offer": "Referral: if the referred company signs an annual contract, both referrer and referred company receive up to €400 in Spendesk credits. Partners earn revenue sha"
  }
 },
 {
  "slug": "avalara",
  "name": "Avalara",
  "category": "sales-tax-vat",
  "tagline": "Sales tax, VAT and e-invoicing automation for growing sellers",
  "description": "AvaTax calculates sales tax and VAT in real time, files US returns and tracks nexus. Avalara Aviator AI agents flag anomalies and explain tax decisions. For US sellers and global brands.",
  "bestFor": [
   "Sellers with US sales tax nexus in several states",
   "Shopify, Amazon and QuickBooks sellers",
   "Mid-size and enterprise finance teams"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.avalara.com",
  "affiliateUrl": "",
  "network": "Direct",
  "status": "not-applied",
  "regions": [
   "US",
   "UK",
   "EU",
   "DE",
   "GLOBAL"
  ],
  "businessTypes": [
   "ecommerce",
   "saas",
   "manufacturing",
   "wholesale",
   "import-export"
  ],
  "lastVerified": "2026-12-19",
  "commission": {
   "type": "Custom",
   "offer": "Official page only says partners 'earn incentives by referring customers and prospects to Avalara'; amounts are set in the Referral Partner Agreement. A public "
  }
 },
 {
  "slug": "quaderno",
  "name": "Quaderno",
  "category": "sales-tax-vat",
  "tagline": "Automatic sales tax, VAT and GST with tax-compliant invoices",
  "description": "Quaderno calculates sales tax, VAT and GST at checkout, sends tax-compliant invoices, alerts you to new thresholds and builds tax reports. For online sellers, SaaS and creators.",
  "bestFor": [
   "Digital product and SaaS sellers",
   "Course creators and online stores",
   "Small teams selling worldwide"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.quaderno.io",
  "affiliateUrl": "",
  "network": "Direct",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "ecommerce",
   "saas",
   "digital-products",
   "freelancing",
   "consulting"
  ],
  "lastVerified": "2026-12-19",
  "commission": {
   "type": "Custom",
   "offer": "Recurring 30% commission for up to 24 months for every paid customer you send our way (manual approval; $100 minimum payout; 3 active referrals needed; paid qua"
  }
 },
 {
  "slug": "anrok",
  "name": "Anrok",
  "category": "sales-tax-vat",
  "tagline": "Global sales tax and VAT compliance for SaaS and ecommerce",
  "description": "Anrok monitors tax exposure, registers, calculates, files and reconciles US sales tax and global VAT/GST. Includes Anrok Atlas AI tax intelligence and an MCP server. For SaaS and online brands.",
  "bestFor": [
   "SaaS companies selling into many states and countries",
   "Stripe-billed startups",
   "Ecommerce brands on Shopify"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.anrok.com",
  "affiliateUrl": "",
  "network": "Direct",
  "status": "not-applied",
  "regions": [
   "US",
   "UK",
   "EU",
   "DE",
   "GLOBAL"
  ],
  "businessTypes": [
   "saas",
   "ecommerce",
   "digital-products"
  ],
  "lastVerified": "2026-12-19",
  "commission": {
   "type": "Custom",
   "offer": "Referral locks in at signing. Choose a revenue share or a partner-exclusive client discount, starting at 15% and holding for the full term (agency/accounting pa"
  }
 },
 {
  "slug": "fonoa",
  "name": "Fonoa",
  "category": "sales-tax-vat",
  "tagline": "Indirect tax platform: tax ID checks, tax engine, e-invoicing",
  "description": "Fonoa TaxOS validates tax IDs, calculates VAT, GST and US sales tax, issues e-invoices and prepares returns across 190+ jurisdictions. Fonoa AI agents act on rule changes. For large digital businesses.",
  "bestFor": [
   "Global marketplaces and digital platforms",
   "In-house indirect tax teams",
   "Tax advisers serving several clients"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.fonoa.com",
  "affiliateUrl": "",
  "network": "Direct",
  "status": "not-applied",
  "regions": [
   "GLOBAL"
  ],
  "businessTypes": [
   "saas",
   "ecommerce",
   "digital-products"
  ],
  "lastVerified": "2026-12-19"
 },
 {
  "slug": "rippling",
  "name": "Rippling",
  "category": "payroll-hr",
  "tagline": "All-in-one HR, payroll, IT and global workforce platform",
  "description": "Runs HR, payroll, benefits, devices and app access on one employee record, with global payroll, EOR in 115 countries and contractor pay in 185+. Rippling AI answers workforce questions and builds reports.",
  "bestFor": [
   "Fast-growing startups with US and international staff",
   "Teams wanting HR, payroll and IT in one system",
   "Companies paying contractors worldwide"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.rippling.com",
  "affiliateUrl": "",
  "network": "PartnerStack",
  "status": "not-applied",
  "regions": [
   "US",
   "UK",
   "EU",
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19",
  "commission": {
   "type": "Custom",
   "offer": "Earn $1600 for every new paying customer ($600 when a referral reaches Sales Qualified Opportunity, $1,000 when Closed Won; 90-day cookie)"
  }
 },
 {
  "slug": "bamboohr",
  "name": "BambooHR",
  "category": "payroll-hr",
  "tagline": "Easy HR software for SMBs, with US payroll and benefits",
  "description": "HR platform for employee records, hiring, onboarding, time off and performance, plus US payroll and benefits add-ons. Ask BambooHR AI assistant answers HR questions; global hiring via Remote EOR.",
  "bestFor": [
   "US small and mid-size businesses",
   "Teams replacing HR spreadsheets",
   "Companies with a few overseas hires via EOR"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.bamboohr.com",
  "affiliateUrl": "",
  "network": "Direct",
  "status": "not-applied",
  "regions": [
   "US",
   "UK",
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19",
  "commission": {
   "type": "Custom",
   "offer": "Up to 30% Commission from activated referrals or commissions as client discounts."
  }
 },
 {
  "slug": "personio",
  "name": "Personio",
  "category": "payroll-hr",
  "tagline": "All-in-one HR software for European SMBs",
  "description": "HR platform for European companies with 10–10,000 staff: employee files, time tracking, absences, recruiting and payroll prep, with native payroll in Germany and a Personio AI Assistant.",
  "bestFor": [
   "European SMBs, especially in Germany",
   "Multi-entity companies needing HR in one place",
   "Teams preparing payroll for an accountant"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.personio.com",
  "affiliateUrl": "",
  "network": "Direct",
  "status": "not-applied",
  "regions": [
   "EU",
   "DE",
   "UK"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19",
  "commission": {
   "type": "Custom",
   "offer": "VC and consultant partners: 'Get rewarded every time one of your customers becomes one of ours' (revenue share; no public rate)"
  }
 },
 {
  "slug": "hibob",
  "name": "HiBob (Bob)",
  "category": "payroll-hr",
  "tagline": "Modern HR platform with native US and UK payroll",
  "description": "Bob is an HR, payroll and people platform for mid-size, global companies, with native US and UK payroll, a Payroll Hub for other countries and the Bob AI Companion built in.",
  "bestFor": [
   "Mid-size companies with staff in several countries",
   "UK- and US-based scale-ups",
   "Hybrid and remote teams"
  ],
  "pricingNote": "See current plans and pricing on the official website.",
  "officialUrl": "https://www.hibob.com",
  "affiliateUrl": "",
  "network": "Direct",
  "status": "not-applied",
  "regions": [
   "UK",
   "US",
   "EU",
   "GLOBAL"
  ],
  "businessTypes": "all",
  "lastVerified": "2026-12-19",
  "commission": {
   "type": "Custom",
   "offer": "Optional referral fees for qualifying partner relationships"
  }
 },
{
 "slug": "peec-ai",
 "name": "Peec AI",
 "category": "ai-search-visibility",
 "network": "Dub",
 "tagline": "Track how ChatGPT, Perplexity and Gemini mention your brand versus competitors.",
 "description": "Peec AI tracks your brand's visibility, position, sentiment and share of voice in AI answers every day, benchmarks competitors and audits how AI crawlers read your site.",
 "bestFor": [
  "Marketing teams measuring AI search visibility",
  "Brands benchmarking competitors in AI answers",
  "Agencies reporting GEO results to clients"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://peec.ai",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "RevShare",
  "offer": "20% for 6 months"
 }
},
{
 "slug": "ranked-ai",
 "name": "Ranked AI",
 "category": "ai-search-visibility",
 "network": "Dub",
 "tagline": "Managed AI SEO: content, backlinks and AI visibility tracking from $99 a month.",
 "description": "Ranked AI combines SEO software with a managed service: weekly blog articles, backlinks and on-page optimisation done for you, plus rank and AI visibility tracking across ChatGPT, Claude, Gemini, Perplexity, Grok and Meta.",
 "bestFor": [
  "Local and niche businesses that want SEO done for them",
  "Agencies needing white-label SEO and AI visibility reports",
  "Small teams without an in-house SEO"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://www.ranked.ai",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "RevShare",
  "offer": "20% lifetime"
 }
},
{
 "slug": "comp-ai",
 "name": "Comp AI",
 "category": "security-compliance",
 "network": "Dub",
 "tagline": "AI compliance automation for SOC 2, ISO 27001, HIPAA and GDPR.",
 "description": "Comp AI automates evidence collection, policies and a trust center to get startups compliant with SOC 2, ISO 27001, HIPAA, GDPR, PCI DSS and other frameworks; pricing is quoted per framework and company size.",
 "bestFor": [
  "Startups selling to enterprise customers that ask for SOC 2",
  "Teams preparing for ISO 27001 or HIPAA",
  "Founders who want a trust center for security reviews"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://trycomp.ai",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "saas",
  "agency",
  "consulting",
  "digital-products"
 ],
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "RevShare",
  "offer": "20% for 1 year"
 }
},
{
 "slug": "testimonial",
 "name": "Testimonial",
 "category": "marketing-automation",
 "network": "Dub",
 "tagline": "Collect video and text testimonials and show them on your site with no code.",
 "description": "Testimonial collects video and text testimonials through a hosted form, imports reviews from social and review sites, and displays them with embeddable widgets such as a Wall of Love.",
 "bestFor": [
  "Founders adding social proof to landing pages",
  "Course creators and agencies collecting video reviews",
  "Teams showing customer reviews without a developer"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://testimonial.to",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "RevShare",
  "offer": "30% for 1 year"
 }
},
{
 "slug": "interact",
 "name": "Interact",
 "category": "marketing-automation",
 "network": "Dub",
 "tagline": "Lead-generation quizzes that segment visitors and send leads to your email tool.",
 "description": "Interact builds quiz funnels that capture leads, recommend products and segment people by their answers, then sends them to your email software.",
 "bestFor": [
  "Coaches and creators growing an email list",
  "E-commerce brands recommending products with a quiz",
  "Marketers segmenting leads by answers"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://www.tryinteract.com",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "CPA",
  "offer": "$20 for the first sale"
 }
},
{
 "slug": "dub",
 "name": "Dub",
 "category": "marketing-automation",
 "network": "Dub",
 "tagline": "Short links, conversion tracking and affiliate programs in one platform.",
 "description": "Dub combines branded short links, click-to-sale conversion tracking and a partner program platform, so SaaS companies can run affiliate and referral programs with payouts.",
 "bestFor": [
  "SaaS companies launching an affiliate or referral program",
  "Marketers tracking links through to conversions",
  "Teams running branded short links on custom domains"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://dub.co",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "saas",
  "digital-products",
  "agency"
 ],
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "RevShare",
  "offer": "30% for 1 year"
 }
},
{
 "slug": "postiz",
 "name": "Postiz",
 "category": "seo-social",
 "network": "Dub",
 "tagline": "Open-source social media scheduler with AI, an API and an MCP server.",
 "description": "Postiz schedules and cross-posts to around 30 social platforms including X, LinkedIn, Instagram, TikTok and YouTube, with analytics, an AI copilot and an MCP server so AI agents can post for you. It can also be self-hosted.",
 "bestFor": [
  "Small teams scheduling posts across many channels",
  "Agencies managing client social accounts",
  "Builders who want an API or MCP for social posting"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://postiz.com",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "RevShare",
  "offer": "30% lifetime"
 }
},
{
 "slug": "tella",
 "name": "Tella",
 "category": "screen-recording-demos",
 "network": "Dub",
 "tagline": "Record polished product demos and tutorials with built-in editing.",
 "description": "Tella is a screen recorder for Mac and Windows to create product demos, tutorials and courses, with up to 4K recording, a timeline and transcript editor, and automatic silence and filler-word removal.",
 "bestFor": [
  "SaaS teams recording product demos",
  "Founders making onboarding and sales videos",
  "Creators recording tutorials and courses"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://www.tella.com",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "RevShare",
  "offer": "30% lifetime"
 }
},
{
 "slug": "kite",
 "name": "Kite",
 "category": "screen-recording-demos",
 "network": "Dub",
 "tagline": "Apple-style software demo videos with auto zooms, 3D mockups and AI voiceovers.",
 "description": "Kite records your screen and turns it into polished software demo videos with automatic cursor-follow zooms, 3D device mockups, text scenes, callouts and AI voiceovers. It is a local-first Mac app, with Windows in beta.",
 "bestFor": [
  "Product marketers making launch videos",
  "SaaS founders creating demo clips",
  "Teams producing app store and website videos"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://kite.video",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "RevShare",
  "offer": "20% for 1 year"
 }
},
{
 "slug": "cap",
 "name": "Cap",
 "category": "screen-recording-demos",
 "network": "Dub",
 "tagline": "Open-source Loom alternative to record and share your screen in seconds.",
 "description": "Cap is an open-source screen recorder for Mac, Windows and Linux that records, edits and shares videos with a link, with AI titles, summaries and transcriptions on Pro and a self-hosting option.",
 "bestFor": [
  "Remote teams replacing Loom",
  "Founders sharing quick async video updates",
  "Teams that want an open-source, self-hostable recorder"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://cap.so",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "RevShare",
  "offer": "40% for 1 year"
 }
},
{
 "slug": "supercut",
 "name": "Supercut",
 "category": "screen-recording-demos",
 "network": "Dub",
 "tagline": "Fast AI video messaging for teams, with free unlimited viewer seats.",
 "description": "Supercut records your screen and camera and shares polished videos instantly, with layouts and branding, an AI assistant, auto chapters and summaries, and auto-edit and zooms.",
 "bestFor": [
  "Sales and success teams sending video messages",
  "Remote teams replacing meetings with async video",
  "Teams that need many free viewer seats"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://supercut.ai",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "RevShare",
  "offer": "20% for 1 year"
 }
},
{
 "slug": "cleanshot",
 "name": "CleanShot X",
 "category": "screen-recording-demos",
 "network": "Dub",
 "tagline": "Mac screenshots and screen recordings with annotation and instant cloud sharing.",
 "description": "CleanShot X is a Mac app for screenshots and screen recording with annotation tools, a video editor with smart zooms, scrolling capture and one-click cloud sharing.",
 "bestFor": [
  "Mac users who share screenshots all day",
  "Support and product teams documenting bugs",
  "Designers and marketers creating visual guides"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://cleanshot.com",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "RevShare",
  "offer": "25% for 1 year"
 }
},
{
 "slug": "circleback",
 "name": "Circleback",
 "category": "productivity",
 "network": "Dub",
 "tagline": "AI meeting notes, action items and automations for online and in-person meetings.",
 "description": "Circleback writes AI meeting notes and action items with speaker-labelled transcripts for online and in-person meetings, using a bot or a bot-free desktop app, and runs automations with your other tools.",
 "bestFor": [
  "Teams that want notes and action items from every meeting",
  "Founders taking notes in in-person meetings",
  "Teams automating follow-ups after calls"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://circleback.ai",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "RevShare",
  "offer": "30% for 6 months"
 }
},
{
 "slug": "krisp",
 "name": "Krisp",
 "category": "productivity",
 "network": "Dub",
 "tagline": "Noise cancellation, bot-free AI meeting notes and accent conversion.",
 "description": "Krisp removes background noise in calls and adds a bot-free AI note-taker, recordings and AI accent conversion, with a mobile app and integrations.",
 "bestFor": [
  "Remote workers taking calls from noisy places",
  "Teams wanting meeting notes without a bot",
  "Call teams using accent conversion"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://krisp.ai",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "RevShare",
  "offer": "30% for 1 year"
 }
},
{
 "slug": "wispr-flow",
 "name": "Wispr Flow",
 "category": "productivity",
 "network": "Dub",
 "tagline": "Voice dictation in any app, on desktop and mobile, in 100+ languages.",
 "description": "Wispr Flow turns speech into clean, formatted text in any app on Mac, Windows, Linux, iPhone, iPad and Android, with a personal dictionary, snippets and a notetaker for meetings and voice memos.",
 "bestFor": [
  "Founders who write a lot of email and messages",
  "Multilingual teams dictating in 100+ languages",
  "People who prefer speaking to typing"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://wisprflow.ai",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "RevShare",
  "offer": "Up to 50% for 1 year"
 }
},
{
 "slug": "superlist",
 "name": "Superlist",
 "category": "productivity",
 "network": "Dub",
 "tagline": "Tasks, notes and AI meeting notes for work and home in one app.",
 "description": "Superlist is a task and notes app for teams and families, with shared lists, voice AI for adding tasks, AI meeting notes and email and Slack task summaries.",
 "bestFor": [
  "Small teams sharing task lists",
  "Freelancers organising work and personal tasks",
  "Teams wanting AI meeting notes in their to-do app"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://www.superlist.com",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "RevShare",
  "offer": "25% lifetime"
 }
},
{
 "slug": "jace",
 "name": "Jace",
 "category": "ai-tools",
 "network": "Dub",
 "tagline": "AI email assistant that drafts replies in your voice and organises your inbox.",
 "description": "Jace drafts replies in your voice, auto-labels and organises email, schedules meetings and lets you chat with your email history.",
 "bestFor": [
  "Founders handling a heavy inbox",
  "Busy professionals who want drafts ready to send",
  "Teams managing several inboxes"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://jace.ai",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "RevShare",
  "offer": "50% for 1 year"
 }
},
{
 "slug": "demi-ai",
 "name": "Demi",
 "category": "ai-tools",
 "network": "Dub",
 "tagline": "Mac AI assistant that drafts replies, chases follow-ups and preps meetings.",
 "description": "Demi is a Mac AI assistant that drafts email replies in your voice, captures meeting notes and updates your CRM, tracks follow-ups and turns repeated tasks into routines. Nothing is sent until you approve it.",
 "bestFor": [
  "Founders and sales reps juggling follow-ups",
  "Teams using Gmail and HubSpot",
  "Busy professionals on a Mac"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://demi.ai",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "CPA",
  "offer": "$50 for the first sale"
 }
},
{
 "slug": "chipp",
 "name": "Chipp",
 "category": "website-no-code",
 "network": "Dub",
 "tagline": "Build AI agents, apps and websites in plain words, with HIPAA on higher plans.",
 "description": "Chipp lets you build AI agents, voice agents, chatbots, apps, websites and internal tools by describing them in plain words, with custom domains, team workspaces and HIPAA support on Studio Pro.",
 "bestFor": [
  "Agencies building AI agents for clients",
  "Small businesses creating chatbots and internal tools",
  "Healthcare teams that need HIPAA support"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://chipp.ai",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": "all",
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "RevShare",
  "offer": "20% for 1 year"
 }
},
{
 "slug": "dex",
 "name": "Dex",
 "category": "crm-sales",
 "network": "Dub",
 "tagline": "Personal CRM that syncs LinkedIn and keeps your network in one place.",
 "description": "Dex is a personal CRM that brings your contacts, LinkedIn connections, notes and timelines into one place so you can keep up with your professional network.",
 "bestFor": [
  "Founders and consultants managing a large network",
  "Investors and advisors tracking relationships",
  "Freelancers who win work through referrals"
 ],
 "pricingNote": "See current plans and pricing on the official website.",
 "officialUrl": "https://getdex.com",
 "affiliateUrl": "",
 "status": "not-applied",
 "regions": [
  "GLOBAL"
 ],
 "businessTypes": [
  "consulting",
  "freelancing",
  "agency"
 ],
 "lastVerified": "2026-12-20",
 "commission": {
  "type": "CPA",
  "offer": "$40 for the first sale"
 }
}
];

export const partnerProfiles: Record<string, ToolProfile> = {
 "remote": {
  "useCases": [
   "eor",
   "contractors",
   "payroll",
   "freelancers",
   "compliance"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 19,
   "note": "Global payroll from $19/employee/month; contractors from $29/month each; EOR from $599 per employee/month (annual contract); no platform or setup fee"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "quickbooks",
   "xero",
   "netsuite",
   "bamboohr",
   "greenhouse",
   "slack",
   "zapier",
   "workday"
  ],
  "benefits": [
   "EOR lets you hire in 90+ countries without opening a local company.",
   "Contractor Management onboards and pays contractors in 190+ countries and you only pay for contractors active that month.",
   "No setup, onboarding or platform fees on any plan, and the FX rate is locked for each monthly billing cycle.",
   "Contractor Management Plus adds up to $100,000 misclassification indemnity per contractor."
  ],
  "limitations": [
   "EOR starts at $599 per employee/month on annual contracts, which is expensive for very small teams.",
   "Remote may ask for a refundable reserve payment for some employment obligations.",
   "Companies in comprehensively sanctioned territories (e.g. Cuba, Iran, North Korea, Russia, Belarus, Syria) cannot use it."
  ],
  "ctaLabel": "See Remote Pricing",
  "complements": [
   "revolut-business",
   "xero",
   "quickbooks"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://remote.com/pricing",
    "https://remote.com/global-hr/integrations-for-customers",
    "https://support.remote.com/pricing/client-pricing-and-billing/does-my-companys-location-matter",
    "https://remote.com/policy/terms-of-use",
    "https://remote.com/country-explorer"
   ]
  }
 },
 "upwork": {
  "useCases": [
   "freelancers",
   "contractors",
   "payouts",
   "ai-agents"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "no-monthly-fee",
   "note": "Free to join; Basic charges a 5% client fee per payment plus a $0.99–$14.99 contract initiation fee; Business Plus 10% fee"
  },
  "ease": 5,
  "scalability": 4,
  "support": 3,
  "integrations": [],
  "benefits": [
   "No upfront cost: you pay a 5% fee only when you pay a freelancer on the Basic plan.",
   "Escrow-protected payments and dispute support mean you only pay for approved work.",
   "Uma, Upwork's AI hiring agent, writes job posts, invites top candidates and builds shortlists in under 6 hours.",
   "Every freelancer's identity and location is verified before you connect."
  ],
  "limitations": [
   "Fees add up: 5% (Basic) or 10% (Business Plus) on every payment plus per-contract initiation fees.",
   "30-day payment terms are only for US companies on Business Plus.",
   "Not available to businesses in Russia, Belarus, Iran, North Korea, Cuba, Syria or occupied regions of Ukraine."
  ],
  "ctaLabel": "Post a Job Free",
  "complements": [
   "remote",
   "revolut-business",
   "zoho-books"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.upwork.com/pricing",
    "https://support.upwork.com/hc/en-us/articles/211067778-Who-s-eligible-to-join-and-use-Upwork"
   ]
  }
 },
 "gusto": {
  "useCases": [
   "payroll",
   "contractors",
   "compliance"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 49,
   "note": "From $49/month + $6 per person (Simple, one state); Plus $80/month + $12/person; global contractor payments as add-on"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "quickbooks",
   "xero",
   "asana",
   "box",
   "ashby"
  ],
  "benefits": [
   "Unlimited payroll runs with federal and state tax filings and payments handled for you.",
   "Pay contractors in 120+ countries with no monthly per-contractor fee.",
   "Add-ons cover health benefits, 401(k), workers' comp and state tax registration in one place.",
   "Optional LLC formation ($179) and Delaware C-corp incorporation ($399) bundles."
  ],
  "limitations": [
   "Only for businesses registered in the US with a US checking account; non-US companies cannot sign up.",
   "Per-person fees and paid add-ons (next-day pay, priority support) raise the real monthly cost.",
   "Multi-state payroll needs the Plus plan or higher."
  ],
  "ctaLabel": "See Gusto Plans",
  "complements": [
   "quickbooks",
   "kick",
   "bill"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://gusto.com/product/pricing",
    "https://gusto.com/legal/terms/payroll",
    "https://gusto.com/legal/terms",
    "https://support.gusto.com/article/106622315100000/manage-company-bank-account-details-for-admins",
    "https://gusto.com/integrations",
    "https://gusto.com/product/integrations/qbo",
    "https://gusto.com/product/integrations/xero"
   ]
  },
  "notForCompaniesIn": [
   "TR",
   "UK",
   "EU",
   "DE",
   "AE"
  ]
 },
 "revolut-business": {
  "useCases": [
   "business-account",
   "multi-currency",
   "corporate-cards",
   "receive-payments",
   "invoicing",
   "payouts"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "note": "UK: from £10/month (Basic); Grow £30/month, Scale £90/month; Enterprise custom; processing fees extra"
  },
  "ease": 5,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "xero",
   "quickbooks",
   "sage",
   "shopify",
   "woocommerce",
   "slack",
   "zapier",
   "gmail"
  ],
  "benefits": [
   "Hold and exchange multiple currencies, with an interbank-rate allowance each month on every plan.",
   "Unlimited team members and corporate cards that spend in 150+ currencies.",
   "Accept online and in-person payments with Revolut Pay, payment links, invoices and ecommerce plugins.",
   "Syncs with Xero, QuickBooks and Sage, and offers a Business API on Grow plans and above."
  ],
  "limitations": [
   "Only for companies registered with a physical presence in supported countries (UK, EEA, Switzerland, US, Australia, Singapore); Turkey and UAE companies cannot open an account.",
   "FX over the plan allowance costs 0.6%, and 1% outside market hours.",
   "Prices differ by country; the UK plan prices shown are in GBP."
  ],
  "ctaLabel": "Open a Revolut Business Account",
  "complements": [
   "xero",
   "remote",
   "joiin"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.revolut.com/en-GB/business/business-account-plans/",
    "https://help.revolut.com/en-US/business/help/setting-up-an-account/is-my-business-eligible/where-is-revolut-business-available/",
    "https://www.revolut.com/business/integrations/"
   ]
  },
  "notForCompaniesIn": [
   "TR",
   "AE"
  ]
 },
 "soldo": {
  "useCases": [
   "corporate-cards",
   "receipts",
   "multi-currency",
   "bookkeeping"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "note": "From £27/month + VAT (Standard: 1 wallet, 3 users, 3 cards); Plus £39/month + VAT; Unlimited on request; 30-day free trial"
  },
  "ease": 4,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "xero",
   "quickbooks",
   "sage",
   "netsuite",
   "datev"
  ],
  "benefits": [
   "Give staff physical or virtual prepaid cards with per-card rules and limits.",
   "Dedicated cards for subscriptions and online ads keep recurring spend separate.",
   "Capture receipts in the mobile app, with OCR matching on the Plus plan.",
   "Exports automatically to Xero, QuickBooks, Sage Intacct, DATEV and more."
  ],
  "limitations": [
   "Only incorporated companies in the UK or EU/EEA can sign up; sole traders and US, Turkey or UAE companies cannot.",
   "Not a bank account: it works alongside your main business account, and card issuance and cash withdrawals cost extra.",
   "Wallets hold only EUR, GBP and USD."
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "xero",
   "revolut-business",
   "sage"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.soldo.com/en-gb/pricing/",
    "https://support.soldo.com/hc/en-gb/articles/115004245733-In-which-countries-is-Soldo-available",
    "https://www.soldo.com/wp-content/uploads/2025/08/SoldoBusinessAccountTC-ROE-v.1.12.pdf",
    "https://www.soldo.com/en-gb/questions/"
   ]
  },
  "notForCompaniesIn": [
   "US",
   "TR",
   "AE"
  ]
 },
 "square": {
  "useCases": [
   "receive-payments",
   "invoicing",
   "ecommerce-sync",
   "website",
   "scheduling",
   "multichannel-inventory"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 49,
   "note": "US: Square Free $0/month + 2.6% + 15¢ in person or 3.3% + 30¢ online; Plus from $49/month per location"
  },
  "ease": 5,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "woocommerce",
   "wix",
   "shippo",
   "quickbooks",
   "xero"
  ],
  "benefits": [
   "Start free and pay only processing fees on each payment.",
   "One app covers POS, online store, invoices, bookings and inventory.",
   "Customers from anywhere can pay a supported seller online or by invoice.",
   "App Marketplace connects WooCommerce, Wix, Shippo and accounting tools."
  ],
  "limitations": [
   "Card processing only for sellers based in the US, Canada, UK, Ireland, France, Spain, Australia and Japan; companies in Turkey, Germany or the UAE cannot use it.",
   "Cross-border card-present payments are not supported: you take cards only in the country of your account.",
   "Loyalty, marketing and lower fees need paid plans per location."
  ],
  "ctaLabel": "Get Started Free",
  "complements": [
   "zoho-books",
   "sage",
   "shopify"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://squareup.com/us/en/pricing",
    "https://developer.squareup.com/docs/international-development",
    "https://squareup.com/us/en/app-marketplace"
   ]
  },
  "notForCompaniesIn": [
   "TR",
   "DE",
   "AE"
  ]
 },
 "sage": {
  "useCases": [
   "bookkeeping",
   "vat-tax",
   "invoicing",
   "payroll",
   "receipts"
  ],
  "companySizes": [
   "solo",
   "small"
  ],
  "pricing": {
   "model": "subscription",
   "note": "From £20/month excl. VAT (Start, 1 user, after 1 month free); Standard £43, Plus £59; payroll £1.85 per extra employee"
  },
  "ease": 4,
  "scalability": 3,
  "support": 4,
  "integrations": [
   "stripe",
   "square",
   "zapier",
   "shopify",
   "woocommerce",
   "amazon"
  ],
  "benefits": [
   "Sage Copilot AI drafts payment reminders, flags VAT mistakes and unusual pay in every plan.",
   "Making Tax Digital-ready VAT returns and PAYE submissions to HMRC.",
   "Payroll is included, with self-serve payslips and an employee app.",
   "Plus plan adds multi-currency banking and inventory management."
  ],
  "limitations": [
   "Built for UK tax (HMRC, MTD, CIS); not a fit for companies registered in Turkey, the UAE or the US.",
   "Receipt capture is not in Start and is capped per plan (30 or 100, then £0.20 each).",
   "Marketplace links like Shopify and Amazon run through Zapier or A2X, not native sync."
  ],
  "ctaLabel": "Try Sage Free for 1 Month",
  "complements": [
   "joiin",
   "soldo",
   "revolut-business"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.sage.com/en-gb/sage-business-cloud/accounting/pricing/",
    "https://www.sage.com/en-gb/sage-business-cloud/sage-accounting/",
    "https://www.sage.com/en-gb/industry/e-commerce/",
    "https://uk-marketplace.sage.com/en-gb/listing",
    "https://help.sbc.sage.com/Region-select.html",
    "https://www.sage.com/en-gb/legal/terms-and-conditions/terms-and-conditions-of-supply/",
    "https://www.sage.com/en-gb/-/media/files/sagedotcom/uk/documents/pdf/sage-business-cloud-accounting-terms-and-conditions.pdf"
   ]
  },
  "notForCompaniesIn": [
   "TR",
   "US",
   "EU",
   "DE",
   "AE"
  ]
 },
 "bill": {
  "useCases": [
   "invoicing",
   "payouts",
   "bookkeeping",
   "receive-payments",
   "ai-agents"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 49,
   "note": "From $49 per user/month (Essentials); Team $65, Corporate $89; Enterprise custom"
  },
  "ease": 4,
  "scalability": 5,
  "support": 3,
  "integrations": [
   "quickbooks",
   "xero",
   "netsuite"
  ],
  "benefits": [
   "Pay vendors by ACH, virtual card, card or international wire in 100+ currencies to 130+ countries.",
   "W-9 Agent collects and checks vendor tax forms; Invoice Coding Agent codes multi-line bills (Team and up).",
   "Automatic two-way sync with QuickBooks and Xero from the Team plan.",
   "Approval workflows, recurring invoices and payment reminders in one place."
  ],
  "limitations": [
   "Only for organisations that reside in the US (separate Canadian accounts exist); companies in the UK, EU, Turkey or UAE cannot sign up.",
   "Per-user pricing gets expensive for larger teams.",
   "Essentials has no automatic accounting sync, only CSV import/export."
  ],
  "ctaLabel": "See BILL Pricing",
  "complements": [
   "quickbooks",
   "gusto",
   "zoho-books"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.bill.com/product/pricing",
    "https://www.bill.com/legal/terms-of-service",
    "https://billcom.my.site.com/direct/s/article/360036537851"
   ]
  },
  "notForCompaniesIn": [
   "TR",
   "UK",
   "EU",
   "DE",
   "AE"
  ]
 },
 "joiin": {
  "useCases": [
   "consolidation",
   "bookkeeping",
   "multi-currency"
  ],
  "companySizes": [
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 28,
   "note": "From $28/month for 1 company (Core, billed annually at $336) or $35 monthly; £25 / €33 monthly; 14-day free trial, no card"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "xero",
   "quickbooks",
   "sage",
   "zoho-books",
   "stripe",
   "zapier"
  ],
  "benefits": [
   "Combines entities in different currencies with chart-of-accounts mapping and intercompany eliminations.",
   "Unlimited users, reports and clients on every plan.",
   "Joiin Intelligence adds AI chat and summaries; Pro and Max add AI agents and forecasting.",
   "MCP lets you connect Joiin data to Claude, ChatGPT and other AI tools."
  ],
  "limitations": [
   "Reporting layer only: you still need accounting software for each company.",
   "Core supports a single reporting currency; multi-currency reporting needs Pro.",
   "Stripe, Excel add-in and API/Zapier need Pro or Max."
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "xero",
   "zoho-books",
   "sage"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.joiin.co/pricing",
    "https://www.joiin.co/",
    "https://www.joiin.co/terms-of-use/",
    "https://www.joiin.co/pricing/"
   ]
  }
 },
 "zoho-books": {
  "useCases": [
   "bookkeeping",
   "invoicing",
   "vat-tax",
   "receipts",
   "multi-currency",
   "ecommerce-sync"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 15,
   "note": "Free plan (1 user + accountant); paid from $15/org/month (Standard, billed annually) or $20 monthly; 14-day free trial"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "stripe",
   "paypal",
   "square",
   "shopify",
   "amazon",
   "slack",
   "zapier",
   "whatsapp"
  ],
  "benefits": [
   "Free plan covers invoices, expenses, bank reconciliation and 50+ reports.",
   "Ask Zia answers questions in plain English, flags anomalies and categorises bank statements; MCP connects AI agents.",
   "Local editions handle UK MTD, UAE FTA corporate tax and German e-invoicing; a global edition covers other countries.",
   "Elite plan syncs inventory with Amazon, Etsy, eBay and Shopify."
  ],
  "limitations": [
   "Country, base currency and time zone cannot be changed once an edition is chosen.",
   "Multi-currency and inventory need the Professional plan or higher.",
   "Some features vary by country edition."
  ],
  "ctaLabel": "Try Zoho Books Free",
  "complements": [
   "joiin",
   "square",
   "revolut-business"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.zoho.com/us/books/pricing/",
    "https://www.zoho.com/us/books/pricing/pricing-comparison.html",
    "https://www.zoho.com/us/books/accounting-software/ai-in-accounting/",
    "https://www.zoho.com/us/books/accounting-software-features/",
    "https://www.zoho.com/us/books/help/settings/integrations.html",
    "https://www.zoho.com/blog/books/expanding-financial-horizons-zoho-books-new-features.html",
    "https://www.zoho.com/us/books/kb/general/different-country-edition.html"
   ]
  }
 },
 "kick": {
  "useCases": [
   "bookkeeping",
   "receipts",
   "consolidation",
   "ai-agents",
   "invoicing"
  ],
  "companySizes": [
   "solo",
   "small"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 40,
   "note": "Free plan (250 transactions/year); paid from $40/month (Basic, $480 billed annually); Plus $100/month"
  },
  "ease": 5,
  "scalability": 3,
  "support": 3,
  "integrations": [
   "stripe",
   "paypal",
   "mercury",
   "plaid",
   "ramp",
   "gusto"
  ],
  "benefits": [
   "Auto-categorises transactions and matches receipts on every plan, including free.",
   "MCP and CLI give Claude, ChatGPT or Cursor read/write access, with approvals before changes are written.",
   "Plus and Advanced add multi-entity books, AR/AP automation and consolidation.",
   "SOC 2 Type II audited, with undo history and period locks."
  ],
  "limitations": [
   "Built for US-tax-paying businesses; data is hosted in the US and non-US companies are not a fit.",
   "Free plan is capped at 250 categorised transactions per year.",
   "Consolidation and revenue recognition need the $300/month Advanced plan."
  ],
  "ctaLabel": "Start Free",
  "complements": [
   "gusto",
   "bill",
   "joiin"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://kick.co/pricing",
    "https://www.kick.co/",
    "https://www.kick.co/kick-intro",
    "https://www.kick.co/terms"
   ]
  },
  "notForCompaniesIn": [
   "TR",
   "UK",
   "EU",
   "DE",
   "AE"
  ]
 },
 "shopify": {
  "useCases": [
   "website",
   "receive-payments",
   "multichannel-inventory"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 29,
   "note": "From $29/month (Basic, billed annually; $39 billed monthly); 3-day free trial, then $1/month for 3 months; card fees from 2.9% + 30¢"
  },
  "ease": 5,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "amazon",
   "ebay",
   "walmart",
   "etsy",
   "tiktok",
   "instagram",
   "facebook",
   "google"
  ],
  "benefits": [
   "Sidekick commerce AI is included with every plan and can write product copy, edit photos and take actions in your admin",
   "Sell through Amazon, Walmart, eBay, TikTok, Instagram, YouTube and Google from one product catalog",
   "Plans scale from Basic for solo founders to Plus for complex businesses",
   "Built-in checkout with Shopify Payments in 40+ countries, including the UK, US, Germany, EU states and the UAE"
  ],
  "limitations": [
   "Shopify Payments is not available to Turkey-registered businesses, so they need a third-party gateway, which adds a 2% transaction fee on Basic",
   "Online card rates start at 2.9% + 30¢, plus 1% on international cards",
   "Shopify does not support business involving Cuba, Iran, North Korea, Syria or occupied regions of Ukraine"
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "pricefy",
   "replo",
   "omnisend"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.shopify.com/pricing",
    "https://www.shopify.com/sidekick",
    "https://www.shopify.com/channels",
    "https://help.shopify.com/en/manual/compliance/legal/unsupported-countries-and-regions",
    "https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries",
    "https://www.shopify.com/legal/terms"
   ]
  }
 },
 "pricefy": {
  "useCases": [
   "price-monitoring",
   "competitor-intel"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 37,
   "note": "Free plan (50 SKUs, 5 competitors); paid from $37/month (Starter, billed annually; $49 billed monthly)"
  },
  "ease": 4,
  "scalability": 3,
  "support": 3,
  "integrations": [
   "shopify",
   "woocommerce",
   "magento",
   "bigcommerce",
   "prestashop",
   "wix",
   "amazon",
   "slack"
  ],
  "benefits": [
   "AI product matching links your catalog to competitor listings even when barcodes are missing",
   "Free-forever plan for up to 50 products, no credit card needed",
   "Dynamic repricing from the Pro plan and autopilot repricing on Business",
   "MAP/MSRP monitoring flags retailers selling below your set price"
  ],
  "limitations": [
   "Starter covers only 100 SKUs; 2,000 SKUs needs the Pro plan ($99/month)",
   "Repricing and MAP monitoring are not on the Free or Starter plans",
   "Prices update daily, not in real time"
  ],
  "ctaLabel": "Try Pricefy Free",
  "complements": [
   "shopify",
   "replo"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.pricefy.io/pricing",
    "https://www.pricefy.io"
   ]
  }
 },
 "replo": {
  "useCases": [
   "landing-pages",
   "website",
   "ai-ads",
   "competitor-intel",
   "ai-agents"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 99,
   "note": "Free plan (one-time usage); paid from $99/month (Starter, billed annually); 14-day money-back guarantee"
  },
  "ease": 4,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "shopify",
   "woocommerce",
   "bigcommerce",
   "wix",
   "stripe",
   "klaviyo",
   "meta",
   "slack"
  ],
  "benefits": [
   "Builds pages from a Figma file, PDF, ad, screenshot or live URL",
   "Ad Research lets you browse live ads by brand and create your own version",
   "Works with 30+ store platforms, from Shopify to WooCommerce, or sells through its own checkout",
   "AI Analyst answers questions about your store numbers"
  ],
  "limitations": [
   "The free plan is one-time usage to try the product",
   "Paid plans start at $99/month billed annually; monthly prices are not published",
   "Usage is capped per plan; extra credits cost more"
  ],
  "ctaLabel": "Try Replo Free",
  "complements": [
   "shopify",
   "pricefy",
   "omnisend"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.replo.app/pricing",
    "https://www.replo.app"
   ]
  }
 },
 "hubspot": {
  "useCases": [
   "sales-crm",
   "pipeline-automation",
   "calling",
   "live-chat",
   "chatbot",
   "ai-agents"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 20,
   "note": "Free CRM (up to 2 users); Sales Hub Starter $20/seat/month billed monthly, or from $7/seat/month billed annually (new-customer discount)"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "gmail",
   "shopify",
   "slack",
   "zapier",
   "mailchimp",
   "asana",
   "intercom",
   "google-ads"
  ],
  "benefits": [
   "Free CRM for up to 2 users with 1,000 contacts, no credit card needed",
   "Breeze Assistant in the free CRM researches companies, preps calls and summarises records",
   "Starter adds calling (500 minutes), task queues, Agent Builder and the Prospecting agent",
   "2,000+ apps in the HubSpot Marketplace"
  ],
  "limitations": [
   "Professional starts at $90/seat/month and needs a $1,500 one-time onboarding fee",
   "Sequences and lead scoring need Professional or higher",
   "AI agents use HubSpot Credits; extra credits cost $0.01 each"
  ],
  "ctaLabel": "Try HubSpot Free",
  "complements": [
   "hunter",
   "snitcher",
   "woodpecker"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.hubspot.com/pricing/sales",
    "https://www.hubspot.com/pricing/sales/starter",
    "https://www.hubspot.com/products/crm",
    "https://legal.hubspot.com/acceptable-use",
    "https://legal.hubspot.com/terms-of-service",
    "https://legal.hubspot.com/jst-europe"
   ]
  }
 },
 "woodpecker": {
  "useCases": [
   "email-outreach",
   "contact-data"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 26,
   "note": "From $39/month for 5,000 emails sent (billed monthly) or $312/year; 14-day free trial; LinkedIn $29/month per account; integrations/API add-on $20/month"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "hubspot",
   "pipedrive",
   "zoho",
   "zapier",
   "calendly",
   "google-sheets",
   "clay",
   "hunter"
  ],
  "benefits": [
   "Unlimited email accounts, team members and email verification on every plan",
   "Free warm-up, inbox rotation and deliverability monitoring built in",
   "AI email writer and AI sorting of replies by interest level",
   "EU company (Poland) stating GDPR compliance"
  ],
  "limitations": [
   "Integrations, API and webhooks are a paid add-on ($20/month)",
   "LinkedIn outreach costs extra per connected LinkedIn account",
   "Unused email-sending allowance does not roll over"
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "hunter",
   "scaledmail",
   "pipedrive"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://woodpecker.co/terms-of-service/",
    "https://woodpecker.co/pricing/",
    "https://woodpecker.co/pricing.md",
    "https://woodpecker.co/help-center/en/articles/8592253-billing-metrics",
    "https://woodpecker.co/terms-of-service/",
    "https://woodpecker.co/help-center/en/articles/5233859-how-to-edit-billing-data-or-update-payment-method",
    "https://woodpecker.co/pricing.txt",
    "https://woodpecker.co/about/",
    "https://woodpecker.co/terms-of-woodpecker-refer-and-earn-program/"
   ]
  }
 },
 "salesflow": {
  "useCases": [
   "social-dm",
   "email-outreach"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 99,
   "note": "From $99/seat/month (Basic, 1+ seat); lower per-seat rates from 5+ seats; 15% off for 6 months or 30% off for 12 months; 7-day free trial, no card needed"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "hubspot",
   "linkedin-sales-navigator",
   "zapier"
  ],
  "benefits": [
   "Sequences adapt to connection status, email availability and engagement",
   "One inbox for LinkedIn and Sales Navigator conversations",
   "Native HubSpot sync and Zapier for other CRMs",
   "White-label and API access for agencies"
  ],
  "limitations": [
   "Single-seat Basic plan costs $99/seat/month; the cheapest per-seat rates need 50–100+ seats and an annual commitment",
   "No built-in AI writing features are described on official pages",
   "Salesflow is not affiliated with LinkedIn, so LinkedIn's own rules still apply to your account"
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "hubspot",
   "hunter"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://salesflow.io/salesflow-ai-terms-of-service",
    "https://salesflow.io/pricing",
    "https://salesflow.io"
   ]
  }
 },
 "nocrm": {
  "useCases": [
   "sales-crm",
   "pipeline-automation",
   "whatsapp",
   "invoicing"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription"
  },
  "ease": 5,
  "scalability": 3,
  "support": 4,
  "integrations": [
   "zapier",
   "aircall",
   "justcall",
   "cloudtalk",
   "whatsapp"
  ],
  "benefits": [
   "15-day free trial, no card needed; 30 days if you add payment details",
   "Developed and hosted in the EU and GDPR-compliant",
   "MCP included in every plan to connect ChatGPT, Claude or Gemini",
   "Quotes and invoices from the Expert plan"
  ],
  "limitations": [
   "Starter is limited to 500 leads in one pipeline",
   "WhatsApp, VoIP, two-way email sync and automations need the top Dream plan",
   "20% VAT applies to French companies and EU businesses without a VAT number"
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "hunter",
   "woodpecker"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "partial",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.nocrm.io/pricing",
    "https://help.nocrm.io/en/articles/85-choose-an-edition-and-a-payment-method"
   ]
  }
 },
 "copper": {
  "useCases": [
   "sales-crm",
   "pipeline-automation",
   "project-management"
  ],
  "companySizes": [
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 23,
   "note": "From $23/seat/month (Basic, billed annually; $29 billed monthly); 14-day free trial, no card needed"
  },
  "ease": 5,
  "scalability": 3,
  "support": 4,
  "integrations": [
   "gmail",
   "google-calendar",
   "google-sheets",
   "zapier",
   "mailchimp",
   "quickbooks",
   "slack",
   "docusign"
  ],
  "benefits": [
   "Chrome extension puts the CRM inside Gmail and Google Calendar",
   "Tracks sales pipelines and client projects in one place",
   "AI email template generator and AI email rewriter",
   "Multi-currency reporting on the Business plan"
  ],
  "limitations": [
   "Basic is capped at 2,500 contacts",
   "Workflow automation, bulk email and integrations start on Professional ($59/seat/month annually)",
   "Best suited to Google Workspace users"
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "hunter",
   "woodpecker"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.copper.com/pricing",
    "https://www.copper.com",
    "https://www.copper.com/terms",
    "https://support.copper.com/en/articles/8823471-managing-your-billing-and-invoices",
    "https://www.copper.com/resources/copper-releases-international-features"
   ]
  }
 },
 "scaledmail": {
  "useCases": [
   "email-outreach"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "usage",
   "fromMonthlyUsd": 3.5,
   "note": "Usage-based: Google Workspace from $3.50/mailbox/month; Outlook $50/domain/month (25 mailboxes); SMTP $3.75/domain/month"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "instantly",
   "smartlead",
   "lemlist",
   "apollo",
   "clay",
   "saleshandy",
   "emailbison",
   "plusvibe"
  ],
  "benefits": [
   "Domains, DNS authentication and mailboxes set up for you within 48 hours",
   "Mix Google, Outlook and SMTP mailboxes in one package",
   "Dedicated Slack support channel for every customer",
   "Works with major sequencers such as Instantly, Smartlead and lemlist"
  ],
  "limitations": [
   "It is infrastructure only: you still need a separate sequencer to send and warm up",
   "Reporting is a paid add-on per mailbox or domain",
   "Costs grow with volume; about $400–$500/month for 2,000 emails a day"
  ],
  "ctaLabel": "Build Your Mail Setup",
  "complements": [
   "woodpecker",
   "hunter"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.scaledmail.com/pricing",
    "https://www.scaledmail.com"
   ]
  }
 },
 "snitcher": {
  "useCases": [
   "visitor-id",
   "contact-data"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 49,
   "note": "From $49/month (Starter, 600 companies/year, billed annually; monthly billing costs more); 14-day free trial, no card needed"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "hubspot",
   "salesforce",
   "pipedrive",
   "zoho",
   "close",
   "apollo",
   "slack",
   "zapier"
  ],
  "benefits": [
   "Identifies companies worldwide, with customers in 50+ countries",
   "Email and phone reveal plus AI research fields on accounts",
   "Syncs to HubSpot, Salesforce, Pipedrive and other CRMs",
   "Data processed and stored in the EU (Frankfurt), ISO 27001 certified"
  ],
  "limitations": [
   "No free plan, only a 14-day trial",
   "Automatic CRM sync, contact reveal and Zapier need Scale ($199/month)",
   "Price rises with the number of companies identified"
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "hubspot",
   "pipedrive",
   "apollo"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://snitcher.com/pricing",
    "https://www.snitcher.com/faq",
    "https://help.snitcher.com/en/articles/1421738-where-can-i-find-snitcher-s-plans-pricing"
   ]
  }
 },
 "hunter": {
  "useCases": [
   "contact-data",
   "email-outreach"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 34,
   "note": "Free plan (50 credits/month); paid from $34/month (Starter, billed annually; $49 billed monthly)"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "hubspot",
   "salesforce",
   "pipedrive",
   "zoho",
   "gmail",
   "outlook",
   "google-sheets",
   "zapier"
  ],
  "benefits": [
   "Free plan with 50 credits a month and unlimited team members",
   "AI Assistant builds lead lists from a plain-English description",
   "Auto-verified emails, lead enrichment and signals like funding and hiring",
   "Connects to major CRMs plus an MCP for Claude and ChatGPT"
  ],
  "limitations": [
   "Monthly credits do not roll over",
   "Free plan connects only one email account for sequences",
   "Paid plans in India are only for businesses"
  ],
  "ctaLabel": "Try Hunter Free",
  "complements": [
   "woodpecker",
   "hubspot",
   "copper"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://hunter.io/pricing",
    "https://hunter.io/integrations",
    "https://hunter.io/terms-of-service",
    "https://help.hunter.io/en/articles/6732175-how-payment-works-on-hunter",
    "https://help.hunter.io/en/articles/11131690-pricing-plans-and-feature-faqs",
    "https://help.hunter.io/en/articles/7991179-using-hunter-in-kenya"
   ]
  }
 },
 "snov-io": {
  "useCases": [
   "contact-data",
   "email-outreach",
   "sales-crm",
   "pipeline-automation"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 36.75,
   "note": "Free trial plan (50 credits, 100 recipients); paid from $36.75/month (Starter, billed annually; $49 monthly)"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "hubspot",
   "pipedrive",
   "salesforce",
   "zoho-crm",
   "zapier",
   "make",
   "slack",
   "gmail"
  ],
  "benefits": [
   "Every plan includes unlimited team seats, senders, follow-ups and email warm-ups.",
   "One credit pool covers prospect search, email finding and 7-tier email verification.",
   "Built-in AI writes personalised emails and LinkedIn messages and scores reply sentiment.",
   "Two-way HubSpot and Pipedrive sync plus Zapier, Make and n8n connections."
  ],
  "limitations": [
   "LinkedIn automation needs a separate slot at $69/month per account.",
   "The free trial plan is small: 50 credits and 100 recipients a month.",
   "Data from trial accounts is deleted after 90 days if you do not upgrade."
  ],
  "ctaLabel": "Try Snov.io Free",
  "complements": [
   "pipedrive",
   "hubspot",
   "apollo"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://snov.io/pricing",
    "https://snov.io/terms-and-conditions",
    "https://snov.io/integrations",
    "https://snov.io/blog/snovio-is-a-ukrainian-company/",
    "https://snov.io/knowledgebase/how-to-manage-your-customer-information-in-fastspring/",
    "https://snov.io/t_and_c"
   ]
  }
 },
 "omnisend": {
  "useCases": [
   "email-marketing",
   "sms",
   "ecommerce-sync",
   "landing-pages"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 16,
   "note": "Free plan (250 contacts, 500 emails/month); paid from $16/month (Standard, billed monthly; intro offer $11.20/month for first 3 months paid upfront)"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "shopify",
   "woocommerce",
   "bigcommerce",
   "wix",
   "wordpress",
   "prestashop",
   "ecwid",
   "zapier"
  ],
  "benefits": [
   "One-click store connections for Shopify, WooCommerce, BigCommerce, Wix and more.",
   "Pre-built ecommerce automations, segmentation, A/B tests, pop-ups and landing pages even on the free plan.",
   "SMS is priced per message by country, from $0.007 on the Pro plan.",
   "Terms grant access worldwide and 24/7 support is listed on every plan, including free."
  ],
  "limitations": [
   "The free plan has no SMS and caps you at 250 contacts and 500 emails a month.",
   "The advertised $11.20 Standard price is an intro offer that needs 3 months paid upfront.",
   "Full AI tools (Agent Pro) are only on the Pro plan, from $59/month."
  ],
  "ctaLabel": "Try Omnisend Free",
  "complements": [
   "shopify",
   "privy",
   "gorgias"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.omnisend.com/pricing/",
    "https://www.omnisend.com/terms-of-use/",
    "https://support.omnisend.com/en/articles/2888766-supported-ecommerce-integrations-in-omnisend",
    "https://app.omnisend.com/apps/collections"
   ]
  }
 },
 "rapidmail": {
  "useCases": [
   "email-marketing",
   "ecommerce-sync"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "note": "From €15/month (Essential, 500 contacts, monthly, excl. VAT); pay-as-you-go €20 per send; first campaign to 2,000 recipients free"
  },
  "ease": 5,
  "scalability": 3,
  "support": 4,
  "integrations": [
   "woocommerce",
   "shopware"
  ],
  "benefits": [
   "Servers run only in Germany, with double opt-in and an EU-GDPR-compliant setup.",
   "Monthly plans cancel monthly, and a pay-per-send option suits occasional senders.",
   "Your first campaign can go to up to 2,000 recipients free.",
   "AI subject-line suggestions and an AI mailing planner help with copy and ideas."
  ],
  "limitations": [
   "Only for businesses: the terms exclude consumers.",
   "Few native integrations (Shopware and WooCommerce); other systems need the API.",
   "The Essential plan has no A/B tests, scheduled sends or shop integration, and only 1 automation."
  ],
  "ctaLabel": "Start Free on rapidmail",
  "complements": [
   "termly",
   "fillout"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.rapidmail.com/pricing",
    "https://www.rapidmail.com/terms-and-conditions",
    "https://www.rapidmail.com/de/funktionen/integrationen",
    "https://help.rapidmail.de/de/articles/24-ki-funktionen-und-datenschutz-was-passiert-mit-ihren-daten",
    "https://help.rapidmail.de/de/articles/213-tipps-zur-nutzung-des-rapidmail-ki-versandplaners",
    "https://www.rapidmail.com/it/condizioni-generali",
    "https://www.rapidmail.com/en/pricing"
   ]
  }
 },
 "mailerlite": {
  "useCases": [
   "email-marketing",
   "landing-pages",
   "ecommerce-sync"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 10.8,
   "note": "Free plan (250 subscribers, 2,500 emails/month); paid from $10.80/month (Comfort, billed annually; $12 monthly)"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "shopify",
   "woocommerce",
   "wordpress",
   "stripe",
   "zapier",
   "canva"
  ],
  "benefits": [
   "Every paid plan gets the full feature set; you pay more only for list size and sending.",
   "Free plan includes automations, a website, a landing page and signup forms.",
   "AI writing assistant, subject line generator and smart sending are on paid plans.",
   "EEA, UK and Swiss customers contract with MailerLite Limited in Ireland."
  ],
  "limitations": [
   "Sending pauses on the free plan once you pass 250 subscribers or 2,500 emails a month.",
   "Not available to companies registered in countries sanctioned by the US, UK, EU or UN.",
   "The free plan has knowledge-base support only, and only Power gets live chat."
  ],
  "ctaLabel": "Try MailerLite Free",
  "complements": [
   "shopify",
   "fillout",
   "cal-com"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.mailerlite.com/pricing",
    "https://www.mailerlite.com/pricing.md",
    "https://www.mailerlite.com/llms.txt",
    "https://www.mailerlite.com/help/plan-and-billing",
    "https://www.mailerlite.com/legal/terms-of-service"
   ]
  }
 },
 "privy": {
  "useCases": [
   "email-marketing",
   "sms",
   "ecommerce-sync"
  ],
  "companySizes": [
   "solo",
   "small"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 30,
   "note": "From $30/month (Email, up to 1,500 contacts, billed monthly); 15-day free trial; pop-ups-only plan from $24/month"
  },
  "ease": 5,
  "scalability": 3,
  "support": 3,
  "integrations": [
   "shopify",
   "bigcommerce",
   "wix",
   "klaviyo"
  ],
  "benefits": [
   "Pop-ups, email and SMS in one tool, with unlimited email sends on every plan.",
   "Monthly billing with no annual contract; you pay only for mailable contacts.",
   "250 SMS credits are included each month and unused credits roll over.",
   "15-day free trial with no credit card."
  ],
  "limitations": [
   "SMS sending is US and Canada only for now; UK and Australia are listed as coming soon.",
   "No AI features are mentioned on the pricing page.",
   "Native platform sync is limited to Shopify, BigCommerce and Wix."
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "shopify",
   "omnisend",
   "gorgias"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.privy.com/pricing",
    "https://www.privy.com/terms-of-service"
   ]
  }
 },
 "beehiiv": {
  "useCases": [
   "email-marketing",
   "landing-pages"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 49,
   "note": "Free plan (up to 2,500 subscribers); paid from $49/month (Lite, billed annually; $59 monthly)"
  },
  "ease": 5,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "stripe",
   "zapier",
   "make",
   "wordpress",
   "woocommerce",
   "webflow",
   "salesforce",
   "slack"
  ],
  "benefits": [
   "Free plan covers up to 2,500 subscribers with unlimited sends, a website and podcast.",
   "beehiiv takes 0% of paid subscription revenue (Stripe fees still apply).",
   "Built-in ad network and recommendation network help monetise and grow the list.",
   "AI website builder on all plans; in-editor AI and beehiiv Agent write access from Lite."
  ],
  "limitations": [
   "Free plan has no paid subscriptions, ad network or digital products, and 1 team seat.",
   "Price rises with list size, e.g. Lite is $169/month annual at 25,000 subscribers.",
   "Built for publishing, not ecommerce automation flows."
  ],
  "ctaLabel": "Start Free on beehiiv",
  "complements": [
   "framer",
   "buffer"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.beehiiv.com/pricing",
    "https://www.beehiiv.com/tou",
    "https://www.beehiiv.com/integrations",
    "https://www.beehiiv.com/aup",
    "https://www.beehiiv.com/support/article/45518442051607-sales-tax-vat-and-gst-on-your-beehiiv-plan"
   ]
  }
 },
 "heyy": {
  "useCases": [
   "ai-agents",
   "whatsapp",
   "social-dm",
   "chatbot",
   "live-chat",
   "ai-voice",
   "sms"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 41,
   "note": "From $41/month (Hobby, billed yearly; $49 monthly); 7-day free trial; WhatsApp messages and extra credits charged separately"
  },
  "ease": 4,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "shopify",
   "whatsapp",
   "instagram"
  ],
  "benefits": [
   "AI employees answer FAQs, qualify leads, track orders and hand off to humans with context.",
   "One builder deploys to WhatsApp, Instagram, Messenger, web chat and email.",
   "Even the Hobby plan includes unlimited contacts and campaigns, a shared inbox and full API access.",
   "7-day free trial with no credit card."
  ],
  "limitations": [
   "WhatsApp message fees and extra credits cost more on top of the plan.",
   "Hobby allows only 1 user, 1 AI employee and 3 channels.",
   "Public integrations list is thin; many connections rely on API or webhooks."
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "shopify",
   "hubspot",
   "cal-com"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://heyy.io/pricing",
    "https://heyy.io",
    "https://www.heyy.io/solutions",
    "https://www.heyy.io/lp/ai-employee",
    "https://www.heyy.io/terms-and-conditions"
   ]
  }
 },
 "semrush": {
  "useCases": [
   "seo",
   "competitor-intel",
   "market-research",
   "social-media"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 117.33,
   "note": "Free plan (10 reports/day); paid from $117.33/month (SEO, billed annually; $139 monthly)"
  },
  "ease": 3,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "google-analytics",
   "google-search-console",
   "looker-studio",
   "wordpress",
   "wix",
   "hubspot",
   "zapier",
   "trello"
  ],
  "benefits": [
   "Free plan with 1 project and 10 reports a day, no credit card needed.",
   "AI Visibility tracks prompts and brand sentiment across ChatGPT, Perplexity, Gemini and Google AI.",
   "Connects Google Analytics, Search Console, Looker Studio and HubSpot for reporting.",
   "Restricted countries are listed in the terms, and none of TR, UK, US, EU, DE or AE is on it."
  ],
  "limitations": [
   "Expensive for small teams; extra users cost from $45/month each.",
   "Daily prompt tracking for AI Visibility starts on the Starter plan ($165.17/month annual).",
   "Not available in Russia, Belarus, Iran, Cuba, North Korea, Syria or occupied regions of Ukraine."
  ],
  "ctaLabel": "Try Semrush Free",
  "complements": [
   "buffer",
   "search-atlas",
   "hubspot"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.semrush.com/prices/",
    "https://www.semrush.com/company/legal/terms-of-service/",
    "https://ja.semrush.com/kb/931-integrations",
    "https://www.semrush.com/knowledge-base/en/articles/18684384-integrations-in-my-reports"
   ]
  }
 },
 "hootsuite": {
  "useCases": [
   "social-media",
   "social-dm",
   "competitor-intel"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 69,
   "note": "From $69/month per user (Essentials, 5 social accounts, billed annually; $99 monthly); 14-day free trial"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "canva",
   "slack",
   "salesforce",
   "shopify",
   "google-drive",
   "dropbox",
   "monday",
   "google-analytics"
  ],
  "benefits": [
   "Wisdom AI writes captions and hashtags on every plan.",
   "Standard and above add a unified inbox and social listening with sentiment analysis.",
   "100+ apps including Canva in the composer, Slack, Shopify and Google Drive.",
   "14-day free trial on all self-serve plans."
  ],
  "limitations": [
   "Essentials has no inbox and no social listening, and only 1 seat.",
   "Salesforce integration is for Enterprise customers only.",
   "Terms bar companies registered in prohibited jurisdictions but do not list them."
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "semrush",
   "hubspot"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.hootsuite.com/plans",
    "https://www.hootsuite.com/legal/terms",
    "https://www.hootsuite.com/platform/integrations",
    "https://www.hootsuite.com/faq",
    "https://www.hootsuite.com/legal/payment-terms",
    "https://www.hootsuite.com/pages/location-error"
   ]
  }
 },
 "search-atlas": {
  "useCases": [
   "seo",
   "ai-agents",
   "competitor-intel"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 99,
   "note": "From $99/month (Starter, billed monthly; 20% off annually); 7-day free trial"
  },
  "ease": 3,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "google-search-console",
   "google-analytics",
   "wordpress",
   "shopify",
   "webflow",
   "wix",
   "hubspot",
   "cloudflare"
  ],
  "benefits": [
   "OTTO SEO pushes title tags, schema, canonicals and internal links live without dev tickets.",
   "Works with WordPress, Shopify, Webflow, Wix, Squarespace or a Cloudflare Worker.",
   "Tracks brand visibility in ChatGPT, Gemini, Google AI Mode and other LLMs.",
   "Local SEO tools manage Google Business Profile posts and review replies."
  ],
  "limitations": [
   "Payments are largely final; annual refunds are 50% at most and only within 72 hours.",
   "Starter covers 1 project, 1 seat and 2 AI providers for LLM visibility.",
   "Terms do not name a legal entity or address."
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "semrush",
   "wix",
   "framer"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://searchatlas.com/pricing/",
    "https://searchatlas.com/terms-of-service/",
    "https://searchatlas.com/otto-seo/",
    "https://help.searchatlas.com/hc/searchatlas-help/articles/1786755570-how-to-set-up-ai-seo",
    "https://help.searchatlas.com/hc/searchatlas-help/articles/1786755596-frequently-asked-questions-integrations-installation",
    "https://help.searchatlas.com/hc/searchatlas-help/articles/1786755169-fix-a-wrong-card-or-currency-billing-mismatch.md",
    "https://help.searchatlas.com/hc/searchatlas-help/articles/1786755115-update-company-legal-details-for-invoice-compliance.md",
    "https://help.searchatlas.com/hc/searchatlas-help/articles/1790778875-certificate-of-tax-residency-and-billing-entity-guide"
   ]
  }
 },
 "buffer": {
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
   "fromMonthlyUsd": 5,
   "note": "Free plan (3 channels); paid from $5/channel/month (Essentials, billed annually; $6 monthly)"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "canva",
   "zapier",
   "make",
   "google-drive",
   "dropbox",
   "wordpress",
   "notion",
   "n8n"
  ],
  "benefits": [
   "Free plan for 3 channels with 10 scheduled posts each and the AI Assistant.",
   "Per-channel pricing gets cheaper above 10 channels; annual billing saves 20%.",
   "Canva built into the composer, plus Zapier, Make, Google Drive and Dropbox.",
   "Connects to Claude, ChatGPT and other AI tools to draft and schedule posts."
  ],
  "limitations": [
   "Pays by card only; no PayPal or bank transfer.",
   "Essentials has 1 user; team approvals need the Team plan from $12/channel/month.",
   "No social listening, unlike Hootsuite."
  ],
  "ctaLabel": "Try Buffer Free",
  "complements": [
   "semrush",
   "beehiiv"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://buffer.com/pricing",
    "https://buffer.com/pricing.md",
    "https://buffer.com/terms",
    "https://buffer.com/integrations",
    "https://buffer.com/legal",
    "https://support.buffer.com/articles/why-was-i-charged-that-your-bill-taxes-and-vat-explained-YMilE1mo8m"
   ]
  }
 },
 "wix": {
  "useCases": [
   "website",
   "ecommerce-sync",
   "landing-pages",
   "scheduling",
   "receive-payments"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 17,
   "note": "Free plan; paid from about $17/month (Light, billed yearly; prices vary by location)"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "google-workspace"
  ],
  "benefits": [
   "You can create a site from an AI prompt, then fine-tune it in the drag-and-drop editor.",
   "Every plan includes hosting, AI creation tools and 24/7 customer care.",
   "Core and higher plans add payments, ecommerce and scheduling for services.",
   "Paid plans come with a 14-day money-back guarantee and a free domain for the first year on yearly plans."
  ],
  "limitations": [
   "The free plan uses a Wix URL; a custom domain and removing Wix branding need a Premium plan.",
   "The cheapest Light plan cannot accept payments or sell online; that starts on Core.",
   "Prices and currency vary by location and exclude local taxes."
  ],
  "ctaLabel": "Start Wix Free",
  "complements": [
   "termly",
   "geo-targetly",
   "fillout"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "partial",
   "integrations": "partial",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.wix.com/plans",
    "https://www.wix.com/about/terms-of-use",
    "https://support.wix.com/en/article/wix-account-country-limitations",
    "https://support.wix.com/en/article/about-wixcom-services-operations-in-russia"
   ]
  }
 },
 "squarespace": {
  "useCases": [
   "website",
   "ecommerce-sync",
   "receive-payments",
   "landing-pages",
   "scheduling"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 19,
   "note": "14-day free trial; paid from $19/month (Basic, billed annually; $25 monthly)"
  },
  "ease": 5,
  "scalability": 3,
  "support": 4,
  "integrations": [
   "stripe",
   "paypal",
   "google-workspace",
   "instagram"
  ],
  "benefits": [
   "Templates and the drag-and-drop editor give a polished site without code.",
   "All plans include SSL, unlimited bandwidth, SEO tools and 24/7 support.",
   "Core and higher plans have no fees on online store transactions and add automated taxes and shipping.",
   "AI credits and AI Visibility tracking are included on every plan."
  ],
  "limitations": [
   "There is no free plan, only a 14-day trial.",
   "The Basic plan charges a 2% online store transaction fee and has only 2 contributors.",
   "Some features are region-limited, e.g. ACH payments are US-only and POS is US and UK only."
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "termly",
   "fillout",
   "geo-targetly"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.squarespace.com/pricing",
    "https://www.squarespace.com/terms-of-service",
    "https://support.squarespace.com/hc/en-us/articles/206756327-Build-your-first-Squarespace-website",
    "https://support.squarespace.com/hc/en-us/articles/33482360045069-Countries-currencies-and-payment-methods-available-on-Squarespace-Payments"
   ]
  }
 },
 "lovable": {
  "useCases": [
   "website",
   "ai-agents",
   "landing-pages"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 25,
   "note": "Free plan (5 daily credits); paid from $25/month (Pro, 100 credits, unlimited users)"
  },
  "ease": 4,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "slack",
   "notion",
   "hubspot",
   "google-workspace",
   "whatsapp",
   "linear"
  ],
  "benefits": [
   "You build web apps and sites by chatting, with no coding needed.",
   "Plans are priced by credits, not seats, so you can invite unlimited collaborators.",
   "Connectors let your app use tools like Slack, HubSpot and Google Workspace, and any REST API.",
   "You own the code and the data of what you build."
  ],
  "limitations": [
   "Usage is credit-based; complex prompts and busy apps use more credits, and unused credits expire.",
   "Custom domains and removing the Lovable badge need a paid plan.",
   "Use is barred for people in comprehensively sanctioned countries (none of TR, UK, US, EU, DE, AE)."
  ],
  "ctaLabel": "Try Lovable Free",
  "complements": [
   "termly",
   "fillout",
   "cal-com"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://lovable.dev/pricing",
    "https://docs.lovable.dev/integrations/introduction",
    "https://lovable.dev/terms"
   ]
  }
 },
 "leadpages": {
  "useCases": [
   "landing-pages",
   "website",
   "visitor-id",
   "email-marketing"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 29,
   "note": "Free trial on monthly plans; paid from $29/month (Pro, publishing only; annual saves 20%, first-year discounts often apply)"
  },
  "ease": 5,
  "scalability": 3,
  "support": 3,
  "integrations": [
   "hubspot",
   "salesforce",
   "mailchimp",
   "google-ads",
   "stripe",
   "shopify",
   "slack",
   "zapier"
  ],
  "benefits": [
   "Traffic is unlimited on every plan with no overage fees.",
   "AI page creation and an MCP connector let you publish pages from Claude or ChatGPT.",
   "Grow and higher plans add A/B testing, dynamic text replacement and personalization.",
   "Leads flow to HubSpot, Salesforce, Mailchimp and 200+ other tools."
  ],
  "limitations": [
   "Pro and Business are publishing-only plans without A/B testing.",
   "Heatmaps and Smart Traffic start on the Optimize plan ($199/month list).",
   "Holiday discounts cover the first year only; plans renew at standard price."
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "hubspot",
   "omnisend",
   "geo-targetly"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.leadpages.com/pricing",
    "https://www.leadpages.com/legal",
    "https://support.leadpages.com/hc/en-us/articles/39170608548109-Tax-Exemption-Status",
    "https://support.leadpages.com/hc/en-us/articles/44792825646349--Leadpages-Billing-Managing-Your-Subscription",
    "https://leadpages.com/legal/terms"
   ]
  }
 },
 "clonable": {
  "useCases": [
   "localization",
   "ecommerce-sync"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "note": "Free plan (20 translated pages); paid from €49/month (Business, 3 clones, 400 pages)"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "wordpress",
   "woocommerce",
   "shopify",
   "shopware",
   "magento"
  ],
  "benefits": [
   "Translates your site into 142+ languages and keeps every version in sync with the original automatically.",
   "Supports international SEO with hreflang, translated URLs and per-market changes.",
   "Ecommerce plans translate product XML feeds for marketplaces and shopping ads.",
   "Optional setup assistance is offered on paid plans."
  ],
  "limitations": [
   "Pricing is in EUR and scales with translated pages and clones; ecommerce plans start at €99/month.",
   "Cancellation needs one calendar month's notice and there is a minimum subscription term.",
   "Ecommerce installs on WooCommerce, Magento or Shopware can take 2-8 weeks."
  ],
  "ctaLabel": "Try Clonable Free",
  "complements": [
   "shopify",
   "geo-targetly",
   "semrush"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.clonable.net/",
    "https://www.clonable.net/pricing",
    "https://www.clonable.net/terms-and-conditions"
   ]
  }
 },
 "geo-targetly": {
  "useCases": [
   "localization",
   "landing-pages",
   "compliance"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 9,
   "note": "14-day free trial; paid from $9/month (Dev, billed yearly; $12 monthly)"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "shopify",
   "wordpress",
   "webflow"
  ],
  "benefits": [
   "Sends each visitor to the right country site or page automatically.",
   "Personalises text, images, language and prices on the same URL by location.",
   "Every plan includes all products, unlimited domains and unlimited location targets.",
   "Geo links give one short URL that routes by location for email, social and QR codes."
  ],
  "limitations": [
   "Plans are capped by pageviews; service stops 2 days after the quota runs out unless you upgrade.",
   "No refunds, and unused quota does not roll over.",
   "City-level accuracy is about 70-80%, so it cannot target inside a city."
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "clonable",
   "shopify",
   "termly"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://geotargetly.com/",
    "https://geotargetly.com/pricing"
   ]
  }
 },
 "framer": {
  "useCases": [
   "website",
   "landing-pages",
   "localization"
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
   "note": "Free plan; paid from $10/month (Basic); Pro $30/month; extra editors $20/month"
  },
  "ease": 4,
  "scalability": 4,
  "support": 3,
  "integrations": [],
  "benefits": [
   "Design and publish sites visually, with hosting in 300+ locations.",
   "AI agents and an MCP server help build and edit pages, powered by monthly credits.",
   "Localization add-on translates your site into up to 20 locales ($20 per locale).",
   "Pro adds staging, branching previews, redirects and optional A/B testing."
  ],
  "limitations": [
   "The free plan is for non-commercial use and cannot connect a custom domain.",
   "Bandwidth over the plan limit is charged ($6 per 10 GB).",
   "Localization, A/B testing and extra editors are paid add-ons."
  ],
  "ctaLabel": "Try Framer Free",
  "complements": [
   "fillout",
   "termly",
   "cal-com"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "partial",
   "integrations": "partial",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.framer.com/pricing",
    "https://www.framer.com/help/articles/restricted-countries/",
    "https://www.framer.com/legal/terms-of-service"
   ]
  }
 },
 "durable": {
  "useCases": [
   "website",
   "ai-agents",
   "sales-crm",
   "scheduling",
   "localization"
  ],
  "companySizes": [
   "solo",
   "small"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 22,
   "note": "Free plan (preview, 300 AI credits); paid from $22/month (Launch, billed yearly; $25 monthly)"
  },
  "ease": 5,
  "scalability": 2,
  "support": 3,
  "integrations": [
   "google-business-profile"
  ],
  "benefits": [
   "Creates an SEO-ready website with structured data and sitemap in seconds.",
   "Built-in CRM, bookings with calendar sync and review requests.",
   "AI agents publish blog posts, reply to leads and reviews and research competitors.",
   "Grow plan translates the whole site and SEO metadata into other languages."
  ],
  "limitations": [
   "Not designed for ecommerce stores.",
   "Limited HTML customisation as a no-code tool.",
   "On the free plan the site is a private preview only."
  ],
  "ctaLabel": "Start Durable Free",
  "complements": [
   "termly",
   "fillout",
   "cal-com"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://durable.co/pricing",
    "https://durable.co/",
    "https://durable.com/terms-of-service",
    "https://help.durable.com/en/articles/13704840-where-durable-payments-are-available",
    "https://help.durable.com/en/articles/17666515-durable-money-faq"
   ]
  }
 },
 "fillout": {
  "useCases": [
   "landing-pages",
   "receive-payments",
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
   "fromMonthlyUsd": 15,
   "note": "Free plan (1,000 responses/month); paid from $15/month (Starter, billed annually; $19 monthly)"
  },
  "ease": 5,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "airtable",
   "google-sheets",
   "notion",
   "hubspot",
   "mailchimp",
   "salesforce",
   "calendly"
  ],
  "benefits": [
   "Unlimited forms and seats on every plan, priced per account not per user.",
   "The free plan already includes payments, conditional logic, scheduling and PDF generation.",
   "Connects to Airtable, Google Sheets, Notion, HubSpot, Mailchimp and 50+ tools, plus a REST API.",
   "Business adds form analytics, drop-off rates and custom domains."
  ],
  "limitations": [
   "Fillout branding stays until the Pro plan.",
   "Custom domains and form analytics need the $75/month Business plan.",
   "Salesforce integration is for Team and Enterprise plans only."
  ],
  "ctaLabel": "Try Fillout Free",
  "complements": [
   "hubspot",
   "cal-com",
   "framer"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.fillout.com/pricing",
    "https://www.fillout.com/terms"
   ]
  }
 },
 "termly": {
  "useCases": [
   "compliance",
   "website"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 10,
   "note": "Free plan; paid from $10/website/month (Starter, billed annually; $14 monthly)"
  },
  "ease": 5,
  "scalability": 3,
  "support": 3,
  "integrations": [
   "wordpress",
   "google-tag-manager"
  ],
  "benefits": [
   "Creates legal policies that its legal team updates as privacy laws change.",
   "Cookie scans and a script auto-blocker set up a GDPR-ready consent banner.",
   "Pro+ adds Google Consent Mode v2, IAB TCF 2.3, regional consent rules and multi-language banners.",
   "Consent logs and an embeddable DSAR form help answer data requests."
  ],
  "limitations": [
   "Pricing is per website, so several sites need several licences.",
   "The free plan has 1 basic policy and 10,000 banner views a month.",
   "Not available to users in US-embargoed countries (Cuba, Iran, North Korea, Sudan, Syria); none of ours."
  ],
  "ctaLabel": "Start Termly Free",
  "complements": [
   "wix",
   "squarespace",
   "shopify"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://termly.io/pricing/",
    "https://termly.io/our-terms-of-use/"
   ]
  }
 },
 "papermark": {
  "useCases": [
   "compliance"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "note": "Free plan; paid from €24/month (Pro); data rooms from €99/month"
  },
  "ease": 5,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "notion"
  ],
  "benefits": [
   "See who viewed each document and how long they spent on every page.",
   "Data Rooms plan includes unlimited rooms, NDA gating, dynamic watermarks and file-level permissions.",
   "Custom domains and branding for documents and data rooms.",
   "ISO 27001 and SOC 2 Type II certified, with a self-host option on Enterprise."
  ],
  "limitations": [
   "Free plan is limited to 50 documents and 30-day analytics.",
   "Data rooms need the €99/month plan; extra team members cost €20-€33/month each.",
   "SSO and full white-labeling are Enterprise only."
  ],
  "ctaLabel": "Try Papermark Free",
  "complements": [
   "signnow",
   "oneflow",
   "hubspot"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.papermark.com/pricing",
    "https://www.papermark.com/",
    "https://www.papermark.com/terms"
   ]
  }
 },
 "edesk": {
  "useCases": [
   "helpdesk",
   "ai-agents",
   "live-chat",
   "chatbot",
   "whatsapp",
   "social-dm",
   "ecommerce-sync",
   "localization"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 45,
   "note": "From $45 per seat/month (Essential; $55 on the other billing option) plus $0.99 per AI Agent outcome; 14-day free trial"
  },
  "ease": 4,
  "scalability": 5,
  "support": 5,
  "integrations": [
   "amazon",
   "tiktok",
   "whatsapp",
   "klaviyo",
   "trustpilot",
   "kaufland",
   "bol",
   "best-buy"
  ],
  "benefits": [
   "Connects 300+ marketplaces, web stores and social channels, including Amazon across 21 marketplaces, Kaufland, Bol and Otto.",
   "Order and tracking data sit next to every ticket, so agents answer without switching tabs.",
   "AI Agent is on every plan and you only pay $0.99 when it sends a reply or takes an action such as a return.",
   "AI Translate detects the buyer's language and translates replies back, useful for selling in many EU countries."
  ],
  "limitations": [
   "Priced per seat, and Essential covers only one store or marketplace; reporting and CSAT start on Growth ($99+/seat).",
   "AI Assist reply drafting ($30-$39/seat) and Translate ($19-$21/seat) are paid add-ons.",
   "Built for ecommerce; service or SaaS businesses get less from the order-data features."
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "shopify",
   "shipbob",
   "omnisend"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://www.edesk.com/pricing/",
    "https://www.edesk.com/integrations/",
    "https://www.edesk.com/terms-and-conditions/",
    "https://support.edesk.com/ai-helpers",
    "https://www.edesk.com/ai-translation/",
    "https://support.edesk.com/setting-up-company-settings",
    "https://support.edesk.com/subscription-page"
   ]
  }
 },
 "algomo": {
  "useCases": [
   "ai-agents",
   "chatbot",
   "live-chat",
   "whatsapp",
   "social-dm",
   "sms",
   "scheduling"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 50,
   "note": "Free plan (100 credits/month); paid from $50/month (Business, 2,000 credits)"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "hubspot",
   "salesforce",
   "pipedrive",
   "shopify",
   "woocommerce",
   "stripe",
   "slack",
   "gmail"
  ],
  "benefits": [
   "Answers come from the live page, and if the agent contradicts your website the next month is free.",
   "Self-integrates with the endpoints your site already calls, and can be built by talking to Claude or ChatGPT.",
   "Credit pricing with no per-seat fees: a helpful conversation costs 5 credits and dead-end chats cost nothing.",
   "UK company with UK/EU GDPR, EU hosting and Cyber Essentials certification."
  ],
  "limitations": [
   "WhatsApp, Instagram, Messenger, Telegram, SMS and email channels are not on the Free plan.",
   "Business includes one agent and one workspace; several agents need Enterprise.",
   "When credits run out the agent pauses unless auto top-up is on, and extra credit packs are not sold."
  ],
  "ctaLabel": "Start Free",
  "complements": [
   "hubspot",
   "shopify",
   "cal-com"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.algomo.com/pricing",
    "https://www.algomo.com/",
    "https://www.algomo.com/integrations",
    "https://www.algomo.com/terms"
   ]
  }
 },
 "omnimind": {
  "useCases": [
   "chatbot",
   "ai-agents",
   "whatsapp",
   "contact-data",
   "email-outreach",
   "pipeline-automation"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 79,
   "note": "From $79/month (Essentials, 1,000 credits); 7-day free trial, 2 months free on annual"
  },
  "ease": 4,
  "scalability": 3,
  "support": 3,
  "integrations": [
   "whatsapp",
   "slack",
   "hubspot",
   "airtable",
   "notion",
   "calendly",
   "gmail",
   "apollo"
  ],
  "benefits": [
   "No-code chatbot builder trained on websites, PDFs, Google Docs, Sheets and Notion, in around 90 languages.",
   "Embeddable chat, popup and knowledge-base search widgets, with white-label options on higher plans.",
   "Omnitables turn a spreadsheet into AI agents that enrich leads, find decision-makers and draft personal messages.",
   "Bring your own OpenAI key to avoid credit charges for OpenAI calls."
  ],
  "limitations": [
   "No forever-free plan on the pricing page, only a 7-day trial.",
   "Essentials caps you at 5 chatbot agents, 3 users and 2 GB of knowledge; API and webhooks start on Growth ($149).",
   "Credits are used quickly by web scraping and GPT-4o calls (10 credits each)."
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "hubspot",
   "apollo",
   "woodpecker"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://omnimind.ai/pricing",
    "https://omnimind.ai/",
    "https://omnimind.ai/faq/",
    "https://omnimind.ai/terms-of-service/",
    "https://omnimind.ai/blog/build-your-ai-customer-support-assistant/"
   ]
  }
 },
 "chatbase": {
  "useCases": [
   "chatbot",
   "ai-agents",
   "helpdesk",
   "whatsapp",
   "social-dm",
   "ai-voice"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 32,
   "note": "From $32/month (Hobby, 700 message credits, billed annually; $40 monthly)"
  },
  "ease": 5,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "whatsapp",
   "shopify",
   "stripe",
   "zapier",
   "hubspot",
   "salesforce",
   "zendesk",
   "slack"
  ],
  "benefits": [
   "No seat fees on Basic and Business, and the helpdesk inbox is included.",
   "Agents can take actions through Stripe, Shopify, Calendly and custom APIs, not just answer questions.",
   "Deploys to WordPress, Webflow, Wix and Framer sites plus WhatsApp, Messenger, Instagram and Slack.",
   "GDPR and SOC 2 Type II, and customer data is not used to train models."
  ],
  "limitations": [
   "Hobby lacks integrations like Stripe, HubSpot and Zapier, plus helpdesk and voice; those start on Basic ($120/month annual).",
   "Credits reset monthly and do not roll over; actions can use several credits per reply.",
   "Each agent is limited to 40 MB of text on self-serve plans."
  ],
  "ctaLabel": "See Chatbase Pricing",
  "complements": [
   "shopify",
   "hubspot",
   "cal-com"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.chatbase.co/pricing",
    "https://www.chatbase.com/integrations",
    "https://www.chatbase.com/legal/terms",
    "https://www.chatbase.com/docs/user-guides/workspace/settings"
   ]
  }
 },
 "weav": {
  "useCases": [
   "chatbot",
   "ai-agents",
   "helpdesk",
   "whatsapp",
   "live-chat"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 29,
   "note": "Free plan (Lite, 20 AI credits/month); paid from $29/month (Plus)"
  },
  "ease": 5,
  "scalability": 3,
  "support": 3,
  "integrations": [
   "shopify",
   "stripe",
   "whatsapp",
   "google-drive",
   "framer"
  ],
  "benefits": [
   "Builds an agent from your website address in about a minute, no credit card needed.",
   "Shopify tools let the agent check stock, look up orders, cancel orders and change shipping addresses after email verification.",
   "WhatsApp is available on all plans and lands in the same inbox as chat and email.",
   "Agents retrain automatically as your docs and resolved tickets change."
  ],
  "limitations": [
   "The free Lite plan has only 20 AI credits a month.",
   "Integrations are listed from Pro ($119/month) on the pricing page.",
   "Fewer helpdesk and ecommerce integrations than larger rivals."
  ],
  "ctaLabel": "Start Free",
  "complements": [
   "shopify",
   "framer"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "partial",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://weav.com/pricing",
    "https://weav.com/",
    "https://weav.com/terms",
    "https://docs.weav.com/shopify",
    "https://docs.weav.com/whatsapp",
    "https://docs.weav.com/connect-channels"
   ]
  }
 },
 "watermelon": {
  "useCases": [
   "chatbot",
   "ai-agents",
   "helpdesk",
   "whatsapp",
   "social-dm",
   "ai-voice"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "note": "Free plan (100 credits/month); Pro €299/month billed yearly (2,500 credits)"
  },
  "ease": 4,
  "scalability": 4,
  "support": 5,
  "integrations": [
   "shopify",
   "woocommerce",
   "zapier",
   "salesforce",
   "zendesk",
   "gorgias",
   "sendcloud",
   "whatsapp"
  ],
  "benefits": [
   "One credit balance covers AI chat, AI calling and human conversations across every channel.",
   "Pro includes unlimited agents, unlimited users and all channels.",
   "A dedicated AI Deployment Specialist configures, tests and launches the agent with you.",
   "EU company under Dutch law with GDPR safeguards for data transfers."
  ],
  "limitations": [
   "Big jump from free to Pro at €299/month, and implementation is quoted separately.",
   "Pro's 2,500 credits cover roughly 250 AI conversations a month; more needs credit bundles.",
   "Prices are in euros only."
  ],
  "ctaLabel": "Start Free",
  "complements": [
   "shopify",
   "sendcloud",
   "hubspot"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://watermelon.ai/pricing",
    "https://watermelon.ai/integrations",
    "https://watermelon.ai/terms",
    "https://watermelon.ai/channels/whatsapp",
    "https://watermelon.ai/ai-agent"
   ]
  }
 },
 "sintra": {
  "useCases": [
   "ai-agents",
   "ai-general",
   "social-media",
   "email-marketing",
   "seo"
  ],
  "companySizes": [
   "solo",
   "small"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 15.6,
   "note": "From $15.60/month (Sintra X, 12-month plan, promotional); $48.50 on the 1-month plan; 14-day money-back guarantee"
  },
  "ease": 5,
  "scalability": 2,
  "support": 4,
  "integrations": [
   "gmail",
   "shopify",
   "quickbooks",
   "xero",
   "hubspot",
   "salesforce",
   "slack",
   "stripe"
  ],
  "benefits": [
   "One subscription includes all 12 helpers, such as Soshie for social, Seomi for SEO and Cassie for support.",
   "Brain AI stores your business knowledge so outputs match your brand.",
   "Connects to Gmail, Outlook, Shopify, QuickBooks, Xero, HubSpot, Meta and more, with approval cards before anything is sent.",
   "Works in 100+ languages with 24/7 support."
  ],
  "limitations": [
   "250 monthly credits on every plan, so heavy use runs out quickly.",
   "No WhatsApp, Zapier, WooCommerce or Klaviyo integration and no public API.",
   "Advertised prices are promotional discounts off higher list prices ($97/month list)."
  ],
  "ctaLabel": "Get Sintra",
  "complements": [
   "shopify",
   "buffer",
   "brevo"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://sintra.ai/pricing",
    "https://sintra.ai/integrations",
    "https://help.sintra.ai/en/articles/18680975-what-are-integrations-and-which-apps-can-i-connect-to-sintra-ai",
    "https://sintra.ai/terms"
   ]
  }
 },
 "lindy": {
  "useCases": [
   "ai-agents",
   "meeting-notes",
   "scheduling",
   "ai-general",
   "pipeline-automation"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 49.99,
   "note": "$50 free credits for 7 days; then $49.99 per active user/month (Team, 5,000 credits)"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "gmail",
   "slack",
   "hubspot",
   "salesforce",
   "notion",
   "shopify",
   "stripe",
   "quickbooks"
  ],
  "benefits": [
   "Works inside Slack threads and over iMessage, with daily briefs and scheduled routines.",
   "Records meetings, takes notes and handles scheduling, prep and follow-up.",
   "Connects to 3,000+ apps plus any MCP server, and you can choose the model per task.",
   "Nothing with outside impact is sent without approval; SOC 2 and GDPR compliant."
  ],
  "limitations": [
   "Every active user is billed, so costs grow with team size.",
   "Monthly credits do not roll over; top-ups cost $10 per 1,000 credits.",
   "The Lindy Phone feature only works with United States phone numbers."
  ],
  "ctaLabel": "Try Lindy Free",
  "complements": [
   "hubspot",
   "granola",
   "cal-com"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.lindy.ai/pricing",
    "https://www.lindy.ai/integrations",
    "https://www.lindy.ai/terms"
   ]
  }
 },
 "viktor": {
  "useCases": [
   "ai-agents",
   "ai-general",
   "pipeline-automation",
   "sales-crm"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 100,
   "note": "Up to $100 free credits; Team from $100/month (40,000 shared credits); prices exclude VAT"
  },
  "ease": 4,
  "scalability": 5,
  "support": 3,
  "integrations": [
   "slack",
   "hubspot",
   "salesforce",
   "stripe",
   "gmail",
   "notion",
   "square",
   "webflow"
  ],
  "benefits": [
   "Workspace pricing with no per-seat fees; the whole team shares one credit pool.",
   "Every plan includes every feature and integration, and unused plan credits roll over for one month.",
   "Native read/write integrations with Stripe, Salesforce, HubSpot, Google Ads and Meta.",
   "Free credits never expire, and auto top-ups can be capped."
  ],
  "limitations": [
   "Credit use varies: a deep research task can use 500-2,000 credits.",
   "Some accounts must confirm a card with a $1 check before free use.",
   "IP indemnity only covers use in the US or jurisdictions named in the documentation."
  ],
  "ctaLabel": "Start Viktor Free",
  "complements": [
   "hubspot",
   "monday"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "partial",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.viktor.com/pricing",
    "https://www.viktor.com/integrations",
    "https://www.viktor.com/terms"
   ]
  }
 },
 "marblism": {
  "useCases": [
   "ai-agents",
   "ai-voice",
   "social-media",
   "seo",
   "email-outreach",
   "meeting-notes"
  ],
  "companySizes": [
   "solo",
   "small"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 24,
   "note": "From $24/month (billed yearly; $44 monthly); 7-day money-back guarantee"
  },
  "ease": 5,
  "scalability": 3,
  "support": 3,
  "integrations": [
   "gmail",
   "outlook",
   "zoom",
   "whatsapp",
   "shopify",
   "wordpress",
   "wix",
   "webflow"
  ],
  "benefits": [
   "One price includes all AI employees, unlimited businesses and unlimited team members.",
   "Rachel answers calls 24/7 in 100+ languages and books appointments.",
   "Stan finds leads from a 700M+ database and runs email and LinkedIn outreach.",
   "Sonny posts on 7 platforms and Penny writes SEO articles and publishes to WordPress, Wix, Shopify or Webflow."
  ],
  "limitations": [
   "Rachel's phone numbers are only available in the US, Canada, UK, Australia and Mexico.",
   "Monthly work allowance (about 50 hours) does not roll over, and tasks pause when it runs out.",
   "Eva only drafts emails; she never sends them for you."
  ],
  "ctaLabel": "See Marblism Pricing",
  "complements": [
   "hubspot",
   "cal-com",
   "shopify"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.marblism.com/pricing",
    "https://www.marblism.com/integrations",
    "https://help.marblism.com/en/articles/15278633-what-integrations-are-available",
    "https://www.marblism.com/terms-of-service"
   ]
  }
 },
 "julius": {
  "useCases": [
   "ai-general",
   "ai-agents",
   "ai-presentations",
   "market-research"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 16,
   "note": "Free plan with daily credits; paid from $16/month (Plus, billed annually; $20 monthly); Pro $37/month; Business $375/month billed annually"
  },
  "ease": 5,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "google-drive",
   "onedrive",
   "sharepoint",
   "snowflake",
   "bigquery",
   "postgres",
   "mysql",
   "sql-server"
  ],
  "benefits": [
   "Upload files or connect a database and ask questions in plain English to get analyses, charts and cited answers",
   "Turns data into reports, dashboards and branded presentations you can export to PPTX, PDF or Google Slides",
   "Paid plans use frontier models such as GPT-6.1 Sol and Claude Opus 5.5 plus browser and parallel agents",
   "SOC 2 Type II compliant"
  ],
  "limitations": [
   "Usage runs on credits; the free plan only gets a small daily allowance",
   "Files are kept for 7 days on Free, Plus and Pro; permanent storage is Enterprise only",
   "Team features, shared workspaces and warehouse connectors at no table limit need the $375+/month Business plan"
  ],
  "ctaLabel": "Try Julius Free",
  "complements": [
   "quickbooks",
   "xero",
   "gamma"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://julius.ai/pricing",
    "https://julius.ai/tos"
   ]
  }
 },
 "fyxer": {
  "useCases": [
   "ai-general",
   "meeting-notes",
   "ai-agents"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 37,
   "note": "Free plan (400 credits/month); paid from $37 per person/month (Pro, billed annually; $49 monthly); Team $64; 7-day free trial"
  },
  "ease": 5,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "gmail",
   "outlook",
   "slack",
   "microsoft-teams",
   "zoom",
   "google-calendar",
   "hubspot"
  ],
  "benefits": [
   "Sorts email into labels like To respond, FYI and Marketing and drafts replies in your own tone",
   "Joins Zoom and Teams meetings, records them and sends notes with promised actions",
   "Never sends email on its own; you review every draft",
   "SOC 2 Type II, ISO 27001 and GDPR compliant, with data stored in the EU"
  ],
  "limitations": [
   "Inbox sorting and reply drafts are not on the free plan",
   "Usage is metered in credits after a 3-month unlimited launch offer",
   "Choice of data region (EU, UK, US), SSO and the full API are Enterprise only"
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "superhuman",
   "cal-com",
   "hubspot"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.fyxer.com/pricing",
    "https://www.fyxer.com",
    "https://www.fyxer.com/security",
    "https://support.fyxer.com/article/fyxer-terms-of-use",
    "https://support.fyxer.com/article/how-to-add-your-vat-or-tax-registration-number",
    "https://support.fyxer.com/article/understanding-your-fyxer-invoice"
   ]
  }
 },
 "superscale": {
  "useCases": [
   "ai-ads",
   "competitor-intel",
   "ai-agents"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "note": "Free plan (3 credits a day, first 5 ads free); Pro from €49/month plus VAT for 100 credits; extra brands €29/month"
  },
  "ease": 4,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "meta-ads",
   "google-ads",
   "shopify",
   "google-analytics",
   "slack",
   "klaviyo"
  ],
  "benefits": [
   "Makes Feed, Stories and Reels ads from your own product photos, plus video ads from an editable storyboard",
   "Reads competitors' live ads in the Meta Ad Library, your reviews and Reddit to suggest ad angles",
   "Reads Meta and Google Ads accounts and drafts budget, bid and targeting changes that go live only when you approve",
   "Works on every plan inside Claude, ChatGPT and Grok, so there is no new app to learn"
  ],
  "limitations": [
   "Sold only to businesses for commercial use; consumers cannot sign up",
   "Cannot change TikTok campaigns and only reads Shopify, never edits it",
   "Prices are in euros plus VAT and work is billed in credits"
  ],
  "ctaLabel": "Try Superscale Free",
  "complements": [
   "shopify",
   "omnisend",
   "semrush"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://superscale.ai/pricing",
    "https://superscale.ai",
    "https://superscale.ai/legal/terms",
    "https://superscale.ai/legal/imprint"
   ]
  }
 },
 "miro": {
  "useCases": [
   "project-management",
   "ai-presentations"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 8,
   "note": "Free plan (3 editable boards); paid from $8 per member/month (Starter, billed yearly); Business $20; Enterprise from 30 members by quote"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "slack",
   "microsoft-teams",
   "google-drive",
   "jira",
   "asana",
   "linear",
   "clickup",
   "zoom"
  ],
  "benefits": [
   "Unlimited canvas with 7,000+ templates, docs, tables, kanban and slides",
   "Miro AI creates diagrams, tables, summaries and prototypes and connects to Claude, Cursor or Copilot via MCP",
   "250+ integrations, with two-way Jira, Asana and Linear sync on Business",
   "Officially supported in Türkiye, the UAE, the UK, the US and EU countries"
  ],
  "limitations": [
   "Free plan keeps only 3 boards editable",
   "AI is limited by monthly credits per member (25 on Starter)",
   "SSO, two-way integrations and AI workflows need the Business plan or higher"
  ],
  "ctaLabel": "Try Miro Free",
  "complements": [
   "clickup",
   "granola",
   "monday"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://miro.com/pricing/",
    "https://miro.com/legal/terms-of-service/",
    "https://help.miro.com/hc/en-us/articles/39679436929810-Miro-Support-Policy-FAQs",
    "https://miro.com/legal/documents/Miro-Support-Policy.pdf"
   ]
  }
 },
 "superhuman": {
  "useCases": [
   "ai-agents",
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
   "fromMonthlyUsd": 12,
   "note": "Free plan (Grammarly, Docs, Go); Pro $12 per member/month (billed annually; $15 monthly); Superhuman Mail needs Business at $33 per member/month (billed annually; $40 monthly)"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "gmail",
   "outlook",
   "hubspot",
   "salesforce",
   "pipedrive",
   "zoom",
   "google-meet",
   "microsoft-teams"
  ],
  "benefits": [
   "Superhuman Mail adds Split Inbox, auto-labels, auto-drafts and reminders on top of Gmail or Outlook",
   "Grammarly checks and rewrites text in 20+ languages and translates paragraphs in 17",
   "Business plan shows HubSpot, Salesforce and Pipedrive records right in your inbox",
   "SOC 2 Type 2, with SAML SSO and BYOK on Enterprise"
  ],
  "limitations": [
   "The Superhuman Mail app itself is only on Business ($33+/member/month); Pro gets the Email Assistant inside Gmail/Outlook",
   "Works with Gmail and Outlook only; other mail providers are not listed",
   "AI chat and agents are limited or trial-only on lower plans"
  ],
  "ctaLabel": "Try Superhuman Free",
  "complements": [
   "cal-com",
   "granola",
   "hubspot"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://superhuman.com/plans",
    "https://superhuman.com/mail",
    "https://superhuman.com/legal/terms"
   ]
  }
 },
 "granola": {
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
   "fromMonthlyUsd": 14,
   "note": "Free Basic plan (30-day history); Business $14 per user/month (billed monthly); Enterprise from $35 per user/month; startups get 12 months of Business free"
  },
  "ease": 5,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "slack",
   "notion",
   "hubspot",
   "salesforce",
   "attio",
   "pipedrive",
   "zapier",
   "affinity"
  ],
  "benefits": [
   "No meeting bot: it records device audio, so it works with any meeting app and in person",
   "AI chat across all your meetings, custom note templates and multi-language support",
   "Business plan pushes notes to HubSpot, Salesforce, Attio, Notion and Zapier, with MCP and API access",
   "SOC 2 Type II; audio is deleted after transcription and you can opt out of model training"
  ],
  "limitations": [
   "Free plan only keeps 30 days of meeting history",
   "SSO is Enterprise only and needs 50+ seats",
   "Annual billing is only on Enterprise contracts"
  ],
  "ctaLabel": "Try Granola Free",
  "complements": [
   "cal-com",
   "hubspot",
   "superhuman"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.granola.ai/pricing",
    "https://www.granola.ai/static/Granola-Platform-Terms-2025-12-19.pdf"
   ]
  }
 },
 "cal-com": {
  "useCases": [
   "scheduling",
   "receive-payments"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 12,
   "note": "Free for individuals (unlimited links and calendars); Teams $12 per user/month (billed yearly); Organizations $28; 14-day free trial"
  },
  "ease": 5,
  "scalability": 5,
  "support": 3,
  "integrations": [
   "google-calendar",
   "outlook",
   "zoom",
   "google-meet",
   "stripe",
   "paypal",
   "hubspot",
   "salesforce"
  ],
  "benefits": [
   "Free forever for one user with unlimited links, calendars and meetings",
   "Automatic time-zone detection, a good fit for cross-border clients",
   "Accept Stripe and PayPal payments and sync bookings two-way with HubSpot and Salesforce",
   "Connects to WhatsApp, Slack, Zapier, Make and AI voice agents such as Cal.ai"
  ],
  "limitations": [
   "Round-robin, routing forms and removing Cal.com branding need the Teams plan",
   "SAML SSO, SCIM and company subdomains are on Organizations ($28/user) or higher",
   "Prices shown are for yearly billing"
  ],
  "ctaLabel": "Get Cal.com Free",
  "complements": [
   "granola",
   "hubspot",
   "stripe-atlas"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://cal.com/pricing",
    "https://cal.com/apps",
    "https://cal.com/terms",
    "https://cal.com/faq"
   ]
  }
 },
 "signnow": {
  "useCases": [
   "e-signature"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 8,
   "note": "From $8/month (Business, billed annually; $20 monthly), unlimited users, 100 invites per year; Site License from $1.50 per signature invite"
  },
  "ease": 4,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "salesforce",
   "hubspot",
   "google-drive",
   "dropbox",
   "zapier",
   "netsuite",
   "microsoft-teams",
   "xero"
  ],
  "benefits": [
   "Unlimited users at no extra cost on every plan",
   "Signatures comply with eIDAS, UETA and ESIGN, with audit trail and signing order",
   "Business Premium adds bulk send, signing links and payment collection",
   "Works with ChatGPT and Claude to prepare and send documents from prompts"
  ],
  "limitations": [
   "Plans include only 100 signature invites per year; more cost extra",
   "Custom branding, SMS sending and signer authentication start at Enterprise ($30/month)",
   "API access, SSO and premium Salesforce/NetSuite integrations need the Site License"
  ],
  "ctaLabel": "See signNow Pricing",
  "complements": [
   "oneflow",
   "hubspot",
   "pipedrive"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://www.signnow.com/pricing",
    "https://www.signnow.com/integrations",
    "https://legal.signnow.com/terms",
    "https://helpcenter.signnow.com/en/articles/13258253-overview",
    "https://www.signnow.com/security"
   ]
  }
 },
 "signeasy": {
  "useCases": [
   "e-signature"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 7,
   "note": "From $7/month (Personal, 1 seat, billed annually with limited-time 30% off; list $10); Business $14 per seat/month; 14-day free trial"
  },
  "ease": 5,
  "scalability": 3,
  "support": 4,
  "integrations": [
   "gmail",
   "google-drive",
   "outlook",
   "microsoft-teams",
   "onedrive",
   "sharepoint",
   "hubspot",
   "teamtailor"
  ],
  "benefits": [
   "Sign inside Gmail, Google Docs and Microsoft apps or on iOS and Android",
   "Business plan adds AI contract summaries and a Signeasy MCP for Claude and ChatGPT",
   "Compliant with ESIGN, UETA and eIDAS, plus GDPR and SOC",
   "100-day money-back guarantee on yearly plans and free template migration from Docusign"
  ],
  "limitations": [
   "Personal plan allows only 5 envelopes a month and one seat",
   "Bulk send, SSO and SMS are add-ons or custom-plan features",
   "Shown prices depend on a limited-time annual discount"
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "oneflow",
   "hubspot",
   "deel"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://signeasy.com/pricing",
    "https://signeasy.com/terms",
    "https://signeasy.com/faq",
    "https://signeasy.com/electronic-signature-legality",
    "https://signeasy.com/electronic-signature-legality/germany",
    "https://signeasy.com/blog/business/electronically-sign-pdf-document"
   ]
  }
 },
 "oneflow": {
  "useCases": [
   "e-signature",
   "compliance"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "note": "From €250/month (Business, 5 users, billed annually only); Enterprise (10 users) by quote; 14-day free trial"
  },
  "ease": 3,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "hubspot",
   "salesforce",
   "microsoft-dynamics",
   "pipedrive",
   "teamtailor",
   "slack",
   "zapier",
   "google-workspace"
  ],
  "benefits": [
   "Interactive web contracts with live editing, inline comments, approvals and signing order",
   "Oneflow AI writes, summarises and extracts contract data; AI Review flags risks (paid add-on)",
   "Supports EU eIDs such as BankID, MitID, itsme and German Yes.com",
   "ISO 27001 certified and GDPR-focused, run by Oneflow AB in Sweden"
  ],
  "limitations": [
   "Starts at €250/month and only on annual billing, so it is costly for solo users",
   "eID signing, SMS signing, batch sending and premium Salesforce/Dynamics integrations cost extra",
   "SSO, SCIM and shared templates are Enterprise only"
  ],
  "ctaLabel": "Try Oneflow Free",
  "complements": [
   "hubspot",
   "pipedrive",
   "deel"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-17",
   "sources": [
    "https://oneflow.com/pricing/",
    "https://oneflow.com/integrations/",
    "https://oneflow.com/legal/",
    "https://oneflow.com/legal/terms-of-use-global-2026/",
    "https://oneflow.com/security/eid-signing-solutions/",
    "https://oneflow.com/legal/terms-of-use-north-america/"
   ]
  }
 },
 "n-rich": {
  "useCases": [
   "abm",
   "find-buyers",
   "ai-ads"
  ],
  "companySizes": [
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 2960,
   "note": "GTM Scale $2,960/month billed annually ($35,520/yr); GTM Command $4,770/month billed annually; Enterprise custom. Annual licence only; ad spend billed separately"
  },
  "ease": 3,
  "scalability": 5,
  "support": 5,
  "integrations": [
   "salesforce",
   "hubspot",
   "linkedin"
  ],
  "benefits": [
   "Intent tracking on 25+ topics shows which target accounts are researching your category.",
   "Runs article, video, cross-channel and image ads to accounts and syncs LinkedIn Matched Audiences.",
   "Unlimited users, with an account manager and solutions engineer on every plan.",
   "Bi-directional CRM integration with Salesforce and HubSpot."
  ],
  "limitations": [
   "Annual licence only — no monthly plan — starting at $2,960/month.",
   "Ad spend is billed on top of the licence.",
   "No free trial; starts with a demo or GTM assessment."
  ],
  "ctaLabel": "See N.Rich Plans",
  "complements": [
   "hubspot",
   "apollo",
   "snitcher"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-18",
   "sources": [
    "https://nrich.io/pricing"
   ]
  }
 },
 "guideflow": {
  "useCases": [
   "product-demos",
   "landing-pages",
   "visitor-id"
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
   "note": "Free plan (5 demos, watermark); Solo from $35–40/month per user; Growth $499/month (10 members); Advanced $1,499/month; Enterprise custom"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "hubspot",
   "salesforce",
   "slack",
   "zapier",
   "pipedrive",
   "zoho",
   "segment",
   "google-analytics"
  ],
  "benefits": [
   "Free plan with unlimited viewers to try interactive demos before paying.",
   "AI writes demo content and translates demos into other languages.",
   "Lead forms and visitor identification turn demo viewers into named leads.",
   "Exports demos as video or GIF for email and social."
  ],
  "limitations": [
   "The free plan adds a watermark and keeps only 7 days of analytics.",
   "Team plans jump from Solo to $499/month.",
   "The pricing page shows two price sets without labelling monthly vs annual billing."
  ],
  "ctaLabel": "Try Guideflow Free",
  "complements": [
   "webflow",
   "hubspot",
   "convert"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "partial",
   "integrations": "verified",
   "checkedAt": "2026-12-18",
   "sources": [
    "https://www.guideflow.com/pricing"
   ]
  }
 },
 "insightful": {
  "useCases": [
   "time-tracking",
   "project-management"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 8,
   "note": "Analytics $8/seat/month billed annually or $10/seat monthly; Insights and Intelligence on quote (annual, 50-worker minimum)"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "bigquery",
   "snowflake"
  ],
  "benefits": [
   "Free trial with no credit card on the Analytics plan.",
   "Covers time, attendance, app and AI-tool use, capacity and project time in one plan.",
   "REST API and MCP server for custom reporting.",
   "On-premise or private-cloud hosting available for 250+ seats."
  ],
  "limitations": [
   "Insights and Intelligence tiers need at least 50 workers and an annual contract.",
   "Data-warehouse integrations are a paid add-on ($0.50/seat/month).",
   "Monitoring tools need clear employee consent and local-law checks."
  ],
  "ctaLabel": "Start Insightful Trial",
  "complements": [
   "clickup",
   "monday",
   "deel"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-18",
   "sources": [
    "https://www.insightful.io/tos-v2",
    "https://www.insightful.io/pricing"
   ]
  }
 },
 "convert": {
  "useCases": [
   "ab-testing",
   "landing-pages"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 299,
   "note": "Growth $299/month billed annually or $399 monthly (100K tested users/month); Pro $420/month annually or $599 monthly; Enterprise on request. 15-day free trial, no card"
  },
  "ease": 3,
  "scalability": 5,
  "support": 5,
  "integrations": [
   "shopify"
  ],
  "benefits": [
   "15-day free trial with full plan features and no credit card.",
   "A/B, split-URL, heatmaps and QA tools on the entry plan; multivariate, full-stack and feature flags on Pro.",
   "Shopify price, theme and shipping tests.",
   "All plans hosted on Frankfurt servers, useful for EU data rules."
  ],
  "limitations": [
   "Entry plan starts at $299/month — too expensive for low-traffic sites.",
   "Overage is charged per extra 100K or 250K tested users.",
   "Multivariate testing and SSO require the Pro plan."
  ],
  "ctaLabel": "Start Convert Trial",
  "complements": [
   "shopify",
   "guideflow",
   "webflow"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-18",
   "sources": [
    "https://www.convert.com/pricing/"
   ]
  }
 },
 "buzz-ai": {
  "useCases": [
   "email-outreach",
   "calling",
   "pipeline-automation",
   "ai-agents",
   "find-buyers"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 59,
   "note": "Core $59/seat/month billed annually or $79 monthly (500 credits); AI Employee from $1,000/month (3-month minimum); Enterprise custom. Free to start"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "salesforce",
   "hubspot",
   "pipedrive",
   "calendly",
   "zapier",
   "highlevel"
  ],
  "benefits": [
   "LinkedIn, email, phone calls and voicemail drops from one seat.",
   "Free to start before choosing a paid seat.",
   "AI Employee plan runs targeting and messaging for you.",
   "Native Salesforce, HubSpot and Pipedrive integrations."
  ],
  "limitations": [
   "AI Employee costs $1,000+/month with a 3-month minimum.",
   "Extra mailboxes and domains cost extra.",
   "LinkedIn automation can breach LinkedIn's terms — keep volumes conservative."
  ],
  "ctaLabel": "Start Buzz Free",
  "complements": [
   "warmupinbox",
   "emaillistverify",
   "pipedrive"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-18",
   "sources": [
    "https://buzz.ai/pricing"
   ]
  }
 },
 "recruiterpm": {
  "useCases": [
   "recruiting"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 129.99,
   "note": "Agency Edition $129.99/user/month; Employer Edition from $499/month by employee count; Healthcare & Multi-Location $299/location/month. Billed monthly"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [],
  "benefits": [
   "ATS and recruiting CRM in one platform, with a BD pipeline for agencies.",
   "Job-board distribution and branded career pages included.",
   "AI search & match to surface candidates.",
   "Employer Edition adds onboarding with e-signature and EEO/OFCCP reporting."
  ],
  "limitations": [
   "No free trial or annual pricing listed.",
   "AI notetaker, contact search and career-page chatbot cost extra.",
   "Compliance reporting is US-focused (EEO/OFCCP)."
  ],
  "ctaLabel": "See RecruiterPM Plans",
  "complements": [
   "deel",
   "remote",
   "upwork"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "pending",
   "checkedAt": "2026-12-18",
   "sources": [
    "https://www.recruiterpm.com/pricing"
   ]
  }
 },
 "alli-ai": {
  "useCases": [
   "seo"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "note": "10-day free trial on all plans; plan prices weren't visible on the official pricing page when checked"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "wordpress",
   "shopify",
   "webflow",
   "hubspot",
   "salesforce",
   "cloudflare"
  ],
  "benefits": [
   "Pushes technical SEO, AEO and GEO changes in bulk instead of page by page.",
   "'LLM Mode' shows the version of your site AI crawlers receive.",
   "Installs in under an hour via plugin, JavaScript snippet or tag manager.",
   "Every plan includes a 10-day free trial."
  ],
  "limitations": [
   "Prices weren't shown on the official pricing page at our check — confirm before buying.",
   "Changes are injected by script, so review them with your developer.",
   "Aimed at agencies and larger sites rather than single small sites."
  ],
  "ctaLabel": "Start Alli AI Trial",
  "complements": [
   "search-atlas",
   "semrush",
   "webflow"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "partial",
   "integrations": "verified",
   "checkedAt": "2026-12-18",
   "sources": [
    "https://www.alliai.com/pricing"
   ]
  }
 },
 "pointerpro": {
  "useCases": [
   "lead-quizzes",
   "landing-pages",
   "market-research"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 109,
   "note": "Lite €99/month or €999/year ($109/$1,099); Core €249/month or €2,499/year ($279/$2,799); Plus on request. 7-day trial (3 assessments, 20 responses)"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "stripe",
   "paypal"
  ],
  "benefits": [
   "AI builds questionnaires in any language.",
   "Core plan adds unlimited questionnaires and personalised HTML reports.",
   "White-labelled email and URLs on Core.",
   "Data hosted in Ireland (EU), or Australia on request."
  ],
  "limitations": [
   "Personalised reports aren't included on the Lite plan.",
   "Payments, API and webhooks are paid add-ons on Core.",
   "Trial is limited to 3 assessments and 20 responses."
  ],
  "ctaLabel": "Try Pointerpro",
  "complements": [
   "hubspot",
   "brevo",
   "guideflow"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://pointerpro.com/terms-and-conditions/",
    "https://pointerpro.com/pricing/"
   ]
  }
 },
 "warmupinbox": {
  "useCases": [
   "email-deliverability",
   "email-outreach"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 0,
   "note": "Freemium $0 (15 emails/week); Basic $15/inbox/month; Pro $49/inbox/month; Max $79/inbox/month; 51+ inboxes quoted. 7-day trial, no card"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "gmail",
   "outlook",
   "amazon-ses",
   "zoho-mail",
   "sendgrid"
  ],
  "benefits": [
   "Free forever plan plus a 7-day trial of paid plans with no card.",
   "Warms through 30K+ real inboxes with spam and reputation monitoring.",
   "Works with Gmail/Workspace, Outlook/Microsoft 365, Amazon SES, Zoho and SendGrid.",
   "Paid plans include outreach sequences and a developer API."
  ],
  "limitations": [
   "Priced per inbox, so costs grow with every sending address.",
   "Warm-up helps reputation but doesn't fix poor lists or copy.",
   "Volume discounts start at 6 inboxes but aren't published."
  ],
  "ctaLabel": "Start Warmup Inbox Free",
  "complements": [
   "woodpecker",
   "emaillistverify",
   "buzz-ai"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-18",
   "sources": [
    "https://www.warmupinbox.com/pricing"
   ]
  }
 },
 "emaillistverify": {
  "useCases": [
   "email-deliverability",
   "contact-data"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "usage",
   "fromMonthlyUsd": 26,
   "note": "Subscriptions from €24/month (10,000 credits), €45 (25,000), €139 (100,000); Enterprise from 250,000 credits. 100 free verifications on sign-up"
  },
  "ease": 5,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "chrome"
  ],
  "benefits": [
   "100 free verifications to test on your own list.",
   "Bulk cleaning at 100K+ emails an hour, plus API access.",
   "Blacklist monitoring and inbox placement tests on paid plans.",
   "Email finder and MCP server included in features."
  ],
  "limitations": [
   "Priced in EUR; the page doesn't show pay-as-you-go rates.",
   "Email finder uses 5 credits per email found.",
   "Integrations aren't named on the pricing page."
  ],
  "ctaLabel": "Get 100 Free Verifications",
  "complements": [
   "warmupinbox",
   "woodpecker",
   "apollo"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-18",
   "sources": [
    "https://www.emaillistverify.com/pricing"
   ]
  }
 },
 "1st-formations": {
  "useCases": [
   "uk-ltd",
   "registered-agent",
   "compliance"
  ],
  "companySizes": [
   "solo",
   "small"
  ],
  "pricing": {
   "model": "quote",
   "note": "Non-Residents Package £199.99 + VAT, including the £100 Companies House fee; after year 1, address services £161 and the compliance service £149.99/yr."
  },
  "ease": 4,
  "scalability": 3,
  "support": 4,
  "integrations": [],
  "benefits": [
   "The £199.99 package already includes the £100 Companies House fee.",
   "Registered office, service address and a London business address for 12 months.",
   "Does Companies House identity verification free as an Authorised Corporate Service Provider."
  ],
  "limitations": [
   "Only accepts founders living in its list of eligible countries; the UAE is not on it.",
   "Shareholders must be individuals aged 18 or over, not companies.",
   "Bank accounts are referrals only: Revolut, Wise or Payoneer decide whether to open them."
  ],
  "ctaLabel": "Form Your UK Company",
  "complements": [
   "wise-business",
   "revolut-business",
   "xero"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "pending",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.1stformations.co.uk/package/non-residents/",
    "https://www.1stformations.co.uk/pricing/",
    "https://help.1stformations.co.uk/non-uk-residents/eligible-countries/article",
    "https://www.1stformations.co.uk/affiliate-program/"
   ]
  }
 },
 "rapid-formations": {
  "useCases": [
   "uk-ltd",
   "registered-agent",
   "compliance"
  ],
  "companySizes": [
   "solo",
   "small"
  ],
  "pricing": {
   "model": "quote",
   "note": "Non-resident packages plus the £100 Companies House fee; the site shows two different price lists, so check the current price."
  },
  "ease": 4,
  "scalability": 3,
  "support": 4,
  "integrations": [],
  "benefits": [
   "Registered office, service address and business address for 12 months.",
   "Its compliance service is free for the first 12 months.",
   "Free identity verification and a free check of your application before it is filed."
  ],
  "limitations": [
   "Only accepts founders living in its list of eligible countries; the UAE is not on it.",
   "The Wise account is a referral; Wise runs its own checks.",
   "VAT registration is only in the Plus package."
  ],
  "ctaLabel": "Form Your UK Company",
  "complements": [
   "wise-business",
   "xero"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "partial",
   "integrations": "pending",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.rapidformations.co.uk/compare-packages/non-residents/",
    "https://help.rapidformations.co.uk/overseas-residents/eligible-countries-who-can-register",
    "https://www.rapidformations.co.uk/affiliate-program/"
   ]
  }
 },
 "paddle": {
  "useCases": [
   "receive-payments",
   "vat-tax"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "no-monthly-fee",
   "note": "5% + 50¢ per checkout transaction, no monthly fee; custom pricing for high volume."
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [],
  "benefits": [
   "Acts as merchant of record, so it collects and pays sales tax and VAT for you.",
   "No monthly fee on the pay-as-you-go plan.",
   "Handles fraud, chargebacks and payment questions from buyers."
  ],
  "limitations": [
   "Software and digital products only: not for physical goods or services.",
   "Not available to sellers in its unsupported countries, such as Iran, Russia, Belarus and Syria.",
   "Every seller goes through a risk review before payouts are released."
  ],
  "ctaLabel": "Start Selling with Paddle",
  "complements": [
   "payoneer",
   "xero",
   "quickbooks"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "pending",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.paddle.com/help/start/intro-to-paddle/which-countries-are-supported-by-paddle",
    "https://www.paddle.com/pricing"
   ]
  }
 },
 "paysera": {
  "useCases": [
   "business-account",
   "multi-currency",
   "receive-payments"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "note": "Companies registered outside SEPA (including Türkiye): €10 opening fee and €5/month; 'international companies' pay €100 and €20/month."
  },
  "ease": 3,
  "scalability": 3,
  "support": 3,
  "integrations": [],
  "benefits": [
   "Türkiye is on its official list of countries for business accounts.",
   "You open the account fully online by uploading company documents.",
   "Low published fixed fees for companies outside SEPA."
  ],
  "limitations": [
   "Türkiye is on its list for enhanced identity checks and monitoring, so expect extra questions.",
   "Companies it classes as 'international companies' pay higher fees.",
   "Will not work with prohibited countries such as Russia, Iran, Syria or Belarus."
  ],
  "ctaLabel": "Open a Business Account",
  "complements": [
   "payoneer",
   "iyzico"
  ],
  "verification": {
   "features": "partial",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "pending",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.paysera.com/v2/en/faq/where-paysera-works",
    "https://www.paysera.com/v2/en/business-account-opening",
    "https://www.paysera.com/v2/en/fees/account-management-and-identification-business"
   ]
  }
 },
 "iyzico": {
  "useCases": [
   "receive-payments",
   "marketplace-payouts"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "no-monthly-fee",
   "note": "Virtual POS: 4.29% + ₺0.25 per successful payment, no setup or monthly fee; foreign-currency payments are converted to TRY at payout."
  },
  "ease": 4,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "shopify"
  ],
  "benefits": [
   "Takes card payments in USD, EUR, GBP, CHF and NOK as well as TRY.",
   "Pay-by-link lets you get paid from abroad without a website.",
   "No setup fee or monthly fee for Virtual POS."
  ],
  "limitations": [
   "Foreign-currency payments are paid out in TRY after conversion, not held in that currency.",
   "No instalments on foreign-currency payments.",
   "Only for businesses registered in Türkiye."
  ],
  "ctaLabel": "Get Started with iyzico",
  "complements": [
   "paysera",
   "payoneer"
  ],
  "notForCompaniesIn": [
   "UK",
   "US",
   "EU",
   "DE",
   "AE"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "partial",
   "integrations": "partial",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.iyzico.com/destek/yardim-merkezi",
    "https://www.iyzico.com/isim-icin/sanal-pos",
    "https://www.iyzico.com/gelistirici/cozum-ortaklarimiz"
   ]
  }
 },
"mera-work": {
 "useCases": [
  "time-tracking"
 ],
 "companySizes": [
  "small",
  "mid"
 ],
 "pricing": {
  "model": "subscription",
  "note": "$4/user/month billed monthly or $3/user/month billed yearly; minimum 2 users; 14-day free trial, no card; Enterprise on-premise custom",
  "fromMonthlyUsd": 4
 },
 "ease": 5,
 "scalability": 3,
 "support": 3,
 "integrations": [
  "sso",
  "api"
 ],
 "benefits": [
  "One of the cheapest per-user prices for time tracking and monitoring.",
  "14-day trial with all features and no card.",
  "Private-cloud or on-premise hosting on Enterprise."
 ],
 "limitations": [
  "Monitoring features (screenshots, live view) need clear employee consent.",
  "No named third-party integrations on the pricing page.",
  "Minimum of 2 users."
 ],
 "ctaLabel": "Try Mera Work Free",
 "complements": [
  "insightful",
  "clickup"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "pending",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://mera.work/pricing"
  ]
 }
},
"superside-pro": {
 "useCases": [
  "ai-ads",
  "competitor-intel"
 ],
 "companySizes": [
  "small",
  "mid",
  "large"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Superside Pro $499/month billed monthly with unlimited seats, spend and ad accounts; 14-day free trial; Enterprise custom",
  "fromMonthlyUsd": 499
 },
 "ease": 4,
 "scalability": 5,
 "support": 4,
 "integrations": [
  "meta-ads"
 ],
 "benefits": [
  "Unlimited seats, ad spend and ad accounts on one plan.",
  "Ad concepts built from your performance data and competitors.",
  "14-day free trial with no contract."
 ],
 "limitations": [
  "$499/month is aimed at teams with real ad budgets.",
  "The pricing page does not name which ad platforms connect.",
  "Creative-team work is paid on top."
 ],
 "ctaLabel": "Try Superside Pro",
 "complements": [
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "pending",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.superads.ai/pricing"
  ]
 }
},
"salestarget": {
 "useCases": [
  "email-outreach",
  "contact-data",
  "email-deliverability"
 ],
 "companySizes": [
  "solo",
  "small",
  "mid"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Growth $30/month (10K emails), Hypergrowth $79/month (100K), Light Speed $299/month (500K); 15% off yearly; CRM add-on $40/month, Dialer $29/month; 7-day free trial, no card",
  "fromMonthlyUsd": 30
 },
 "ease": 4,
 "scalability": 4,
 "support": 4,
 "integrations": [
  "hubspot",
  "salesforce",
  "zapier",
  "slack",
  "calendly",
  "google-calendar",
  "zoom"
 ],
 "benefits": [
  "Unlimited email accounts with warmup on every plan.",
  "Lead data, email, LinkedIn and inbox in one tool.",
  "7-day trial with 500 email and 50 lead credits."
 ],
 "limitations": [
  "CRM and dialer are paid add-ons.",
  "Lead credits beyond the trial cost extra.",
  "Annual prices are not listed, only a 15% discount."
 ],
 "ctaLabel": "Try SalesTarget Free",
 "complements": [
  "apollo",
  "woodpecker",
  "warmupinbox"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "verified",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://salestarget.ai/pricing"
  ]
 }
},
"firstquote": {
 "useCases": [
  "ai-agents",
  "scheduling"
 ],
 "companySizes": [
  "solo",
  "small"
 ],
 "pricing": {
  "model": "usage",
  "note": "Pay-as-you-go: $2.49/lead for the first 30 leads a week, then $1.49/lead; no monthly fee; first 5 qualified leads free; Enterprise $1.49/lead for 500+ leads/month",
  "fromMonthlyUsd": 0
 },
 "ease": 5,
 "scalability": 3,
 "support": 3,
 "integrations": [
  "yelp",
  "thumbtack",
  "google-lsa",
  "google-calendar",
  "outlook"
 ],
 "benefits": [
  "No monthly fee — you pay only per qualified lead.",
  "Duplicate and unqualified leads are never billed.",
  "First 5 qualified leads free."
 ],
 "limitations": [
  "Built for US lead marketplaces (Yelp, Thumbtack, Google LSA).",
  "Per-lead cost adds up at high volume.",
  "Not useful for B2B or e-commerce sellers."
 ],
 "ctaLabel": "Try FirstQuote Free",
 "complements": [
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "verified",
  "integrations": "verified",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://firstquote.ai/pricing",
   "https://firstquote.ai/terms"
  ]
 }
},
"compass": {
 "useCases": [
  "product-demos",
  "helpdesk"
 ],
 "companySizes": [
  "small",
  "mid",
  "large"
 ],
 "pricing": {
  "model": "free-plan",
  "note": "Free plan up to 300 active users/month; Standard ~$100–120/month (3,000 users); Advanced ~$400–450/month (15,000 users); Large scale custom. The page shows two conflicting price sets",
  "fromMonthlyUsd": 0
 },
 "ease": 4,
 "scalability": 4,
 "support": 4,
 "integrations": [],
 "benefits": [
  "Always-free plan for up to 300 monthly active users.",
  "Guides, assists and knowledge articles in one tool.",
  "Scales to 15,000 users on a self-serve plan."
 ],
 "limitations": [
  "The pricing page shows two different price sets.",
  "No named integrations or trial details listed.",
  "Smaller brand than Userpilot or WalkMe."
 ],
 "ctaLabel": "Try Compass Free",
 "complements": [
  "guideflow"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "partial",
  "integrations": "pending",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://icompass.io/pricing"
  ]
 }
},
"leavo": {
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
  "note": "Professional $2.50/user/month, Premium $4.17/user/month (annual figures shown for 15 members); 30-day free trial, no card",
  "fromMonthlyUsd": 2.5
 },
 "ease": 5,
 "scalability": 3,
 "support": 4,
 "integrations": [
  "google"
 ],
 "benefits": [
  "Low per-user price for leave and shift management.",
  "30-day free trial with full access.",
  "Approvals, time tracking and shifts in one app."
 ],
 "limitations": [
  "Only Google sign-in is named as an integration.",
  "Meta description prices ($3/$5) differ from the visible ones.",
  "No payroll — pair with a payroll tool."
 ],
 "ctaLabel": "Try Leavo Free",
 "complements": [
  "deel",
  "insightful"
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "partial",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://leavo.com/pricing",
   "https://leavo.com/en/terms"
  ]
 }
},
"babylovegrowth": {
 "useCases": [
  "seo"
 ],
 "companySizes": [
  "solo",
  "small",
  "mid"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Grow $59/month (30 articles, 1 seat); Scale $239/month (120 articles, unlimited seats); yearly discount; 3-day trial and 90-day money-back guarantee",
  "fromMonthlyUsd": 59
 },
 "ease": 5,
 "scalability": 4,
 "support": 3,
 "integrations": [
  "wordpress",
  "shopify",
  "webflow",
  "api"
 ],
 "benefits": [
  "Publishes directly to WordPress, Shopify, Webflow and more.",
  "Tracks visibility in ChatGPT and Perplexity, not just Google.",
  "90-day money-back guarantee."
 ],
 "limitations": [
  "Only a 3-day trial.",
  "Auto-generated content still needs editorial review.",
  "Reddit and Quora posting carries brand risk if overused."
 ],
 "ctaLabel": "Try BabyLoveGrowth",
 "complements": [
  "semrush",
  "alli-ai",
  "rankbolt"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "verified",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.babylovegrowth.ai/pricing"
  ]
 }
},
"page-pulse": {
 "useCases": [
  "web-analytics",
  "landing-pages"
 ],
 "companySizes": [
  "solo",
  "small",
  "mid"
 ],
 "pricing": {
  "model": "free-plan",
  "note": "Free $0 (1 page); Starter $29/month (2 pages); Growth $79/month (5 pages); Pro $129/month (10 pages); Scale $199/month (20 pages, 10 members); 20% off annual",
  "fromMonthlyUsd": 0
 },
 "ease": 5,
 "scalability": 3,
 "support": 3,
 "integrations": [],
 "benefits": [
  "Free forever plan, no card.",
  "Auto-tracks clicks and conversions without tag setup.",
  "Heatmaps and AI insights included."
 ],
 "limitations": [
  "Plans are priced by number of tracked pages.",
  "Newer product with no named integrations.",
  "Not a full replacement for GA4 exploration and BigQuery work."
 ],
 "ctaLabel": "Try Page Pulse Free",
 "complements": [
  "convert",
  "webflow"
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "verified",
  "integrations": "pending",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://getpagepulse.io/#pricing",
   "https://getpagepulse.io/legal?tab=terms"
  ]
 }
},
"team-pulse": {
 "useCases": [
  "project-management"
 ],
 "companySizes": [
  "solo",
  "small"
 ],
 "pricing": {
  "model": "free-plan",
  "note": "Free $0 (2 projects); Starter $29/month; Growth $79/month (10 projects, 1 pipeline); Pro $159/month (20 projects, 2 pipelines); 20% off annual",
  "fromMonthlyUsd": 0
 },
 "ease": 5,
 "scalability": 3,
 "support": 3,
 "integrations": [],
 "benefits": [
  "Free plan with unlimited collaborators.",
  "Projects and deal pipeline in one tool.",
  "Flat team pricing instead of per-seat."
 ],
 "limitations": [
  "Pipelines only on Growth and above.",
  "Limited number of projects per plan.",
  "Newer product with fewer integrations than established tools."
 ],
 "ctaLabel": "Try Team Pulse Free",
 "complements": [
  "clickup",
  "pipedrive"
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "verified",
  "integrations": "pending",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://goteampulse.io/#pricing",
   "https://goteampulse.io/legal?tab=terms"
  ]
 }
},
"signitic": {
 "useCases": [
  "email-signatures",
  "email-marketing"
 ],
 "companySizes": [
  "small",
  "mid",
  "large"
 ],
 "pricing": {
  "model": "free-plan",
  "note": "Free for up to 19 employees (1 template, Signitic badge); Standard €1/user/month excl. VAT, minimum 20 licences; Custom plan on demo",
  "fromMonthlyUsd": 0
 },
 "ease": 5,
 "scalability": 4,
 "support": 4,
 "integrations": [
  "google-workspace",
  "microsoft-365"
 ],
 "benefits": [
  "Free plan for teams under 20.",
  "Only €1 per user per month on Standard.",
  "Banner campaigns with A/B testing and stats."
 ],
 "limitations": [
  "Standard needs at least 20 licences.",
  "Free plan shows a Signitic badge.",
  "HRIS sync and CRM targeting only on Custom."
 ],
 "ctaLabel": "Try Signitic Free",
 "complements": [
  "hubspot",
  "rapidmail"
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.signitic.com/en/pricing",
   "https://get.signitic.com/en/legal/terms"
  ]
 }
},
"textexpander": {
 "useCases": [
  "text-snippets",
  "helpdesk"
 ],
 "companySizes": [
  "solo",
  "small",
  "mid",
  "large"
 ],
 "pricing": {
  "model": "free-plan",
  "note": "Free $0 (5 active snippets); Pro $5/user/month; Business $10/user/month (billed annually); Enterprise custom; 30-day preview of advanced features",
  "fromMonthlyUsd": 0
 },
 "ease": 5,
 "scalability": 5,
 "support": 4,
 "integrations": [
  "chrome",
  "mac",
  "windows",
  "mcp"
 ],
 "benefits": [
  "Free plan forever with no card.",
  "Works across apps on Mac, Windows and Chrome.",
  "Shared snippet libraries keep team messaging consistent."
 ],
 "limitations": [
  "Free plan limited to 5 active snippets.",
  "Monthly billing costs more than annual.",
  "SSO and admin controls on higher tiers only."
 ],
 "ctaLabel": "Try TextExpander Free",
 "complements": [
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://textexpander.com/pricing",
   "https://textexpander.com/terms"
  ]
 }
},
"gixo": {
 "useCases": [
  "ai-presentations",
  "ai-general"
 ],
 "companySizes": [
  "solo",
  "small",
  "mid"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Products from $4/seat/month (Keystone) and $5/month (Lumen, Quill, Prism); Folio from $9/month; 14-day trial, no card",
  "fromMonthlyUsd": 4
 },
 "ease": 4,
 "scalability": 3,
 "support": 3,
 "integrations": [
  "powerpoint",
  "word",
  "azure-marketplace"
 ],
 "benefits": [
  "Exports editable PowerPoint and Word files.",
  "Very low entry price from $4–5 a month.",
  "14-day trial with no card."
 ],
 "limitations": [
  "Pricing differs per product, which can be confusing.",
  "Smaller brand than Gamma or Beautiful.ai.",
  "Each product is bought separately."
 ],
 "ctaLabel": "Try Gixo Free",
 "complements": [
  "gamma"
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://gixo.ai/pricing",
   "https://gixo.ai/terms"
  ]
 }
},
"orateur": {
 "useCases": [
  "ai-voice",
  "scheduling"
 ],
 "companySizes": [
  "solo",
  "small"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Creator £49/month (~4 hours of agent time); Pro £99/month (~9 hours, WhatsApp); Scale £199/month (~19 hours); extra minutes £0.20–0.24; free trial",
  "fromMonthlyUsd": 62
 },
 "ease": 5,
 "scalability": 3,
 "support": 3,
 "integrations": [
  "whatsapp"
 ],
 "benefits": [
  "Free phone number included on every plan.",
  "Books appointments and transfers calls automatically.",
  "Free trial with no commitment."
 ],
 "limitations": [
  "Priced in GBP with included-minute caps.",
  "Extra minutes billed per minute.",
  "Voice quality and language coverage should be tested in a trial."
 ],
 "ctaLabel": "Try Orateur Free",
 "complements": [
  "simplybook"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://orateur.ai/"
  ]
 }
},
"expandi": {
 "useCases": [
  "social-dm",
  "email-outreach"
 ],
 "companySizes": [
  "solo",
  "small",
  "mid"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Solo $99/month or $79/month billed annually per LinkedIn account; Studio (2–10 accounts) $89 or $69 per account/month; 7-day free trial",
  "fromMonthlyUsd": 79
 },
 "ease": 4,
 "scalability": 4,
 "support": 4,
 "integrations": [
  "linkedin",
  "email",
  "zapier"
 ],
 "benefits": [
  "Cloud-based, so campaigns run without your browser open.",
  "LinkedIn and email in one sequence.",
  "Volume discount for agencies with several accounts."
 ],
 "limitations": [
  "LinkedIn automation carries account-restriction risk.",
  "Priced per LinkedIn account.",
  "Only a 7-day trial."
 ],
 "ctaLabel": "Try Expandi Free",
 "complements": [
  "salestarget",
  "authoredup",
  "woodpecker"
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://expandi.io/pricing/",
   "https://expandi.io/terms-conditions/"
  ]
 }
},
"truereview": {
 "useCases": [
  "reviews"
 ],
 "companySizes": [
  "solo",
  "small",
  "mid"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Starter $29/month billed annually ($49 monthly); Small Business $59/month billed annually ($99 monthly); Premium higher; free trial on Small Business and Premium",
  "fromMonthlyUsd": 29
 },
 "ease": 5,
 "scalability": 3,
 "support": 4,
 "integrations": [
  "google-business-profile"
 ],
 "benefits": [
  "Automated review requests after every job.",
  "Competitor tracking on Small Business.",
  "Annual billing saves up to 40%."
 ],
 "limitations": [
  "Monthly billing is much more expensive.",
  "Focused on Google reviews.",
  "Most useful for local businesses."
 ],
 "ctaLabel": "Try TrueReview",
 "complements": [
  "simplybook",
  "orateur"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "pending",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://truereview.co/"
  ]
 }
},
"teemyco": {
 "useCases": [
  "project-management",
  "meeting-notes"
 ],
 "companySizes": [
  "small",
  "mid"
 ],
 "pricing": {
  "model": "subscription",
  "note": "$8/user/month monthly or $6/user/month billed yearly; 14-day free trial",
  "fromMonthlyUsd": 6
 },
 "ease": 5,
 "scalability": 3,
 "support": 3,
 "integrations": [],
 "benefits": [
  "Low per-user price.",
  "14-day free virtual office trial.",
  "Makes availability visible without status messages."
 ],
 "limitations": [
  "Another tool alongside Slack or Teams.",
  "Value depends on whole-team adoption.",
  "No named integrations on the pricing page."
 ],
 "ctaLabel": "Try Teemyco Free",
 "complements": [
  "clickup"
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "verified",
  "integrations": "pending",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.teemyco.com/pricing",
   "https://www.teemyco.com/legal/terms-conditions"
  ]
 }
},
"webinargeek": {
 "useCases": [
  "webinars",
  "email-marketing"
 ],
 "companySizes": [
  "small",
  "mid",
  "large"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Premium €59/month billed yearly (€99 monthly) from 75 viewers; Enterprise €349/month billed yearly; add-ons such as extra users €10/month and HubSpot integration",
  "fromMonthlyUsd": 64
 },
 "ease": 4,
 "scalability": 5,
 "support": 4,
 "integrations": [
  "hubspot",
  "zapier"
 ],
 "benefits": [
  "Browser-based — attendees install nothing.",
  "Live, automated and on-demand webinars.",
  "European company, attractive for GDPR-minded buyers."
 ],
 "limitations": [
  "Priced in euros by viewer count.",
  "Several features are paid add-ons.",
  "Enterprise jumps to €349/month."
 ],
 "ctaLabel": "Try WebinarGeek",
 "complements": [
  "hubspot",
  "mailerlite"
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.webinargeek.com/pricing",
   "https://www.webinargeek.com/terms-and-conditions"
  ]
 }
},
"rankbolt": {
 "useCases": [
  "seo"
 ],
 "companySizes": [
  "solo",
  "small",
  "mid"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Plans on the official pricing page (prices did not render when checked)"
 },
 "ease": 5,
 "scalability": 4,
 "support": 3,
 "integrations": [
  "wordpress",
  "webflow",
  "shopify",
  "mcp"
 ],
 "benefits": [
  "Publishes directly to WordPress, Webflow and Shopify.",
  "Keyword research and writing in one flow.",
  "Tracks visibility in AI search."
 ],
 "limitations": [
  "Pricing could not be confirmed on the official page.",
  "Auto-written posts need human review.",
  "Results depend on domain authority."
 ],
 "ctaLabel": "See RankBolt Plans",
 "complements": [
  "babylovegrowth",
  "alli-ai"
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "partial",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://rankbolt.ai/",
   "https://rankbolt.ai/terms"
  ]
 }
},
"uptimerobot": {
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
  "note": "Free plan (50 monitors, 5-minute checks); Solo from $9/month billed annually ($10 monthly); Team $35/month annually ($41 monthly); Scale from $65/month annually",
  "fromMonthlyUsd": 0
 },
 "ease": 5,
 "scalability": 5,
 "support": 4,
 "integrations": [
  "slack",
  "webhook",
  "zapier",
  "pagerduty",
  "email",
  "sms"
 ],
 "benefits": [
  "Generous free plan for personal and commercial use.",
  "Status pages on paid plans.",
  "Very easy setup in minutes."
 ],
 "limitations": [
  "Free plan checks every 5 minutes only.",
  "Advanced alerting needs Team or higher.",
  "Login seats limited on lower plans."
 ],
 "ctaLabel": "Try UptimeRobot Free",
 "complements": [
  "webflow"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "verified",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://uptimerobot.com/pricing/"
  ]
 }
},
"alttext-ai": {
 "useCases": [
  "seo"
 ],
 "companySizes": [
  "solo",
  "small",
  "mid",
  "large"
 ],
 "pricing": {
  "model": "free-plan",
  "note": "25 images free; yearly credit plans from Bronze $49/yr (1,200 images) to Platinum $2,199/yr (120,000 images); monthly plans from $5/month",
  "fromMonthlyUsd": 0
 },
 "ease": 5,
 "scalability": 5,
 "support": 3,
 "integrations": [
  "wordpress",
  "shopify"
 ],
 "benefits": [
  "25 free images to try.",
  "Cheap per image at volume (2¢ or less).",
  "Improves accessibility and image SEO at once."
 ],
 "limitations": [
  "Credit-based, so large catalogues need a bigger plan.",
  "Narrow single-purpose tool.",
  "Unused-credit rules vary by plan."
 ],
 "ctaLabel": "Try AltText.ai Free",
 "complements": [
  "shopify",
  "alli-ai"
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://alttext.ai/pricing",
   "https://alttext.ai/terms"
  ]
 }
},
"seospace": {
 "useCases": [
  "seo"
 ],
 "companySizes": [
  "solo",
  "small"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Launch $19/site/month; Orbit AI $99; Supernova $499; yearly billing takes 3 months off; 14-day trial on every plan",
  "fromMonthlyUsd": 19
 },
 "ease": 5,
 "scalability": 3,
 "support": 3,
 "integrations": [
  "squarespace",
  "google-search-console",
  "google-business-profile",
  "chatgpt",
  "gemini",
  "claude",
  "perplexity"
 ],
 "benefits": [
  "Built specifically for Squarespace.",
  "Tracks AI visibility in ChatGPT, Gemini, Claude and Perplexity.",
  "14-day trial on all plans."
 ],
 "limitations": [
  "Only works with Squarespace.",
  "AI agents need Orbit AI ($99/month).",
  "Priced per site."
 ],
 "ctaLabel": "Try SEOSpace Free",
 "complements": [
  "babylovegrowth"
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "verified",
  "integrations": "verified",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.seospace.co/pricing",
   "https://www.seospace.co/terms-and-conditions"
  ]
 }
},
"authoredup": {
 "useCases": [
  "social-media"
 ],
 "companySizes": [
  "solo",
  "small"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Individual $16.63/month billed yearly ($199.50/yr); Business (3+ profiles) $37.38/month billed yearly; AI credits 200 for $15; no card for trial",
  "fromMonthlyUsd": 16.63
 },
 "ease": 5,
 "scalability": 3,
 "support": 4,
 "integrations": [
  "linkedin",
  "api",
  "mcp"
 ],
 "benefits": [
  "Purpose-built for LinkedIn writing and formatting.",
  "Analytics show which posts work.",
  "Trial with no credit card."
 ],
 "limitations": [
  "LinkedIn only.",
  "AI credits beyond the included 50 cost extra.",
  "Monthly billing costs more."
 ],
 "ctaLabel": "Try AuthoredUp Free",
 "complements": [
  "expandi",
  "socialdesk"
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://authoredup.com/pricing",
   "https://authoredup.com/terms-and-conditions"
  ]
 }
},
"eurekaa": {
 "useCases": [
  "market-research",
  "ai-general"
 ],
 "companySizes": [
  "solo",
  "small"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Researcher $14/month billed annually; Creator $16/month billed annually; Pro $44/month billed annually; month-to-month $39/month; free trial",
  "fromMonthlyUsd": 14
 },
 "ease": 4,
 "scalability": 3,
 "support": 3,
 "integrations": [],
 "benefits": [
  "Validates demand before you build a course or book.",
  "Keyword volume and competition built in.",
  "Free trial."
 ],
 "limitations": [
  "Narrow use case — digital product creators.",
  "Month-to-month is much pricier than annual.",
  "No named integrations."
 ],
 "ctaLabel": "Try Eurekaa Free",
 "complements": [
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "verified",
  "integrations": "pending",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://eurekaa.io/pricing",
   "https://eurekaa.io/tos"
  ]
 }
},
"billingnow": {
 "useCases": [
  "invoicing"
 ],
 "companySizes": [
  "solo",
  "small"
 ],
 "pricing": {
  "model": "subscription",
  "note": "One plan: $9.99/month or $99.90/year ($8.33/month); unlimited invoices and expenses; 3-day free trial, no card",
  "fromMonthlyUsd": 8.33
 },
 "ease": 5,
 "scalability": 3,
 "support": 3,
 "integrations": [],
 "benefits": [
  "One flat low price with no limits.",
  "AI assistant for invoices and expenses.",
  "SOC 2 Type II noted on the site."
 ],
 "limitations": [
  "Only a 3-day trial.",
  "No named accounting integrations.",
  "Not a full bookkeeping system."
 ],
 "ctaLabel": "Try BillingNow",
 "complements": [
  "xero"
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "verified",
  "integrations": "pending",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://billingnow.com/",
   "https://www.billingnow.com/terms"
  ]
 }
},
"socialdesk": {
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
  "note": "Starter $19/month; Team $39/month; Pro $59/month (50 social accounts); Max $99/month; 2 months free yearly; free trial",
  "fromMonthlyUsd": 19
 },
 "ease": 5,
 "scalability": 4,
 "support": 3,
 "integrations": [
  "api"
 ],
 "benefits": [
  "Scheduler, AI images and inbox in one subscription.",
  "Low entry price.",
  "API access on Team and above."
 ],
 "limitations": [
  "AI image quotas per plan.",
  "Newer brand than Buffer or Hootsuite.",
  "Supported networks should be checked for your mix."
 ],
 "ctaLabel": "Try SocialDesk Free",
 "complements": [
  "authoredup"
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://socialdesk.ai/pricing",
   "https://socialdesk.ai/terms"
  ]
 }
},
"simplybook": {
 "useCases": [
  "scheduling"
 ],
 "companySizes": [
  "solo",
  "small",
  "mid"
 ],
 "pricing": {
  "model": "free-plan",
  "note": "Free €0 (10 bookings/month); Basic €11.90/month; Standard €24.90/month; Premium €49.90/month (billed annually, 17% saving); SMS and WhatsApp credits extra",
  "fromMonthlyUsd": 0
 },
 "ease": 4,
 "scalability": 5,
 "support": 4,
 "integrations": [
  "wordpress",
  "whatsapp",
  "stripe",
  "paypal"
 ],
 "benefits": [
  "Free plan to start taking bookings.",
  "Payments, deposits and POS built in.",
  "HIPAA option on Standard and above."
 ],
 "limitations": [
  "Booking limits per plan.",
  "SMS, WhatsApp and AI voice cost extra.",
  "Many settings to configure."
 ],
 "ctaLabel": "Try SimplyBook.me Free",
 "complements": [
  "orateur",
  "truereview"
 ],
 "verification": {
  "features": "verified",
  "countries": "verified",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://simplybook.me/en/pricing",
   "https://simplybook.me/en/terms-and-conditions"
  ]
 }
},
"grape-leads": {
 "useCases": [
  "find-buyers",
  "contact-data"
 ],
 "companySizes": [
  "solo",
  "small"
 ],
 "pricing": {
  "model": "free-plan",
  "note": "Free to try; paid plans on the official site (no prices shown when checked)"
 },
 "ease": 5,
 "scalability": 2,
 "support": 3,
 "integrations": [],
 "benefits": [
  "Very specific: businesses without websites.",
  "Map-based search is simple to use.",
  "Free to try."
 ],
 "limitations": [
  "Narrow use case for web agencies.",
  "Pricing not shown publicly when checked.",
  "No CRM or outreach built in."
 ],
 "ctaLabel": "Try Grape Leads Free",
 "complements": [
  "woodpecker",
  "hunter"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "partial",
  "integrations": "pending",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://grapeleads.com/"
  ]
 }
},
"user-com": {
 "useCases": [
  "email-marketing",
  "live-chat",
  "sales-crm"
 ],
 "companySizes": [
  "small",
  "mid",
  "large"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Campaigns €69/month billed annually (1 seat); Marketing Automation Suite €199/month billed annually (2 seats); add-ons such as Sales and Customer Service €59/month each",
  "fromMonthlyUsd": 75
 },
 "ease": 3,
 "scalability": 5,
 "support": 4,
 "integrations": [],
 "benefits": [
  "Automation, chat, CRM and CDP from one vendor.",
  "European company.",
  "Free trial."
 ],
 "limitations": [
  "Higher entry price than simple email tools.",
  "Many modules are paid add-ons.",
  "Takes time to set up fully."
 ],
 "ctaLabel": "Try User.com",
 "complements": [
  "rapidmail",
  "hubspot"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "pending",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://user.com/en/pricing/"
  ]
 }
},
"reditus": {
 "useCases": [
  "referral-programs"
 ],
 "companySizes": [
  "small",
  "mid"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Tiered by ARR (Growth up to $60K ARR, next tier up to $360K ARR); see the official pricing page for current prices"
 },
 "ease": 4,
 "scalability": 4,
 "support": 5,
 "integrations": [],
 "benefits": [
  "Built for B2B SaaS rather than e-commerce.",
  "Marketplace with 28,000+ B2B SaaS affiliates.",
  "Hands-on support on plans."
 ],
 "limitations": [
  "Only relevant to SaaS companies.",
  "Pricing tiers depend on your ARR.",
  "Marketplace listing only on higher tiers."
 ],
 "ctaLabel": "See Reditus Plans",
 "complements": [
  "joiin"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "partial",
  "integrations": "pending",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.getreditus.com/pricing"
  ]
 }
},
"ahaslides": {
 "useCases": [
  "ai-presentations",
  "webinars"
 ],
 "companySizes": [
  "solo",
  "small",
  "mid",
  "large"
 ],
 "pricing": {
  "model": "free-plan",
  "note": "Free plan up to 50 participants; Essential $7.95/month billed yearly; Pro $11.15/month billed yearly; monthly billing costs more; 100% money-back guarantee",
  "fromMonthlyUsd": 0
 },
 "ease": 5,
 "scalability": 4,
 "support": 4,
 "integrations": [
  "powerpoint",
  "google-slides",
  "zoom",
  "microsoft-teams"
 ],
 "benefits": [
  "Free plan for live sessions up to 50 participants.",
  "Polls, quizzes and Q&A make sessions interactive.",
  "Money-back guarantee on paid plans."
 ],
 "limitations": [
  "Free plan caps participants at 50.",
  "Best value only on yearly billing.",
  "Not a full webinar platform on its own."
 ],
 "ctaLabel": "Try AhaSlides Free",
 "complements": [
  "webinargeek",
  "gixo"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://ahaslides.com/pricing/"
  ]
 }
},
"pixelfree-studio": {
 "useCases": [
  "website"
 ],
 "companySizes": [
  "solo",
  "small"
 ],
 "pricing": {
  "model": "subscription",
  "note": "$69.95/month or $699/year (~$58.25/month); 7-day free trial",
  "fromMonthlyUsd": 58.25
 },
 "ease": 3,
 "scalability": 3,
 "support": 3,
 "integrations": [
  "figma",
  "react",
  "angular",
  "vue"
 ],
 "benefits": [
  "Exports real front-end code from designs.",
  "Figma import built in.",
  "7-day free trial."
 ],
 "limitations": [
  "Aimed at developers rather than no-code users.",
  "Higher price than typical site builders.",
  "Generated code still needs developer review."
 ],
 "ctaLabel": "Try PixelFree Studio",
 "complements": [
  "webflow"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://pixelfreestudio.com/"
  ]
 }
},
"audiorista": {
 "useCases": [
  "website"
 ],
 "companySizes": [
  "solo",
  "small",
  "mid"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Demo $29/month; Lite $240/month with a 30-day free trial; Business from $400/month; Enterprise from $5,000/month",
  "fromMonthlyUsd": 29
 },
 "ease": 4,
 "scalability": 4,
 "support": 4,
 "integrations": [],
 "benefits": [
  "Branded iOS and Android apps without code.",
  "You keep control of subscriptions, pricing and user data.",
  "30-day free trial on Lite."
 ],
 "limitations": [
  "Real branded apps start at $240/month.",
  "Aimed at content and subscription businesses.",
  "Business and Enterprise plans need a sales call."
 ],
 "ctaLabel": "Try Audiorista Free",
 "complements": [
  "ahaslides",
  "webinargeek"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "pending",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.audiorista.com/pricing"
  ]
 }
},
"hostinger": {
 "useCases": [
  "hosting",
  "website"
 ],
 "companySizes": [
  "solo",
  "small"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Premium $2.99/month on a 48-month term ($143.52 upfront), renews at $10.99/month; Business $3.99/month; Cloud Startup $7.99/month; 30-day money-back guarantee",
  "fromMonthlyUsd": 2.99
 },
 "ease": 5,
 "scalability": 3,
 "support": 4,
 "integrations": [
  "wordpress"
 ],
 "benefits": [
  "Very low entry price with a free domain on longer plans.",
  "AI website builder and WordPress in one place.",
  "30-day money-back guarantee."
 ],
 "limitations": [
  "Lowest prices need a 48-month upfront payment.",
  "Renewal prices are much higher than the first term.",
  "Shared hosting isn't built for high-traffic apps."
 ],
 "ctaLabel": "See Hostinger Plans",
 "complements": [
  "namecheap",
  "wix"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.hostinger.com/web-hosting"
  ]
 }
},
"namecheap": {
 "useCases": [
  "hosting"
 ],
 "companySizes": [
  "solo",
  "small"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Shared hosting: Stellar $2.11/month billed yearly, Stellar Plus $2.71/month, Stellar Business $4.81/month; free trial on shared plans",
  "fromMonthlyUsd": 2.11
 },
 "ease": 5,
 "scalability": 3,
 "support": 4,
 "integrations": [
  "wordpress"
 ],
 "benefits": [
  "Cheap shared hosting with a free trial.",
  "Domains, email and hosting under one account.",
  "Free WHOIS privacy on domains."
 ],
 "limitations": [
  "Shared plans suit small sites, not heavy apps.",
  "First-year discounts; check renewal prices.",
  "Fewer managed features than premium WordPress hosts."
 ],
 "ctaLabel": "See Namecheap Plans",
 "complements": [
  "hostinger",
  "cloudways"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.namecheap.com/hosting/shared/"
  ]
 }
},
"cloudways": {
 "useCases": [
  "hosting"
 ],
 "companySizes": [
  "small",
  "mid"
 ],
 "pricing": {
  "model": "usage",
  "note": "Servers from $14/month (1GB RAM), $28/month (2GB), $54/month (4GB), $99/month (8GB), billed hourly; free trial",
  "fromMonthlyUsd": 14
 },
 "ease": 4,
 "scalability": 5,
 "support": 4,
 "integrations": [
  "wordpress",
  "woocommerce"
 ],
 "benefits": [
  "Billed hourly, so you can scale up or down any time.",
  "Unlimited websites per server.",
  "Staging, backups and caching included."
 ],
 "limitations": [
  "Costs more than shared hosting.",
  "Email hosting is not included.",
  "Some server knowledge helps."
 ],
 "ctaLabel": "Try Cloudways Free",
 "complements": [
  "kinsta",
  "shopify"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.cloudways.com/en/pricing.php"
  ]
 }
},
"kinsta": {
 "useCases": [
  "hosting"
 ],
 "companySizes": [
  "small",
  "mid",
  "large"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Business plans priced by number of sites, with the first month free on single-site plans; WP 2 from $70/month; agency plans from $340/month; Enterprise from $500/month"
 },
 "ease": 4,
 "scalability": 5,
 "support": 5,
 "integrations": [
  "wordpress"
 ],
 "benefits": [
  "Fast, fully managed WordPress hosting.",
  "Human support 24/7 in 8 languages.",
  "First month free on single-site plans."
 ],
 "limitations": [
  "More expensive than shared hosting.",
  "WordPress only.",
  "Visits and disk space are capped per plan."
 ],
 "ctaLabel": "See Kinsta Plans",
 "complements": [
  "cloudways"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "partial",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://kinsta.com/pricing/"
  ]
 }
},
"helium-10": {
 "useCases": [
  "marketplace-selling"
 ],
 "companySizes": [
  "solo",
  "small",
  "mid"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Platinum $129/month billed monthly ($0–$100K yearly sales); Diamond $359/month; Enterprise from $1,499/month billed annually; up to 20% off yearly",
  "fromMonthlyUsd": 129
 },
 "ease": 3,
 "scalability": 5,
 "support": 4,
 "integrations": [
  "amazon",
  "tiktok-shop",
  "walmart"
 ],
 "benefits": [
  "Product, keyword and competitor research in one tool.",
  "Ads, listing and profit tools for scaling brands.",
  "Training and an Amazon ads academy included."
 ],
 "limitations": [
  "Expensive for first-time sellers.",
  "Many features to learn.",
  "Best value only once you sell consistently."
 ],
 "ctaLabel": "See Helium 10 Plans",
 "complements": [
  "sellerboard",
  "shopify"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.helium10.com/pricing/"
  ]
 }
},
"sellerapp": {
 "useCases": [
  "marketplace-selling"
 ],
 "companySizes": [
  "solo",
  "small",
  "mid"
 ],
 "pricing": {
  "model": "free-plan",
  "note": "Freemium $0 (no card); Pro from $99/month; Smart Plan with automation from $149/month; custom plans",
  "fromMonthlyUsd": 0
 },
 "ease": 4,
 "scalability": 4,
 "support": 3,
 "integrations": [
  "amazon"
 ],
 "benefits": [
  "Free plan to start without a card.",
  "PPC automation on higher plans.",
  "Agency-friendly plans."
 ],
 "limitations": [
  "Advanced automation needs the Smart Plan.",
  "Mostly focused on Amazon.",
  "Pricing depends on revenue and ad spend."
 ],
 "ctaLabel": "Try SellerApp Free",
 "complements": [
  "helium-10",
  "sellerboard"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.sellerapp.com/pricing.html"
  ]
 }
},
"sellerboard": {
 "useCases": [
  "marketplace-selling",
  "multichannel-inventory"
 ],
 "companySizes": [
  "solo",
  "small",
  "mid"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Standard $15/month ($179 billed annually); Professional $23/month; Business $31/month; Enterprise $63/month; 1-month free trial, no card",
  "fromMonthlyUsd": 15
 },
 "ease": 5,
 "scalability": 4,
 "support": 4,
 "integrations": [
  "amazon"
 ],
 "benefits": [
  "Low price for accurate profit tracking.",
  "1-month free trial without a card.",
  "Inventory, repricer and refund tools included."
 ],
 "limitations": [
  "Amazon-focused.",
  "Order limits by plan.",
  "Not a product research tool."
 ],
 "ctaLabel": "Try sellerboard Free",
 "complements": [
  "helium-10",
  "sellerapp"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://sellerboard.com/en/"
  ]
 }
},
"aircall": {
 "useCases": [
  "calling",
  "virtual-numbers",
  "ai-voice"
 ],
 "companySizes": [
  "small",
  "mid",
  "large"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Essentials $30 per license/month; Professional $50 per license/month; extra numbers $6/month; AI Voice Agent from $99/month minimum",
  "fromMonthlyUsd": 30
 },
 "ease": 5,
 "scalability": 5,
 "support": 4,
 "integrations": [
  "hubspot",
  "salesforce",
  "pipedrive",
  "zendesk",
  "intercom",
  "slack"
 ],
 "benefits": [
  "250+ integrations including major CRMs and helpdesks.",
  "Local numbers in many countries.",
  "AI call summaries and voice agents."
 ],
 "limitations": [
  "Priced per license, adds up for big teams.",
  "AI features cost extra.",
  "Minimum license counts may apply."
 ],
 "ctaLabel": "Try Aircall",
 "complements": [
  "hubspot",
  "pipedrive"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://aircall.io/pricing/"
  ]
 }
},
"quo": {
 "useCases": [
  "calling",
  "virtual-numbers"
 ],
 "companySizes": [
  "solo",
  "small"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Starter $15 per user/month billed annually; Business $23; Scale $35; one number per user included; free trial",
  "fromMonthlyUsd": 15
 },
 "ease": 5,
 "scalability": 4,
 "support": 4,
 "integrations": [
  "hubspot",
  "salesforce",
  "slack"
 ],
 "benefits": [
  "Simple app on mobile and desktop.",
  "Shared numbers and inbox for teams.",
  "Free trial."
 ],
 "limitations": [
  "Numbers focus on the US and Canada.",
  "AI features on higher plans.",
  "Calls and texts use credits."
 ],
 "ctaLabel": "Try Quo Free",
 "complements": [
  "aircall",
  "hubspot"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.quo.com/pricing"
  ]
 }
},
"ringcentral": {
 "useCases": [
  "calling",
  "virtual-numbers"
 ],
 "companySizes": [
  "small",
  "mid",
  "large"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Core $20/user/month paid annually ($30 monthly); Advanced $25; Ultra $35; AI Receptionist from $39",
  "fromMonthlyUsd": 20
 },
 "ease": 4,
 "scalability": 5,
 "support": 4,
 "integrations": [
  "microsoft-teams",
  "salesforce",
  "google-workspace"
 ],
 "benefits": [
  "Phone, video and chat in one platform.",
  "Scales to large and multi-site teams.",
  "AI receptionist add-on."
 ],
 "limitations": [
  "More complex than simple phone apps.",
  "Best prices need annual billing.",
  "Add-ons raise the cost."
 ],
 "ctaLabel": "See RingCentral Plans",
 "complements": [
  "aircall"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.ringcentral.com/office/plansandpricing.html"
  ]
 }
},
"zadarma": {
 "useCases": [
  "virtual-numbers",
  "calling"
 ],
 "companySizes": [
  "solo",
  "small"
 ],
 "pricing": {
  "model": "usage",
  "note": "Free sign-up; numbers and calls priced per country on the official tariff pages"
 },
 "ease": 4,
 "scalability": 4,
 "support": 3,
 "integrations": [],
 "benefits": [
  "No hardware needed.",
  "Virtual numbers and PBX in one account.",
  "Free to start."
 ],
 "limitations": [
  "Prices vary by country and number type.",
  "Interface less polished than US competitors.",
  "Pricing pages need careful checking."
 ],
 "ctaLabel": "Try Zadarma Free",
 "complements": [
  "quo",
  "aircall"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "partial",
  "integrations": "pending",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://zadarma.com/en/"
  ]
 }
},
"northwest-registered-agent": {
 "useCases": [
  "registered-agent",
  "virtual-address"
 ],
 "companySizes": [
  "solo",
  "small",
  "mid"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Registered agent service $125 per year per state ($100/year per state for five or more states); no hidden or per-document fees",
  "fromMonthlyUsd": 10.42
 },
 "ease": 5,
 "scalability": 4,
 "support": 5,
 "integrations": [],
 "benefits": [
  "Flat $125 a year with no per-document fees.",
  "Free mail scanning and use of their address for privacy.",
  "Covers all US states."
 ],
 "limitations": [
  "Registered agent and formation only; no banking or tax.",
  "State filing fees are extra.",
  "US companies only."
 ],
 "ctaLabel": "See Northwest Plans",
 "complements": [
  "doola",
  "mercury"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.northwestregisteredagent.com/registered-agent"
  ]
 }
},
"ipostal1": {
 "useCases": [
  "virtual-address"
 ],
 "companySizes": [
  "solo",
  "small"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Virtual Mailing Address from $9.99/month; Virtual Business Address from $14.99/month; Virtual Office (with phone and fax) from $39.99/month; prices vary by location",
  "fromMonthlyUsd": 9.99
 },
 "ease": 5,
 "scalability": 4,
 "support": 4,
 "integrations": [],
 "benefits": [
  "Real street addresses, not P.O. boxes.",
  "4,250+ locations to choose from.",
  "Mail scanned and managed in an app."
 ],
 "limitations": [
  "Price depends on the location you pick.",
  "Notarised USPS form needed to start.",
  "Forwarding and shipping cost extra."
 ],
 "ctaLabel": "See iPostal1 Plans",
 "complements": [
  "northwest-registered-agent",
  "mercury"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://ipostal1.com/"
  ]
 }
},
"anytime-mailbox": {
 "useCases": [
  "virtual-address"
 ],
 "companySizes": [
  "solo",
  "small"
 ],
 "pricing": {
  "model": "subscription",
  "note": "Plans from $9.99/month on average; cheapest addresses from $4.99/month; premium locations up to $50/month",
  "fromMonthlyUsd": 9.99
 },
 "ease": 5,
 "scalability": 4,
 "support": 3,
 "integrations": [],
 "benefits": [
  "Wide choice of 2,500+ locations.",
  "Low entry price.",
  "Scan, forward, shred and deposit checks."
 ],
 "limitations": [
  "Each location is run by an independent operator, so service varies.",
  "Prestige addresses cost much more.",
  "Extra fees for scans and forwarding beyond plan limits."
 ],
 "ctaLabel": "Find an Anytime Mailbox Address",
 "complements": [
  "ipostal1"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.anytimemailbox.com/"
  ]
 }
},
"hoxton-mix": {
 "useCases": [
  "virtual-address",
  "uk-ltd"
 ],
 "companySizes": [
  "solo",
  "small"
 ],
 "pricing": {
  "model": "subscription",
  "note": "London Virtual Office under £21/month + VAT billed yearly, or £24.99/month + VAT billed monthly",
  "fromMonthlyUsd": 26
 },
 "ease": 5,
 "scalability": 3,
 "support": 4,
 "integrations": [
  "tide"
 ],
 "benefits": [
  "Prestigious London address for your UK company.",
  "Can be used as your registered office.",
  "Partner offers such as a Tide business account."
 ],
 "limitations": [
  "UK only.",
  "Prices exclude VAT.",
  "Mail forwarding may cost extra."
 ],
 "ctaLabel": "See Hoxton Mix Plans",
 "complements": [
  "1st-formations",
  "rapid-formations"
 ],
 "verification": {
  "features": "verified",
  "countries": "partial",
  "pricing": "verified",
  "integrations": "partial",
  "checkedAt": "2026-12-19",
  "sources": [
   "https://www.hoxtonmix.com/"
  ]
 }
},
 "lemlist": {
  "useCases": [
   "email-outreach",
   "email-deliverability",
   "contact-data",
   "social-dm"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 55,
   "note": "Email $69/month or $55/month billed yearly (unlimited users and senders, 50,000 emails/month); Multichannel $109 or $87/user/month yearly (LinkedIn and SMS automation); Enterprise custom. 14-day free trial"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "hubspot",
   "salesforce",
   "pipedrive",
   "zapier",
   "make",
   "clay"
  ],
  "benefits": [
   "Email plan includes unlimited users and senders plus lemwarm warm-up.",
   "Multichannel plan adds LinkedIn, SMS and calls in the same sequence.",
   "Built-in 650M+ lead database with email and phone finder."
  ],
  "limitations": [
   "Multichannel is priced per user ($109/user/month billed monthly).",
   "WhatsApp automation and power dialers are paid add-ons.",
   "Lead enrichment and intent signals are extra credit add-ons."
  ],
  "ctaLabel": "Try lemlist Free",
  "complements": [
   "hubspot",
   "pipedrive",
   "warmupinbox"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.lemlist.com/pricing",
    "https://www.lemlist.com/integrations"
   ]
  }
 },
 "instantly": {
  "useCases": [
   "email-outreach",
   "email-deliverability",
   "contact-data"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 47,
   "note": "Outreach Growth $47/month (5,000 emails, 1,000 contacts, unlimited accounts and warm-up); Hypergrowth $107/month (125,000 emails); Light Speed $358/month (500,000 emails, dedicated IPs). Lead credits sold separately from $47/month"
  },
  "ease": 5,
  "scalability": 5,
  "support": 3,
  "integrations": [
   "highlevel",
   "zoho crm",
   "zendesk",
   "zerobounce",
   "rb2b",
   "bettercontact"
  ],
  "benefits": [
   "Unlimited email accounts and warm-up on every Outreach plan.",
   "Light Speed adds dedicated IP pools (SISR).",
   "Unified inbox, A/Z testing, API and webhooks included."
  ],
  "limitations": [
   "The lead database needs a separate credits subscription (from $47/month).",
   "Growth caps at 5,000 emails and 1,000 contacts per month.",
   "Built-in CRM and premium support start at Hypergrowth ($107/month)."
  ],
  "ctaLabel": "Start Instantly Free",
  "complements": [
   "emaillistverify",
   "apollo",
   "pipedrive"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://instantly.ai/terms",
    "https://instantly.ai/pricing",
    "https://instantly.ai/integrations"
   ]
  }
 },
 "smartlead": {
  "useCases": [
   "email-outreach",
   "email-deliverability"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 39,
   "note": "Base $39/month (6,000 sends, 2,000 contacts); Pro $94/month; Unlimited Smart $174/month; Unlimited Prime $379/month. Annual billing saves 17%. Free trial, no card; white-label $29/month per client workspace"
  },
  "ease": 4,
  "scalability": 5,
  "support": 3,
  "integrations": [
   "hubspot",
   "salesforce",
   "pipedrive",
   "clay",
   "attio",
   "zoho crm"
  ],
  "benefits": [
   "Unlimited email accounts on every plan with automatic rotation.",
   "Agency features: client workspaces from Pro and a white-label add-on.",
   "Monthly or annual plans and a free trial with no card."
  ],
  "limitations": [
   "Base caps at 2,000 contacts and 6,000 sends per month.",
   "Deliverability testing and dedicated servers cost extra.",
   "White-label costs $29/month per client workspace."
  ],
  "ctaLabel": "Try Smartlead Free",
  "complements": [
   "emaillistverify",
   "apollo",
   "hubspot"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.smartlead.ai/new-terms-and-conditions",
    "https://www.smartlead.ai/pricing",
    "https://www.smartlead.ai/integrations"
   ]
  }
 },
 "hubstaff": {
  "useCases": [
   "time-tracking",
   "project-management",
   "payroll",
   "scheduling"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 4.99,
   "note": "Starter $4.99/seat/month billed annually ($7 monthly); Grow $7.50 ($9); Team $10 ($12); Enterprise $25/seat. Minimum 2 paid seats; free plan for 1 seat. 14-day free trial, no card"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "asana",
   "jira",
   "quickbooks",
   "paypal",
   "gusto",
   "zapier"
  ],
  "benefits": [
   "Built-in team payments through PayPal, Payoneer, Wise and Bitwage.",
   "30+ native integrations, an API and Zapier.",
   "Enterprise plan includes SSO, SCIM and SOC 2 Type II."
  ],
  "limitations": [
   "Starter caps screenshots and app/URL tracking at 500 per seat per month.",
   "Owners and managers count as paid seats.",
   "Screenshots and app/URL monitoring need employee notice or consent and a local-law check."
  ],
  "ctaLabel": "Try Hubstaff Free",
  "complements": [
   "clickup",
   "deel",
   "payoneer"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://support.hubstaff.com/countries-where-hubstaff-is-not-supported/",
    "https://hubstaff.com/hubstaff-pricing-guide",
    "https://support.hubstaff.com/new-pricing-and-plans/",
    "https://hubstaff.com/integrations"
   ]
  }
 },
 "time-doctor": {
  "useCases": [
   "time-tracking",
   "payroll",
   "project-management"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 12,
   "note": "One plan: $12/user/month billed annually or $14 billed monthly. Data & Security add-on $3/user/month (15-user minimum). 14-day free trial, no card"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "asana",
   "jira",
   "clickup",
   "gusto",
   "bamboohr",
   "salesforce"
  ],
  "benefits": [
   "Every feature in one plan, no tiers to compare.",
   "Detects mouse jigglers and auto-clickers and can blur screenshots.",
   "60+ integrations, with live chat and email support on every account."
  ],
  "limitations": [
   "No free plan; managers and admins count as billed users.",
   "SSO, API and data history beyond 6 months need a paid add-on with a 15-user minimum.",
   "Screen recording and screenshots need employee consent and a local-law check."
  ],
  "ctaLabel": "Try Time Doctor Free",
  "complements": [
   "clickup",
   "deel",
   "monday"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.timedoctor.com/terms-of-service",
    "https://www.timedoctor.com/pricing",
    "https://www.timedoctor.com/integrations"
   ]
  }
 },
 "activtrak": {
  "useCases": [
   "time-tracking"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 10,
   "note": "Free for up to 3 workers; Work Activity Tracking $10/worker/month; Workforce Management $15; Productivity Optimization $17; Workflow $21, all billed annually. 14-day free trial"
  },
  "ease": 3,
  "scalability": 5,
  "support": 3,
  "integrations": [
   "google calendar",
   "microsoft outlook",
   "microsoft teams",
   "slack",
   "workday",
   "power bi"
  ],
  "benefits": [
   "Free plan for up to 3 workers.",
   "Detects mouse jigglers, false activity and USB file transfers.",
   "Calendar and HRIS sync plus BI templates for Power BI, Tableau and Looker Studio."
  ],
  "limitations": [
   "Annual contracts only, no monthly billing.",
   "Screenshots and full URLs need the Screen Details add-on.",
   "Monitoring needs employee consent and a local-law check."
  ],
  "ctaLabel": "Start ActivTrak Free",
  "complements": [
   "clickup",
   "deel",
   "monday"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.activtrak.com/msa-agreement/",
    "https://www.activtrak.com/pricing/",
    "https://www.activtrak.com/product/integrations/"
   ]
  }
 },
 "desktime": {
  "useCases": [
   "time-tracking",
   "scheduling"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 6.42,
   "note": "Pro $6.42/user/month billed annually ($7 monthly); Premium $9.17/user/month billed annually; Enterprise custom for 200+ users. Excl. VAT. 14-day free trial, no card"
  },
  "ease": 5,
  "scalability": 3,
  "support": 3,
  "integrations": [
   "google calendar",
   "outlook",
   "jira",
   "asana",
   "trello",
   "zapier"
  ],
  "benefits": [
   "Low entry price from $6.42 per user per month billed annually.",
   "Fully automatic tracking with idle-time detection and private time.",
   "Premium adds screenshots, AI summaries, shift scheduling and an absence calendar."
  ],
  "limitations": [
   "Screenshots, API and project-tool integrations need Premium.",
   "Account manager and training only on Enterprise (200+ users).",
   "Screenshots and document tracking need employee consent and a local-law check."
  ],
  "ctaLabel": "Try DeskTime Free",
  "complements": [
   "clickup",
   "monday"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://desktime.com/pricing"
   ]
  }
 },
 "weglot": {
  "useCases": [
   "localization",
   "website",
   "ecommerce-sync"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 17,
   "note": "Free €0 (2,000 words, 1 language); Starter €15/month; Business €29/month; Pro €79/month; Advanced €299/month; Extended €699/month, billed in EUR excl. VAT. Annual billing gives 2 months free. 14-day free trial, no card"
  },
  "ease": 5,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "wordpress",
   "shopify",
   "webflow",
   "wix",
   "squarespace",
   "woocommerce"
  ],
  "benefits": [
   "Native connections to 70+ platforms, plus a JavaScript snippet for any website.",
   "Multilingual SEO: subdomain or subdirectory URLs, language redirection and translated URLs (Pro and up).",
   "Free plan, and every plan is free for 14 days with no card."
  ],
  "limitations": [
   "Word quotas are fixed totals across all languages; translation stops past the limit unless you upgrade.",
   "Billed in EUR, VAT not included.",
   "Translated URLs need Pro (€79/month); translation memory needs Extended (€699/month)."
  ],
  "ctaLabel": "Try Weglot Free",
  "complements": [
   "webflow",
   "shopify",
   "wix"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.weglot.com/pricing",
    "https://www.weglot.com/integrations"
   ]
  }
 },
 "wpml": {
  "useCases": [
   "localization",
   "website",
   "ecommerce-sync"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "note": "Yearly in EUR: Multilingual Blog €39 (1 site, no WooCommerce); Multilingual CMS €99 (3 sites, all features, 15,000 free AI words per site); Multilingual Agency €199 (unlimited sites). 30-day money-back guarantee, no free plan"
  },
  "ease": 3,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "wordpress",
   "woocommerce",
   "elementor",
   "gutenberg",
   "deepl",
   "google translate"
  ],
  "benefits": [
   "Translates WooCommerce fully: products, checkout and emails, with multiple currencies.",
   "Unlimited sites on the €199/year Agency plan.",
   "24/7 support in 14 languages and a 30-day refund guarantee."
  ],
  "limitations": [
   "WordPress only.",
   "The €39 Blog plan has no WooCommerce, page-builder or string translation.",
   "Yearly licence; without renewal you get no updates."
  ],
  "ctaLabel": "Get WPML",
  "complements": [
   "wix",
   "shopify"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://wpml.org/purchase/",
    "https://wpml.org/"
   ]
  }
 },
 "localize": {
  "useCases": [
   "localization",
   "website"
  ],
  "companySizes": [
   "mid",
   "large"
  ],
  "pricing": {
   "model": "quote",
   "note": "Custom plans; pricing starts at $25,000 per year. Professional human translation billed separately. 14-day trial of all features"
  },
  "ease": 4,
  "scalability": 5,
  "support": 5,
  "integrations": [
   "wordpress",
   "shopify",
   "hubspot",
   "salesforce",
   "github",
   "react"
  ],
  "benefits": [
   "One JavaScript tag with automatic content detection, no file workflow.",
   "SOC 2 Type II, HIPAA, SAML SSO and GDPR compliance.",
   "Covers websites, web apps and help docs in 115+ languages."
  ],
  "limitations": [
   "Starts at $25,000 per year, too much for small sites.",
   "No self-serve plans; you need a sales quote.",
   "Professional human translation costs extra."
  ],
  "ctaLabel": "Request a Localize Demo",
  "complements": [
   "webflow",
   "hubspot"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://localizejs.com/pricing",
    "https://localizejs.com/integrations"
   ]
  }
 },
 "ramp": {
  "useCases": [
   "corporate-cards",
   "receipts",
   "bookkeeping",
   "invoicing"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 0,
   "note": "Free plan ($0/user/month); Plus from $15/user/month plus a platform fee (20% off with annual billing); Enterprise custom"
  },
  "ease": 5,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "quickbooks",
   "xero",
   "netsuite",
   "sage-intacct",
   "slack",
   "workday",
   "acumatica"
  ],
  "benefits": [
   "The free plan includes unlimited physical and virtual cards, card controls, bill pay and QuickBooks Online / Xero sync.",
   "Receipts are collected and matched automatically, and staff can complete expenses by SMS or Slack.",
   "No personal guarantee is required; limits are based on the company's cash, cash flow and revenue.",
   "Owners without an SSN can apply with a foreign passport and proof of address."
  ],
  "limitations": [
   "Only companies registered in the US (corporation, LLC or LP) with most operations and spend in the US and a physical US address can apply; registered-agent or virtual addresses are not accepted.",
   "A US EIN is mandatory, and the 30-day-repayment card needs USD 25,000 in a linked bank account.",
   "NetSuite, Sage Intacct, multi-entity and advanced approval rules need the paid Plus plan."
  ],
  "ctaLabel": "Get Ramp Free",
  "complements": [
   "doola",
   "mercury",
   "quickbooks"
  ],
  "notForCompaniesIn": [
   "TR",
   "UK",
   "EU",
   "DE",
   "AE"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://ramp.com/pricing",
    "https://support.ramp.com/applying-and-signing-up-for-ramp-us-based/",
    "https://support.ramp.com/get-started-with-ramp/apply-to-ramp/",
    "https://ramp.com/accounting-partnerships",
    "https://support.ramp.com/understanding-ramps-partner-tiers/",
    "https://support.ramp.com/customer-referrals/"
   ]
  }
 },
 "brex": {
  "useCases": [
   "corporate-cards",
   "business-account",
   "multi-currency",
   "receipts",
   "bookkeeping"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 0,
   "note": "Essentials $0/user/month; Premium $12/user/month; Enterprise custom"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "quickbooks",
   "xero",
   "netsuite",
   "sage-intacct",
   "slack",
   "zapier",
   "gusto",
   "navan"
  ],
  "benefits": [
   "The free Essentials plan includes global cards, bill pay, reimbursements, accounting integrations and local-currency wires.",
   "Cards are accepted in 210+ countries, and local-currency cards and billing are available in 50+ countries.",
   "Paid plans add multi-entity support for US and international subsidiaries, VAT documentation and live budgets.",
   "Syncs directly with QuickBooks Online, Xero, NetSuite and Sage Intacct."
  ],
  "limitations": [
   "Only companies organised and registered in the US with a US EIN, US operations and a US physical address can open an account; foreign companies can only be added as subsidiaries.",
   "Brex focuses on funded startups or companies with more than $500,000 annual revenue; the monthly-payment card needs at least $50,000 cash for startups.",
   "Sole proprietors and unincorporated businesses are not accepted."
  ],
  "ctaLabel": "Get Brex Free",
  "complements": [
   "doola",
   "quickbooks",
   "navan"
  ],
  "notForCompaniesIn": [
   "TR",
   "UK",
   "EU",
   "DE",
   "AE"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.brex.com/pricing",
    "https://www.brex.com/support/brex-account-requirements",
    "https://www.brex.com/legal/platform-agreement",
    "https://www.brex.com/legal/commonly-asked-questions",
    "https://www.brex.com/product/integrations",
    "https://www.brex.com/support/brex-erp-integrations",
    "https://www.brex.com/legal/brex-referrals-program",
    "https://www.brex.com/brex-referrals",
    "https://www.brex.com/partners/accounting"
   ]
  }
 },
 "pleo": {
  "useCases": [
   "corporate-cards",
   "receipts",
   "bookkeeping",
   "invoicing"
  ],
  "companySizes": [
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "note": "From £8/user/month (Start, monthly billing, max 1 admin); Build £14 and Optimise £18/user/month billed yearly (3 users min)"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "xero",
   "quickbooks",
   "datev",
   "e-conomic",
   "personio",
   "hibob",
   "bamboohr",
   "gmail"
  ],
  "benefits": [
   "Physical and virtual Mastercard cards for staff, with Apple Pay and Google Pay.",
   "Fetch finds receipts in Gmail, Outlook or Microsoft 365 and matches them to card expenses.",
   "Invoice OCR, vendor cards for subscriptions and recurring-vendor tracking on the same platform.",
   "Direct integrations with 20+ accounting systems including Xero, QuickBooks, DATEV and e-conomic."
  ],
  "limitations": [
   "Only companies registered in the UK, supported EU/EEA countries or the US can sign up; Turkish and UAE companies are not supported.",
   "Reimbursements, approval workflows and receipt OCR are not in the entry Start plan; budgets and HRIS sync need Optimise.",
   "FX fees apply on foreign-currency card and invoice payments (1.49%-2.00% depending on plan)."
  ],
  "ctaLabel": "See Pleo Pricing",
  "complements": [
   "xero",
   "wise-business",
   "quickbooks"
  ],
  "notForCompaniesIn": [
   "TR",
   "AE"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.pleo.io/en/pricing",
    "https://www.pleo.io/en/faq",
    "https://www.pleo.io/legal-documents/pleo-master-service-agreement-eea-eu.pdf",
    "https://www.pleo.io/us",
    "https://help.pleo.io/en/support/solutions/articles/103000284660-transfer-funds-to-your-account",
    "https://help.pleo.io/en/support/solutions/articles/103000272757-find-my-limits",
    "https://help.pleo.io/en/support/solutions/articles/103000269280-earn-rewards-with-our-pleo-referral-program",
    "https://www.pleo.io/en/partnerships"
   ]
  }
 },
 "payhawk": {
  "useCases": [
   "corporate-cards",
   "receipts",
   "bookkeeping",
   "multi-currency",
   "invoicing"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 449,
   "note": "From $449/month (Financial Controller Agent); Travel Agent from $299/month; final pricing tailored, no implementation fee"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "netsuite",
   "xero",
   "quickbooks",
   "datev",
   "sage-intacct",
   "slack",
   "pennylane",
   "exact-online"
  ],
  "benefits": [
   "AI agents chase missing receipts, code expenses, retrieve supplier invoices and prepare month-end close.",
   "Visa debit and credit cards, with company accounts and cards in EUR, GBP, USD, RON, PLN, DKK and CHF.",
   "Existing Amex, Visa and Mastercard cards can be linked and managed alongside Payhawk cards.",
   "Native integrations with NetSuite, SAP S/4HANA, Xero, QuickBooks and DATEV, plus multi-entity support."
  ],
  "limitations": [
   "Cards and payment services are only for businesses registered in the UK, US, EU/EEA or EFTA; Turkish and UAE companies can only use the software-only version.",
   "Credit cards are currently available for UK and US entities only.",
   "Pricing starts at $449/month, which is steep for very small teams."
  ],
  "ctaLabel": "See Payhawk Pricing",
  "complements": [
   "xero",
   "quickbooks",
   "wise-business"
  ],
  "notForCompaniesIn": [
   "TR",
   "AE"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://payhawk.com/pricing",
    "https://payhawk.com/help/faq-on-payhawk-and-its-spend-management-solution",
    "https://payhawk.com/supported-countries",
    "https://payhawk.com/why-payhawk",
    "https://payhawk.com/help/payhawk-s-spend-management-and-finance-orchestration-solution",
    "https://payhawk.com/integrations",
    "https://payhawk.com/help/payhawk-s-referral-program",
    "https://payhawk.com/terms-referral-program",
    "https://payhawk.com/partner-program"
   ]
  }
 },
 "spendesk": {
  "useCases": [
   "corporate-cards",
   "receipts",
   "bookkeeping",
   "invoicing",
   "multi-currency"
  ],
  "companySizes": [
   "mid",
   "large"
  ],
  "pricing": {
   "model": "quote",
   "note": "Custom quote: fixed monthly platform fee plus per-transaction fees; unlimited users and free cards"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "xero",
   "quickbooks",
   "datev",
   "netsuite",
   "slack"
  ],
  "benefits": [
   "Unlimited physical, single-use, recurring and multi-use virtual cards, with no fee per card or per active user.",
   "OCR reads receipt data, matches receipts to spend and sends automatic reminders.",
   "Integrates with Xero, QuickBooks, DATEV and more, and connects to Slack and AI assistants via MCP.",
   "Multi-entity workflows let you run EUR, GBP and USD subsidiaries from one account."
  ],
  "limitations": [
   "Payment services (cards, accounts) are only available to companies registered in the EEA, UK or US; Turkish and UAE entities can only use it without payment features as subsidiaries.",
   "No public price list: you must book a demo for a quote.",
   "Procurement, accounts payable, advanced workflows and HR/ERP integrations are paid add-ons."
  ],
  "ctaLabel": "Get a Spendesk Quote",
  "complements": [
   "xero",
   "quickbooks",
   "wise-business"
  ],
  "notForCompaniesIn": [
   "TR",
   "AE"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "partial",
   "integrations": "partial",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.spendesk.com/en/pricing/",
    "https://www.spendesk.com/faq/",
    "https://www.spendesk.com/legals/terms/customers/",
    "https://helpcenter.spendesk.com/en/articles/8717417-faq-our-kyc-process",
    "https://helpcenter.spendesk.com/en/articles/3994794-open-a-spendesk-account",
    "https://www.spendesk.com/referral-program/",
    "https://www.spendesk.com/partners/"
   ]
  }
 },
 "avalara": {
  "useCases": [
   "vat-tax",
   "compliance",
   "ecommerce-sync",
   "invoicing"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 69,
   "note": "From $69 per state/month (Core Compliance + SST, US sales tax) or $79 per state/month (Core Compliance; $799 per state/year, 3-state minimum); VAT/global and Custom plans by quote"
  },
  "ease": 3,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "shopify",
   "quickbooks",
   "xero",
   "woocommerce",
   "amazon",
   "stripe",
   "salesforce",
   "netsuite"
  ],
  "benefits": [
   "Calculates tax in real time across 12,000+ US jurisdictions, plus VAT and cross-border tax in 190+ countries.",
   "Core plans bundle calculation, nexus tracking, exemption certificates and automated filing with no per-return fees.",
   "Qualifying remote sellers (including non-US businesses) can get state-funded compliance in up to 25 SST states.",
   "1,400+ signed partner integrations, including Shopify, QuickBooks, Xero, Amazon, Stripe and NetSuite."
  ],
  "limitations": [
   "Published per-state pricing covers US sales tax only; VAT, e-invoicing and multi-entity needs go to a Custom quote.",
   "Core Compliance needs at least three states per filing entity and caps volume at 200,000 US transactions.",
   "The Core plans only support a fixed list of prebuilt integrations; other systems need the Custom plan."
  ],
  "ctaLabel": "See Avalara Pricing",
  "complements": [
   "shopify",
   "quickbooks",
   "xero"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.avalara.com/us/en/products/calculations.html",
    "https://www.avalara.com/us/en/products/pricing.html",
    "https://www.avalara.com/us/en/blog/avalara-select-sales-tax-pricing-small-businesses.html",
    "https://www.avalara.com/us/en/products/integrations.html",
    "https://www.avalara.com/us/en/products/integrations/shopify.html",
    "https://www.avalara.com/us/en/products/integrations/quickbooks/quickbooks-online.html",
    "https://www.avalara.com/us/en/products/integrations/xero.html",
    "https://www.avalara.com/us/en/products/integrations/salesforce.html",
    "https://knowledge.avalara.com/category/connect-your-applicaton",
    "https://www.avalara.com/us/en/partners/partner-programs.html",
    "https://www.avalara.com/partner/en/deal.html"
   ]
  }
 },
 "quaderno": {
  "useCases": [
   "vat-tax",
   "invoicing",
   "receipts",
   "ecommerce-sync",
   "compliance"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 24,
   "note": "From $24/month (Hobby, billed annually; $29 monthly); 7-day free trial"
  },
  "ease": 5,
  "scalability": 3,
  "support": 4,
  "integrations": [
   "stripe",
   "paypal",
   "shopify",
   "woocommerce",
   "amazon",
   "square",
   "braintree",
   "gocardless"
  ],
  "benefits": [
   "Calculates the right sales tax, VAT or GST on every sale, wherever the customer is.",
   "Sends branded, localized tax-compliant invoices automatically each time you get paid.",
   "Alerts you when you approach a tax threshold, and can register and file returns for you.",
   "Connects to Stripe, PayPal, Shopify, WooCommerce, Amazon FBA and course platforms like Kajabi and Teachable."
  ],
  "limitations": [
   "The Hobby plan covers 1 user, 1 jurisdiction, 1 integration and 25 transactions a month.",
   "Plans are capped by transaction count; going over repeatedly moves you to the next tier automatically.",
   "Tax registration and return filing for you are a separate service you book with their team."
  ],
  "ctaLabel": "Start Free Trial",
  "complements": [
   "shopify",
   "xero"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.quaderno.io/pricing",
    "https://support.quaderno.io/article/492-plans-pricing",
    "https://www.quaderno.io/integrations",
    "https://www.quaderno.io/affiliates",
    "https://quaderno.io/legal/terms/"
   ]
  }
 },
 "anrok": {
  "useCases": [
   "vat-tax",
   "compliance",
   "invoicing",
   "ecommerce-sync"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 100,
   "note": "From $100 per market/month (Starter); Custom plan quoted on markets and volume"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "stripe",
   "shopify",
   "quickbooks",
   "netsuite",
   "salesforce",
   "chargebee",
   "recurly",
   "woocommerce"
  ],
  "benefits": [
   "One platform covers monitoring, registration, calculation, filing, remittance and reconciliation.",
   "Alerts you before you cross a registration threshold in the US or abroad.",
   "Validates customer VAT IDs in real time and supports e-invoicing in each country's format.",
   "Anrok Atlas AI lets you ask questions about your tax data, and an MCP server connects your own AI tools."
  ],
  "limitations": [
   "Pricing is per market, so costs rise with every state or country you register in.",
   "E-invoicing, multi-entity and priority support are only on the Custom (quoted) plan.",
   "Starter sellers with high transaction volumes may pay additional fees."
  ],
  "ctaLabel": "See Anrok Pricing",
  "complements": [
   "shopify",
   "quickbooks"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.anrok.com/",
    "https://www.anrok.com/pricing",
    "https://www.anrok.com/integrations",
    "https://www.anrok.com/partners/ecommerce-agency-partner-program",
    "https://www.anrok.com/partners/advisory"
   ]
  }
 },
 "fonoa": {
  "useCases": [
   "vat-tax",
   "invoicing",
   "compliance"
  ],
  "companySizes": [
   "mid",
   "large"
  ],
  "pricing": {
   "model": "quote",
   "note": "Custom quote based on volume and countries"
  },
  "ease": 2,
  "scalability": 5,
  "support": 4,
  "integrations": [],
  "benefits": [
   "Checks customer tax IDs and business details against official sources.",
   "One tax engine and API covers VAT, GST and US sales tax across 190+ jurisdictions.",
   "Creates, sends and reports e-invoices to meet local requirements, and prepares returns globally.",
   "Modular: use one product or all, through one integration, with sandbox access usually within 48 hours."
  ],
  "limitations": [
   "No published prices; you need to talk to sales for a quote.",
   "Built for enterprise tax teams and developers, so it is heavy for small sellers.",
   "Integration is mainly via API; specific prebuilt connectors are not listed publicly."
  ],
  "ctaLabel": "Book a Fonoa Demo",
  "complements": [],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.fonoa.com/",
    "https://www.fonoa.com/solutions/tax-engine",
    "https://www.fonoa.com/resources/partner-program",
    "https://www.fonoa.com/solutions/partners"
   ]
  }
 },
 "rippling": {
  "useCases": [
   "payroll",
   "eor",
   "contractors",
   "compliance"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 8,
   "note": "From $8 per employee/month plus a monthly base fee; modular, custom quote"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "quickbooks",
   "xero",
   "netsuite",
   "sage",
   "slack",
   "zendesk"
  ],
  "benefits": [
   "Payroll, HR, benefits and IT share one employee record, so changes flow into payroll automatically.",
   "Hire employees through its own EOR in 115 countries and pay contractors in 185+ countries and 50+ currencies.",
   "Off-cycle pay runs are free and payroll syncs to QuickBooks Online, Xero, Sage Intacct and NetSuite.",
   "Rippling AI can answer workforce questions and build reports from a simple prompt."
  ],
  "limitations": [
   "Pricing is modular and quote-based; the $8 starting price excludes a monthly base fee and add-ons.",
   "Native global payroll runs in a limited set of countries; filings are submitted only in specific markets.",
   "The 6-month free startup offer is only for eligible US VC-backed startups."
  ],
  "ctaLabel": "Get Rippling Pricing",
  "complements": [
   "quickbooks",
   "xero"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.rippling.com/pricing",
    "https://www.rippling.com/products/global/global-payroll-and-hiring",
    "https://www.rippling.com/en-GB/products/payroll/global-payroll",
    "https://www.rippling.com/integrations",
    "https://www.rippling.com/partners",
    "https://market.partnerstack.com/program/rippling"
   ]
  }
 },
 "bamboohr": {
  "useCases": [
   "payroll",
   "recruiting",
   "compliance"
  ],
  "companySizes": [
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 10,
   "note": "From $10 per employee/month (Core); Pro $17, Elite $25; payroll and benefits are US-only add-ons"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "slack",
   "xero",
   "remote",
   "deel",
   "greenhouse",
   "indeed",
   "checkr",
   "google"
  ],
  "benefits": [
   "Simple per-employee pricing with published plans and automatic volume discounts.",
   "Hiring, onboarding, time off, reporting and an AI assistant are included from the Core plan.",
   "US payroll add-on covers direct deposit and federal and state tax filing using the same HR data.",
   "Hire abroad through the built-in EOR powered by Remote (90+ countries) and sync UK payroll to Xero."
  ],
  "limitations": [
   "Native payroll and benefits administration are for US employees only.",
   "Outside the US, payroll needs a partner (e.g. Xero in UK/AU/NZ) or Remote's EOR, managed in another platform.",
   "Performance management, compensation tools and benchmarks require the higher Pro or Elite plans."
  ],
  "ctaLabel": "Get BambooHR Pricing",
  "complements": [
   "remote",
   "xero"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.bamboohr.com/pricing/",
    "https://www.bamboohr.com/faq",
    "https://www.bamboohr.com/platform/global-employment/",
    "https://www.bamboohr.com/platform/global-employment/local-payroll",
    "https://www.bamboohr.com/uk/pricing",
    "https://marketplace.bamboohr.com/",
    "https://www.bamboohr.com/partner-programs/referral-program",
    "https://partners.bamboohr.com/incentives/"
   ]
  }
 },
 "personio": {
  "useCases": [
   "payroll",
   "recruiting"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "quote",
   "note": "Custom quote (Core, Core Pro, Core Enterprise); one-time setup fee; 12-month minimum on yearly plans"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "slack",
   "microsoft-teams",
   "google-calendar",
   "zapier",
   "xero",
   "okta"
  ],
  "benefits": [
   "Every plan includes employee profiles, time tracking, absence management, workflows and preliminary payroll exports.",
   "Native, ITSG-certified payroll for German companies runs inside the same system as HR.",
   "200+ integrations, including Slack, Microsoft Teams, Zapier and a Xero payroll integration.",
   "Add-on apps cover recruiting, performance, expenses, cards, benefits and Employer of Record."
  ],
  "limitations": [
   "No public prices; you need a demo to get a quote, plus a one-time setup fee.",
   "Native Personio Payroll is only available in Germany; UK/Ireland managed payroll (Phase 3) is for select customers.",
   "Built for companies with 10+ employees, so it is less suited to solo founders."
  ],
  "ctaLabel": "Book a Personio Demo",
  "complements": [
   "xero"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "partial",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.personio.com/pricing/",
    "https://www.personio.com/product/personio-payroll/",
    "https://www.personio.com/product/phase3/",
    "https://www.personio.com/payroll-solutions/",
    "https://www.personio.com/partner/",
    "https://www.personio.com/en-ie/partner/consultants/",
    "https://support.personio.de/hc/en-us/articles/360011430518-First-steps-towards-a-product-partnership-with-Personio"
   ]
  }
 },
 "hibob": {
  "useCases": [
   "payroll"
  ],
  "companySizes": [
   "mid",
   "large"
  ],
  "pricing": {
   "model": "quote",
   "note": "Custom quote, priced per employee; every plan includes Core HR"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "slack",
   "microsoft-teams",
   "netsuite",
   "adp",
   "deputy",
   "workato"
  ],
  "benefits": [
   "Native US payroll with filings in all 50 states and HMRC-recognised UK payroll inside the HR platform.",
   "Payroll Hub connects other countries' payroll providers with no-code setup and a central dashboard.",
   "Core includes the Bob AI Companion, employee database, time off, workflows, analytics and mobile app.",
   "Integrates with Slack, Microsoft Teams, NetSuite, ADP, Deputy and Workato."
  ],
  "limitations": [
   "No public pricing; you must request a tailored quote.",
   "Native payroll only covers the US and UK; other countries need a third-party payroll provider.",
   "Aimed at growing mid-size companies rather than very small teams."
  ],
  "ctaLabel": "Get HiBob Pricing",
  "complements": [
   "deel",
   "remote"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "partial",
   "integrations": "verified",
   "checkedAt": "2026-12-19",
   "sources": [
    "https://www.hibob.com/pricing-plans/",
    "https://www.hibob.com/faq/",
    "https://www.hibob.com/platform/payroll/",
    "https://www.hibob.com/platform/payroll/us/",
    "https://www.hibob.com/platform/payroll/uk/",
    "https://www.hibob.com/partner/"
   ]
  }
 },
 "peec-ai": {
  "useCases": [
   "seo",
   "competitor-intel",
   "web-analytics"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 95,
   "note": "Starter $95/month (50 prompts, 3 AI models, 1 country), Pro $245/month (150 prompts, 3 countries), Advanced $495/month (350 prompts, 5 projects); Enterprise custom. Annual billing 15% off"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "looker-studio"
  ],
  "benefits": [
   "Daily tracking of visibility, position, sentiment and share of voice against competitors.",
   "Unlimited users on every plan.",
   "Crawlability audit and AI referral tracking included on all plans."
  ],
  "limitations": [
   "No free trial mentioned on the pricing page.",
   "Starter covers only 1 country and 50 prompts.",
   "API access and all models are Enterprise only."
  ],
  "ctaLabel": "See Peec AI Plans",
  "complements": [
   "alli-ai",
   "babylovegrowth"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://peec.ai/terms",
    "https://peec.ai/pricing"
   ]
  }
 },
 "ranked-ai": {
  "useCases": [
   "seo",
   "web-analytics"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 99,
   "note": "Standard $99/month (25 target keywords, 1 article a week), Plus $198/month (50 keywords, 2 articles a week), Enterprise $349/month (100 keywords, 4 articles a week); 7-day free trial, month to month"
  },
  "ease": 5,
  "scalability": 3,
  "support": 4,
  "integrations": [
   "google-search-console",
   "google-analytics",
   "google-business-profile"
  ],
  "benefits": [
   "Articles, backlinks and on-page fixes are implemented for you.",
   "Tracks AI visibility across ChatGPT, Claude, Gemini, Perplexity, Grok and Meta.",
   "White-label dashboard and reports for agencies."
  ],
  "limitations": [
   "Article volume and backlinks are capped by plan.",
   "Yearly prices are not shown on the pricing page.",
   "A managed service gives you less direct control than DIY SEO software."
  ],
  "ctaLabel": "Try Ranked AI Free",
  "complements": [
   "peec-ai",
   "semrush"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://www.ranked.ai/terms",
    "https://www.ranked.ai/pricing"
   ]
  }
 },
 "comp-ai": {
  "useCases": [
   "compliance"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "quote",
   "note": "Custom quote based on frameworks, company size and timeline, given on a 20-minute call; frameworks include SOC 2, ISO 27001, HIPAA, GDPR, PCI DSS and ISO 42001"
  },
  "ease": 4,
  "scalability": 4,
  "support": 4,
  "integrations": [],
  "benefits": [
   "Covers SOC 2, ISO 27001, HIPAA, GDPR, PCI DSS, ISO 42001 and more.",
   "Automated evidence collection by connecting your stack.",
   "Includes a trust center to share your security posture."
  ],
  "limitations": [
   "No public prices; you need a sales call for a quote.",
   "Whether the audit itself is included depends on the quote.",
   "No free trial mentioned."
  ],
  "ctaLabel": "Get a Comp AI Quote",
  "complements": [
   "papermark",
   "1password"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://trycomp.ai/pricing"
   ]
  }
 },
 "testimonial": {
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
   "fromMonthlyUsd": 0,
   "note": "Free plan (2 video and 10 text testimonials); Starter $25/month or $300/year; Ultimate $50/month per space or $600/year; Ultimate + $95/month per space; 7-day free trial on paid plans"
  },
  "ease": 5,
  "scalability": 3,
  "support": 4,
  "integrations": [
   "zapier"
  ],
  "benefits": [
   "Free forever plan with a public testimonial page and Wall of Love widget.",
   "Imports reviews from X, LinkedIn and review sites.",
   "Ultimate adds unlimited video testimonials, Google rich snippets and an API."
  ],
  "limitations": [
   "Free and Starter allow only 2 video testimonials in total.",
   "Ultimate is priced per space.",
   "Brand Monitor and automated invitations need Ultimate or higher."
  ],
  "ctaLabel": "Start Free with Testimonial",
  "complements": [
   "truereview",
   "framer"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://testimonial.to/pricing"
   ]
  }
 },
 "interact": {
  "useCases": [
   "lead-quizzes",
   "email-marketing"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 0,
   "note": "Free plan (100 completions a month); Lite $27/month, Growth $53/month, Pro $125/month, all billed annually; 7-day free trial on paid plans"
  },
  "ease": 5,
  "scalability": 3,
  "support": 4,
  "integrations": [
   "mailchimp",
   "klaviyo",
   "hubspot"
  ],
  "benefits": [
   "Free forever plan to launch a lead magnet quiz.",
   "Paid plans connect your email software and segment leads.",
   "Growth removes Interact branding (fully white-labelled)."
  ],
  "limitations": [
   "Free plan is capped at 100 completions a month.",
   "Lead limits rise with each plan (500, 2,000, 8,000 email leads a month).",
   "Listed paid prices are billed annually."
  ],
  "ctaLabel": "Make a Free Quiz",
  "complements": [
   "pointerpro",
   "privy"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://www.tryinteract.com/plans/"
   ]
  }
 },
 "dub": {
  "useCases": [
   "referral-programs",
   "web-analytics"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 90,
   "note": "Business $90/month (10K new links, 250K tracked events, 500 partners), Advanced $300/month (unlimited partners), Enterprise custom; 14-day trial; yearly 10% off; 5% payout fee (3% on Enterprise)"
  },
  "ease": 4,
  "scalability": 5,
  "support": 4,
  "integrations": [
   "stripe",
   "shopify",
   "zapier"
  ],
  "benefits": [
   "Links, conversion tracking and partner payouts in one tool.",
   "REST API, MCP server and real-time webhooks on every plan.",
   "Advanced adds an embedded referral dashboard and email campaigns."
  ],
  "limitations": [
   "No free plan on the pricing page.",
   "Partner payouts carry a 5% fee below Enterprise.",
   "Marketplace listing and Partner Network access are Enterprise only."
  ],
  "ctaLabel": "Start a Dub Trial",
  "complements": [
   "reditus"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://dub.co/pricing"
   ]
  }
 },
 "postiz": {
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
   "fromMonthlyUsd": 23,
   "note": "Standard $29/month ($23 billed yearly, 5 channels), Team $39 ($31, 10 channels), Pro $49 ($39, 30 channels), Ultimate $99 ($79, 100 channels); 7-day free trial; open source and self-hostable"
  },
  "ease": 4,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "mcp",
   "zapier"
  ],
  "benefits": [
   "Unlimited posts on every plan.",
   "MCP server, CLI and API included on all plans.",
   "Open source, with a self-hosted option."
  ],
  "limitations": [
   "Standard has no team members.",
   "AI image and video allowances depend on the plan.",
   "New agent features reach the hosted version before self-hosted."
  ],
  "ctaLabel": "Try Postiz Free",
  "complements": [
   "buffer",
   "hootsuite"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://postiz.com/terms",
    "https://postiz.com/pricing"
   ]
  }
 },
 "tella": {
  "useCases": [
   "product-demos"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 16,
   "note": "Pro $16 per user/month and Premium $24 per user/month, billed annually; Enterprise custom; 7-day free trial"
  },
  "ease": 5,
  "scalability": 3,
  "support": 4,
  "integrations": [],
  "benefits": [
   "Records up to 4K with clips up to 6 hours.",
   "Edit by transcript and remove silences and filler words automatically.",
   "Pro exports in 4K; Premium adds 60 FPS export."
  ],
  "limitations": [
   "No free plan, only a 7-day trial.",
   "Listed prices are billed annually.",
   "AI features run on monthly credits."
  ],
  "ctaLabel": "Try Tella Free",
  "complements": [
   "guideflow",
   "kite"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://www.tella.com/pricing"
   ]
  }
 },
 "kite": {
  "useCases": [
   "product-demos"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 0,
   "note": "Free plan with unlimited exports (watermarked); Pro removes watermarks; Team is billed yearly per seat with a 3-seat minimum; Enterprise custom"
  },
  "ease": 4,
  "scalability": 3,
  "support": 3,
  "integrations": [],
  "benefits": [
   "Free plan includes all major features and unlimited exports.",
   "Auto cursor follow, zooms and 3D device mockups for polished demos.",
   "AI voiceovers built in (10k characters a month on Pro)."
  ],
  "limitations": [
   "Free exports carry a watermark.",
   "Mac first; Windows is in beta.",
   "Paid plan prices were not shown in the pricing page text."
  ],
  "ctaLabel": "Try Kite Free",
  "complements": [
   "tella",
   "guideflow"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "partial",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://kite.video/pricing"
   ]
  }
 },
 "cap": {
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
   "fromMonthlyUsd": 0,
   "note": "Free plan (25 shareable links a month, up to 5 minutes each); Desktop License $29/year or $58 lifetime; Cap Pro $12 per user/month or $8.16 billed annually"
  },
  "ease": 5,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "google-drive"
  ],
  "benefits": [
   "Free forever plan with 4K 60fps export.",
   "Open source with a self-hosting option.",
   "Pro adds unlimited links, cloud storage, AI summaries and viewer analytics."
  ],
  "limitations": [
   "Free plan is for personal use and 25 links a month.",
   "SSO and SCIM are paid add-ons.",
   "The Desktop License keeps the 25-links-a-month cloud limit."
  ],
  "ctaLabel": "Try Cap Free",
  "complements": [
   "tella",
   "supercut"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://cap.so/terms",
    "https://cap.so/pricing"
   ]
  }
 },
 "supercut": {
  "useCases": [
   "product-demos"
  ],
  "companySizes": [
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 15,
   "note": "Pro $15 per seat/month billed yearly; Enterprise custom, billed yearly; viewer seats are free; 14-day free trial, no card needed"
  },
  "ease": 5,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "mcp"
  ],
  "benefits": [
   "Viewer seats are always free.",
   "Auto chapters, summaries and auto-edit with zooms.",
   "Unlimited videos up to 1 hour each on Pro."
  ],
  "limitations": [
   "Pro is billed yearly.",
   "SSO, SCIM and PII detection are Enterprise only.",
   "Videos are capped at 1 hour each."
  ],
  "ctaLabel": "Try Supercut Free",
  "complements": [
   "cap",
   "tella"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://supercut.ai/pricing"
   ]
  }
 },
 "cleanshot": {
  "useCases": [
   "product-demos"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "no-monthly-fee",
   "note": "CleanShot Basic $35 one-time (1 year of updates, 1 GB cloud; optional renewal $19/year); CleanShot Pro $10 per user/month billed annually (unlimited cloud, team features); 30-day money-back guarantee"
  },
  "ease": 5,
  "scalability": 3,
  "support": 3,
  "integrations": [],
  "benefits": [
   "One-time purchase option instead of a subscription.",
   "Annotation, scrolling capture and smart-zoom video editor.",
   "Pro adds unlimited cloud storage, custom domain and SSO."
  ],
  "limitations": [
   "Mac only (macOS 13 or newer); no Windows version planned.",
   "No free trial (30-day money-back guarantee instead).",
   "Basic includes only 1 GB of cloud storage."
  ],
  "ctaLabel": "Get CleanShot X",
  "complements": [
   "cap",
   "supercut"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://cleanshot.com/pricing"
   ]
  }
 },
 "circleback": {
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
   "fromMonthlyUsd": 0,
   "note": "Free plan (30-day history); Pro $15, Business $25 and Enterprise $35 per user/month (prices shown for yearly billing)"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "hubspot",
   "salesforce",
   "notion",
   "slack"
  ],
  "benefits": [
   "Free plan with AI notes, action items and transcripts.",
   "Bot or bot-free desktop app for online meetings, mobile app for in-person.",
   "Pro adds unlimited history and automations with all integrations."
  ],
  "limitations": [
   "Free plan keeps meetings for 30 days only.",
   "Monthly-billing prices are not shown on the pricing page.",
   "SSO and HIPAA are Enterprise only."
  ],
  "ctaLabel": "Try Circleback Free",
  "complements": [
   "granola",
   "krisp"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://circleback.ai/terms",
    "https://circleback.ai/pricing"
   ]
  }
 },
 "krisp": {
  "useCases": [
   "meeting-notes",
   "calling"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid",
   "large"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 8,
   "note": "Core $16/user/month or $8 billed annually; Advanced $30/user/month or $15 annually; Enterprise custom; 7-day free trial, no card required"
  },
  "ease": 5,
  "scalability": 4,
  "support": 4,
  "integrations": [
   "salesforce",
   "hubspot"
  ],
  "benefits": [
   "Unlimited noise cancellation and bot-free AI note-taker on Core.",
   "AI accent conversion (1 hour a day on Core, 4 hours on Advanced).",
   "Annual billing halves the monthly price."
  ],
  "limitations": [
   "No ongoing free plan, only a 7-day trial.",
   "SSO, SCIM and Salesforce integration need Advanced.",
   "Storage is capped at 10 GB on Core."
  ],
  "ctaLabel": "Try Krisp Free",
  "complements": [
   "circleback",
   "granola"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://krisp.ai/terms-of-use/",
    "https://krisp.ai/pricing/"
   ]
  }
 },
 "wispr-flow": {
  "useCases": [
   "text-snippets",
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
   "fromMonthlyUsd": 0,
   "note": "Free plan with a weekly dictation allowance; Pro $15/person/month or $12 billed annually; Growth from $23/seat/month; Enterprise custom"
  },
  "ease": 5,
  "scalability": 4,
  "support": 3,
  "integrations": [
   "mcp"
  ],
  "benefits": [
   "Works in any app on desktop and mobile.",
   "Supports 100+ languages.",
   "Personal dictionary and snippets for repeated text."
  ],
  "limitations": [
   "Free plan has a limited weekly word allowance.",
   "SSO needs Growth or Enterprise.",
   "The notetaker is not yet on Android."
  ],
  "ctaLabel": "Try Wispr Flow Free",
  "complements": [
   "superhuman",
   "textexpander"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://wisprflow.ai/pricing"
   ]
  }
 },
 "superlist": {
  "useCases": [
   "project-management",
   "meeting-notes"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 0,
   "note": "Free plan (up to 5 lists); Basic $5 per person/month billed annually ($59/year); Super $17 per person/month billed annually ($199/year)"
  },
  "ease": 5,
  "scalability": 3,
  "support": 3,
  "integrations": [
   "slack",
   "gmail"
  ],
  "benefits": [
   "Free plan with unlimited tasks and notes.",
   "Basic unlocks unlimited lists and team members.",
   "Super adds unlimited AI meeting notes and AI chat."
  ],
  "limitations": [
   "Free plan is limited to 5 lists.",
   "Monthly-billing prices are not shown on the pricing page.",
   "Not built for complex project management."
  ],
  "ctaLabel": "Try Superlist Free",
  "complements": [
   "clickup",
   "granola"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://www.superlist.com/pricing"
   ]
  }
 },
 "jace": {
  "useCases": [
   "ai-agents",
   "ai-general"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 20,
   "note": "Plus $25/month or $20 billed yearly (10,000 credits, 2 inboxes); Pro $50/month or $40 billed yearly (8 inboxes); 7-day free trial (card required)"
  },
  "ease": 5,
  "scalability": 3,
  "support": 4,
  "integrations": [
   "mcp"
  ],
  "benefits": [
   "Drafts are waiting in your inbox, written in your voice.",
   "Auto-labels and organises email.",
   "Chat with up to 3 years of email history on Pro."
  ],
  "limitations": [
   "Usage runs on monthly credits.",
   "A card is required for the free trial.",
   "Plus connects only 2 inboxes."
  ],
  "ctaLabel": "Try Jace Free",
  "complements": [
   "fyxer",
   "superhuman"
  ],
  "verification": {
   "features": "verified",
   "countries": "verified",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://jace.ai/terms",
    "https://jace.ai/pricing"
   ]
  }
 },
 "demi-ai": {
  "useCases": [
   "ai-agents",
   "meeting-notes"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 0,
   "note": "Free plan (up to $50 in credits); Individual $25/month (5,000 credits a month); Team on request"
  },
  "ease": 4,
  "scalability": 3,
  "support": 3,
  "integrations": [
   "gmail",
   "google-calendar",
   "hubspot"
  ],
  "benefits": [
   "Free plan with no credit card required.",
   "Drafts replies in your voice and waits for your approval.",
   "Captures meeting notes and updates your CRM."
  ],
  "limitations": [
   "Mac app.",
   "Usage runs on credits.",
   "Team pricing is not public."
  ],
  "ctaLabel": "Try Demi Free",
  "complements": [
   "jace",
   "fyxer"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://demi.ai"
   ]
  }
 },
 "chipp": {
  "useCases": [
   "website",
   "chatbot",
   "ai-agents"
  ],
  "companySizes": [
   "solo",
   "small",
   "mid"
  ],
  "pricing": {
   "model": "free-plan",
   "fromMonthlyUsd": 0,
   "note": "Free plan (3 apps, $5 one-time AI usage); Studio $99/month ($30 AI usage); Studio Pro $299/month ($100 AI usage, HIPAA); Enterprise custom"
  },
  "ease": 4,
  "scalability": 4,
  "support": 3,
  "integrations": [],
  "benefits": [
   "Builds agents, chatbots, apps and websites from plain-language prompts.",
   "Studio adds unlimited apps and team members plus 20 custom domains.",
   "HIPAA support with a BAA on Studio Pro and Enterprise."
  ],
  "limitations": [
   "Free plan allows only 3 apps and no custom domains.",
   "AI usage beyond the included amount costs extra.",
   "Studio starts at $99 a month."
  ],
  "ctaLabel": "Start Free on Chipp",
  "complements": [
   "lovable",
   "chatbase"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://chipp.ai/pricing"
   ]
  }
 },
 "dex": {
  "useCases": [
   "sales-crm"
  ],
  "companySizes": [
   "solo",
   "small"
  ],
  "pricing": {
   "model": "subscription",
   "fromMonthlyUsd": 12,
   "note": "Premium $12/month (2,500 LinkedIn connections), Professional $20/month (9,000), Team $39/seat/month billed annually; 7-day free trial (14 days on Team)"
  },
  "ease": 5,
  "scalability": 2,
  "support": 3,
  "integrations": [
   "linkedin"
  ],
  "benefits": [
   "Syncs LinkedIn connections into your contact list.",
   "Notes and timelines for every relationship.",
   "Team plan shares a network across colleagues."
  ],
  "limitations": [
   "Not a sales pipeline CRM for deals.",
   "LinkedIn sync is capped by plan.",
   "Team plan is billed annually."
  ],
  "ctaLabel": "Try Dex Free",
  "complements": [
   "copper",
   "pipedrive"
  ],
  "verification": {
   "features": "verified",
   "countries": "partial",
   "pricing": "verified",
   "integrations": "partial",
   "checkedAt": "2026-12-20",
   "sources": [
    "https://getdex.com/pricing"
   ]
  }
 }
};
