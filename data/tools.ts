import type { Tool } from "./types";
import { partnerTools } from "./partner-tools";
import { competitorTools } from "./competitor-tools";

/**
 * P0/P1 launch inventory (hand-curated). The full 413-program PartnerStack list
 * can be merged in with `npm run import:csv -- path/to/file.csv`.
 *
 * `commission` is internal reference only (as advertised, unverified) and is
 * never rendered on the site. `affiliateUrl` stays empty until a program
 * approves us; /go/[slug] then falls back to the official site.
 */
const PRICING = "See current plans and pricing on the official website.";

type T = Omit<Tool, "pricingNote" | "affiliateUrl" | "status"> &
  Partial<Pick<Tool, "pricingNote" | "affiliateUrl" | "status">>;

const t = (x: T): Tool => ({ pricingNote: PRICING, affiliateUrl: "", status: "not-applied", ...x });

export const tools: Tool[] = [
  // ── Company Formation ────────────────────────────────────────────
  t({ status: "approved", slug: "doola", name: "doola", category: "company-formation", network: "PartnerStack", affiliateUrl: "https://partnersps.doola.com/growth-tools-20", commission: { type: "RevShare", offer: "30% of each referral's first purchase" }, coupon: { code: "GROWTHTOOLS10", percentOff: 10 }, lastVerified: "2026-12-29",
    tagline: "US LLC formation and compliance for non-US founders.",
    description: "doola helps founders anywhere in the world form a US LLC or C-Corp with an EIN and registered agent, and offers bookkeeping and tax compliance plans on top.",
    bestFor: ["Non-US founders opening a US company", "E-commerce sellers needing a US entity", "SaaS founders"],
    officialUrl: "https://www.doola.com", regions: ["US"], businessTypes: "all", featured: true }),
  t({ slug: "firstbase", name: "Firstbase", category: "company-formation", network: "PartnerStack", status: "approved", affiliateUrl: "https://get.firstbase.io/9y52fa57s2ps", commission: { type: "CPA", offer: "One-time per new customer" },
    tagline: "Start and run a US company from anywhere.",
    description: "Firstbase forms a Delaware or Wyoming LLC or C-Corp for founders anywhere, with registered agent, US mail address, bookkeeping and tax filing add-ons.",
    bestFor: ["Startup founders", "Remote-first companies"],
    officialUrl: "https://www.firstbase.io", regions: ["US"], businessTypes: ["saas", "agency", "consulting", "digital-products", "ecommerce"] }),
  t({ slug: "stripe-atlas", name: "Stripe Atlas", category: "company-formation", network: "Direct",
    tagline: "Incorporate a Delaware company with Stripe.",
    description: "Stripe Atlas forms a Delaware C-Corp or LLC, issues founder equity and sets you up to accept payments with Stripe.",
    bestFor: ["Founders who want to take payments with Stripe from day one", "Startups that want founder shares and 83(b) filings handled"],
    officialUrl: "https://stripe.com/atlas", regions: ["US"], businessTypes: ["saas", "digital-products", "ecommerce"] }),

  t({ slug: "mukellef", name: "Mükellef", category: "company-formation", network: "Direct",
    tagline: "US LLC, UK Ltd and Turkish company formation with Turkish-language support.",
    description: "Mükellef forms US LLCs and C Corps, UK Ltds (as a Companies House authorised agent) and Turkish companies, with tax and accounting packages and support in Turkish.",
    bestFor: ["Founders in Türkiye who want help in Turkish", "Turkish entrepreneurs forming a US LLC or UK Ltd"],
    officialUrl: "https://mukellef.co", regions: ["TR", "US", "UK"], businessTypes: "all" }),

  t({ slug: "stripe", name: "Stripe", category: "international-payments", network: "Direct",
    tagline: "Online card payments, subscriptions and invoices for internet businesses.",
    description: "Stripe lets a business accept cards and other payment methods online, run subscriptions and send invoices. A US Stripe account needs a US-registered business; the owner can live abroad.",
    bestFor: ["SaaS and online businesses charging cards", "US LLCs owned by founders outside the US"],
    officialUrl: "https://stripe.com", regions: ["US"], businessTypes: "all" }),

  // ── Business Banking ─────────────────────────────────────────────
  t({ slug: "airwallex", name: "Airwallex", category: "business-banking", network: "PartnerStack", commission: { type: "CPA", offer: "Up to $400" },
    tagline: "Global business account with multi-currency wallets and cards.",
    description: "Airwallex gives businesses local collection accounts in multiple currencies, competitive FX, corporate cards and transfers to 200+ countries. Your company must be registered in a supported country (UK, EU, US and others — not Türkiye or the UAE).",
    bestFor: ["Importers and exporters", "E-commerce sellers on multiple marketplaces", "Companies paying overseas suppliers"],
    officialUrl: "https://www.airwallex.com", regions: ["UK", "EU", "US", "GLOBAL"], businessTypes: "all", featured: true }),
  t({ slug: "wise-business", name: "Wise Business", category: "business-banking", network: "Other",
    tagline: "Multi-currency account with mid-market exchange rates.",
    description: "Wise Business lets you hold 40+ currencies, get local account details and pay invoices abroad with transparent fees.",
    bestFor: ["Freelancers and agencies", "Small exporters", "Paying international contractors"],
    officialUrl: "https://wise.com/business", regions: ["UK", "EU", "US", "GLOBAL"], businessTypes: "all" }),
  t({ status: "pending", slug: "mercury", name: "Mercury", category: "business-banking", network: "Other",
    tagline: "Banking for US startups and LLCs.",
    description: "Mercury offers US business checking and treasury for startups, including many companies owned by non-US founders.",
    bestFor: ["US LLC owners", "Startups"],
    officialUrl: "https://mercury.com", regions: ["US"], businessTypes: ["saas", "ecommerce", "agency", "digital-products", "consulting"] }),

  // ── International Payments ───────────────────────────────────────
  t({ status: "pending", slug: "payoneer", name: "Payoneer", category: "international-payments", network: "PartnerStack", commission: { type: "CPL", offer: "$1,000 + $1,500 (Workforce Mgmt)" },
    tagline: "Get paid by marketplaces and clients worldwide.",
    description: "Payoneer collects payouts from Amazon, Etsy and other marketplaces, receives client payments and pays suppliers and freelancers globally.",
    bestFor: ["Marketplace sellers", "Freelancers", "Companies with global contractors"],
    officialUrl: "https://www.payoneer.com", regions: ["TR", "UK", "US", "EU", "DE", "AE", "GLOBAL"], businessTypes: "all" }),

  // ── Global Hiring & EOR ──────────────────────────────────────────
  t({ status: "pending", slug: "deel", name: "Deel", category: "global-hiring", network: "PartnerStack", commission: { type: "CPA", offer: "$1,500" },
    tagline: "Hire, pay and manage anyone, anywhere.",
    description: "Deel provides Employer of Record, contractor management and global payroll so you can employ staff in 130+ countries (EOR) and pay contractors worldwide without opening local entities.",
    bestFor: ["Remote teams", "Companies hiring their first employee abroad", "Contractor payments"],
    officialUrl: "https://www.deel.com", regions: ["GLOBAL"], businessTypes: "all", featured: true }),
  t({ slug: "papaya-global", name: "Papaya Global", category: "global-hiring", network: "PartnerStack", commission: { type: "CPA", offer: "$1,000 / $2,000" },
    tagline: "Global payroll and workforce payments platform.",
    description: "Papaya Global runs multi-country payroll, Employer of Record (180+ countries), contractor management and workforce payments from one platform, built for enterprises.",
    bestFor: ["Larger companies with staff in several countries", "Teams that need payroll and payments in one platform"],
    officialUrl: "https://www.papayaglobal.com", regions: ["GLOBAL"], businessTypes: "all" }),
  t({ slug: "oyster", name: "Oyster", category: "global-hiring", network: "PartnerStack", commission: { type: "RevShare", offer: "10% first year + bonus" },
    tagline: "Employ talent globally with full compliance.",
    description: "Oyster is an Employer of Record (120+ countries) and contractor platform (180+ countries) for distributed teams, with local benefits and compliance handled for you.",
    bestFor: ["Remote-first startups", "Teams hiring contractors before employees"],
    officialUrl: "https://www.oysterhr.com", regions: ["GLOBAL"], businessTypes: "all" }),
  t({ slug: "remotepeople", name: "RemotePeople", category: "global-hiring", network: "PartnerStack", commission: { type: "CPA", offer: "$1,500" },
    tagline: "EOR service with hands-on support.",
    description: "RemotePeople hires and pays staff in 150+ countries via Employer of Record, contractor management and global payroll, with a dedicated account manager.",
    bestFor: ["Companies wanting a managed EOR service"],
    officialUrl: "https://remotepeople.com", regions: ["GLOBAL"], businessTypes: "all" }),

  // ── Accounting & Tax ─────────────────────────────────────────────
  t({ slug: "xero", name: "Xero", category: "accounting-tax", network: "PartnerStack", commission: { type: "CPA", offer: "$200" },
    tagline: "Online accounting for small businesses.",
    description: "Xero handles invoicing, bank reconciliation, VAT/sales tax and reporting, with 1,000+ app integrations. Popular in the UK.",
    bestFor: ["UK limited companies", "Small businesses with an accountant"],
    officialUrl: "https://www.xero.com", regions: ["UK", "US", "GLOBAL"], businessTypes: "all", featured: true }),
  t({ slug: "quickbooks", name: "QuickBooks", category: "accounting-tax", network: "Other",
    tagline: "Accounting software for small business.",
    description: "QuickBooks Online covers bookkeeping, invoicing, expenses and payroll, and is the default choice for many US businesses.",
    bestFor: ["US LLCs", "Service businesses"],
    officialUrl: "https://quickbooks.intuit.com", regions: ["US", "UK"], businessTypes: "all" }),
  t({ slug: "dext", name: "Dext", category: "accounting-tax", network: "PartnerStack", commission: { type: "RevShare", offer: "50–70% first 6 months" },
    tagline: "Capture receipts and invoices automatically.",
    description: "Dext pulls data from receipts, bills and statements and publishes it to Xero, QuickBooks, Sage and other accounting software, cutting manual entry.",
    bestFor: ["Businesses with many supplier invoices", "Accountants and bookkeepers"],
    officialUrl: "https://dext.com", regions: ["UK", "US", "EU"], businessTypes: "all" }),
  t({ slug: "synder", name: "Synder", category: "accounting-tax", network: "PartnerStack", commission: { type: "RevShare", offer: "Up to 20% recurring" },
    tagline: "Sync e-commerce sales into your accounting.",
    description: "Synder syncs Shopify, Amazon, Stripe, PayPal and 30+ other sales channels into QuickBooks, Xero, NetSuite or Sage Intacct for accurate e-commerce books.",
    bestFor: ["Multi-channel e-commerce sellers"],
    officialUrl: "https://synder.com", regions: ["US", "UK", "EU", "GLOBAL"], businessTypes: ["ecommerce", "dropshipping", "digital-products", "wholesale"] }),

  // ── Logistics & Fulfilment ───────────────────────────────────────
  t({ slug: "londradepo", name: "LondraDepo", category: "logistics-fulfilment", network: "Own",
    tagline: "UK warehousing and 3PL for exporters entering Britain.",
    description: "LondraDepo runs a warehouse in Rayleigh, Essex (UK) offering pallet and carton storage, pick-pack, B2B pallet handling, Amazon FBA prep, customs support and UK distribution — with Turkish-language service for exporters from Türkiye.",
    bestFor: ["Exporters entering the UK", "Amazon UK and Shopify sellers", "B2B distributors needing UK stock"],
    officialUrl: "https://londradepo.com", regions: ["UK"], businessTypes: ["ecommerce", "manufacturing", "import-export", "wholesale"], featured: true }),
  t({ slug: "shipbob", name: "ShipBob", category: "logistics-fulfilment", network: "PartnerStack", commission: { type: "CPL", offer: "$1,000 SMB / $10,000 MM & WMS" },
    tagline: "Global e-commerce fulfilment network.",
    description: "ShipBob stores inventory in 60+ fulfilment centres across the US, Canada, UK, EU and Australia and ships orders for D2C brands.",
    bestFor: ["Growing D2C brands", "Shopify stores shipping 200+ orders/month"],
    officialUrl: "https://www.shipbob.com", regions: ["US", "UK", "EU"], businessTypes: ["ecommerce", "dropshipping"], featured: true }),
  t({ slug: "shippo", name: "Shippo", category: "logistics-fulfilment", network: "PartnerStack", commission: { type: "CPA", offer: "$60" },
    tagline: "Multi-carrier shipping labels and rates.",
    description: "Shippo compares carrier rates and prints labels for USPS, UPS, DHL and more, integrated with major e-commerce platforms.",
    bestFor: ["US e-commerce sellers", "Small shops shipping in-house"],
    officialUrl: "https://goshippo.com", regions: ["US", "UK", "EU"], businessTypes: ["ecommerce", "dropshipping", "wholesale"] }),
  t({ slug: "sendcloud", name: "Sendcloud", category: "logistics-fulfilment", network: "PartnerStack",
    tagline: "Shipping software for European e-commerce.",
    description: "Sendcloud connects 170+ carriers across Europe and the UK for labels, tracking pages and returns.",
    bestFor: ["EU and UK online stores", "Cross-border EU shipping"],
    officialUrl: "https://www.sendcloud.com", regions: ["UK", "EU", "DE"], businessTypes: ["ecommerce", "dropshipping", "wholesale", "import-export", "manufacturing"] }),

  // ── Export & Trade Intelligence ──────────────────────────────────
  t({ slug: "volza", name: "Volza", category: "trade-intelligence", network: "PartnerStack", commission: { type: "CPA", offer: "Up to $2,100" },
    tagline: "Import-export data to find buyers and suppliers.",
    description: "Volza provides shipment-level trade data across 200+ countries so exporters can find active importers, competitors and price benchmarks.",
    bestFor: ["Exporters looking for buyers", "Manufacturers", "Sourcing teams"],
    officialUrl: "https://www.volza.com", regions: ["GLOBAL"], businessTypes: ["manufacturing", "import-export", "wholesale"], featured: true }),
  t({ slug: "apollo", name: "Apollo.io", category: "lead-data", network: "PartnerStack", commission: { type: "RevShare", offer: "Up to 20%" },
    tagline: "B2B contact database and sales engagement.",
    description: "Apollo.io combines a large B2B contact database with email sequences, so you can find decision-makers and reach out at scale.",
    bestFor: ["B2B outbound sales", "Exporters contacting distributors", "Agencies"],
    officialUrl: "https://www.apollo.io", regions: ["GLOBAL"], businessTypes: "all" }),
  t({ slug: "similarweb", name: "Similarweb", category: "trade-intelligence", network: "PartnerStack",
    tagline: "Website traffic and market intelligence.",
    description: "Similarweb shows competitors' website traffic, channels and engagement to help size online markets and benchmark performance, with SEO and ad add-ons.",
    bestFor: ["Market research", "E-commerce competitor analysis"],
    officialUrl: "https://www.similarweb.com", regions: ["GLOBAL"], businessTypes: ["ecommerce", "saas", "agency", "digital-products"] }),

  // ── CRM & Sales ──────────────────────────────────────────────────
  t({ slug: "pipedrive", name: "Pipedrive", category: "crm-sales", network: "PartnerStack", commission: { type: "RevShare", offer: "20% revenue share" },
    tagline: "Simple, visual sales pipeline CRM.",
    description: "Pipedrive organises deals in a visual pipeline with email sync, reminders and automation — ideal for small B2B sales teams.",
    bestFor: ["Exporters managing distributor deals", "Small B2B sales teams", "Agencies"],
    officialUrl: "https://www.pipedrive.com", regions: ["GLOBAL"], businessTypes: "all", featured: true }),
  t({ slug: "close", name: "Close", category: "crm-sales", network: "PartnerStack",
    tagline: "CRM with built-in calling and email.",
    description: "Close is a sales CRM with built-in calling, SMS and email sequences for inside sales teams.",
    bestFor: ["Inside sales teams", "High-volume outreach"],
    officialUrl: "https://www.close.com", regions: ["GLOBAL"], businessTypes: ["saas", "agency", "consulting"] }),
  t({ slug: "monday", name: "monday.com", category: "crm-sales", network: "PartnerStack",
    tagline: "Work OS with a customisable CRM.",
    description: "monday CRM is a customisable board-based CRM for leads, deals and post-sale accounts, part of the monday.com platform alongside its project management product.",
    bestFor: ["Teams already working in monday.com", "Sales teams that want a CRM shaped around their own process"],
    officialUrl: "https://monday.com", regions: ["GLOBAL"], businessTypes: "all" }),

  // ── E-commerce ───────────────────────────────────────────────────
  t({ slug: "printify", name: "Printify", category: "ecommerce", network: "PartnerStack", commission: { type: "RevShare", offer: "5% for 12 months" },
    tagline: "Print-on-demand with global print providers.",
    description: "Printify lets you sell custom products printed and shipped by a network of print providers worldwide.",
    bestFor: ["Print-on-demand stores", "Creators"],
    officialUrl: "https://printify.com", regions: ["GLOBAL"], businessTypes: ["ecommerce", "dropshipping", "digital-products"] }),
  t({ slug: "spocket", name: "Spocket", category: "ecommerce", network: "PartnerStack",
    tagline: "Dropshipping from US and EU suppliers.",
    description: "Spocket connects your store to vetted dropshipping suppliers, mostly in the US and Europe, plus AliExpress, with one-click product import.",
    bestFor: ["Dropshippers"],
    officialUrl: "https://www.spocket.co", regions: ["US", "EU", "UK"], businessTypes: ["dropshipping", "ecommerce"] }),
  t({ slug: "gorgias", name: "Gorgias", category: "ecommerce", network: "PartnerStack", commission: { type: "RevShare", offer: "10% lifetime" },
    tagline: "Helpdesk built for e-commerce.",
    description: "Gorgias brings email, chat, social and WhatsApp support into one helpdesk connected to Shopify, BigCommerce, Magento or WooCommerce order data.",
    bestFor: ["Shopify brands", "E-commerce support teams"],
    officialUrl: "https://www.gorgias.com", regions: ["GLOBAL"], businessTypes: ["ecommerce", "dropshipping"] }),
  t({ slug: "goflow", name: "Goflow", category: "ecommerce", network: "PartnerStack", commission: { type: "RevShare", offer: "10%+" },
    tagline: "Multi-channel order and inventory management.",
    description: "Goflow syncs orders, inventory and listings across Amazon, Walmart, eBay, Shopify and big-box retailers, with built-in shipping labels and EDI.",
    bestFor: ["Multi-marketplace sellers"],
    officialUrl: "https://www.goflow.com", regions: ["US", "UK", "EU"], businessTypes: ["ecommerce", "wholesale"] }),

  // ── Marketing Automation ─────────────────────────────────────────
  t({ slug: "brevo", name: "Brevo", category: "marketing-automation", network: "PartnerStack", commission: { type: "CPA", offer: "$100" },
    tagline: "Email, SMS and WhatsApp marketing.",
    description: "Brevo (formerly Sendinblue) covers email campaigns, transactional email, SMS, WhatsApp and a lightweight CRM.",
    bestFor: ["Small businesses starting email marketing", "European companies (GDPR)"],
    officialUrl: "https://www.brevo.com", regions: ["GLOBAL"], businessTypes: "all", featured: true }),
  t({ slug: "activecampaign", name: "ActiveCampaign", category: "marketing-automation", network: "Other",
    tagline: "Advanced email marketing automation.",
    description: "ActiveCampaign offers visual automation journeys, segmentation and CRM for growing businesses.",
    bestFor: ["Businesses with complex nurture flows"],
    officialUrl: "https://www.activecampaign.com", regions: ["GLOBAL"], businessTypes: "all" }),
  t({ slug: "wati", name: "Wati", category: "marketing-automation", network: "PartnerStack", commission: { type: "RevShare", offer: "30% MRR" },
    tagline: "WhatsApp Business API for sales and support.",
    description: "Wati runs WhatsApp broadcasts, chatbots, AI agents and a shared team inbox on the official WhatsApp Business Platform.",
    bestFor: ["Businesses selling via WhatsApp", "Teams handling sales and support chats together"],
    officialUrl: "https://www.wati.io", regions: ["GLOBAL"], businessTypes: "all" }),
  t({ slug: "manychat", name: "Manychat", category: "marketing-automation", network: "Other",
    tagline: "Instagram and Messenger chat automation.",
    description: "Manychat automates Instagram, TikTok, Messenger and WhatsApp conversations to capture leads and drive sales from DMs and comments.",
    bestFor: ["Instagram-led brands", "Creators"],
    officialUrl: "https://manychat.com", regions: ["GLOBAL"], businessTypes: ["ecommerce", "digital-products", "agency"] }),

  // ── AI Business Tools ────────────────────────────────────────────
  t({ slug: "elevenlabs", name: "ElevenLabs", category: "ai-tools", network: "PartnerStack", commission: { type: "RevShare", offer: "22% for 12 months" },
    tagline: "Realistic AI voice and dubbing.",
    description: "ElevenLabs generates natural AI voiceovers and dubs video into 90+ languages — useful for marketing in new markets.",
    bestFor: ["Localising video content", "Product demos", "Agencies"],
    officialUrl: "https://elevenlabs.io", regions: ["GLOBAL"], businessTypes: "all" }),
  t({ slug: "gamma", name: "Gamma", category: "ai-tools", network: "PartnerStack",
    tagline: "AI presentations and documents.",
    description: "Gamma creates presentations, documents, simple websites and social posts from a prompt, with export to PowerPoint and Google Slides.",
    bestFor: ["Sales decks", "Investor and distributor presentations"],
    officialUrl: "https://gamma.app", regions: ["GLOBAL"], businessTypes: "all" }),
  t({ slug: "adcreative", name: "AdCreative.ai", category: "ai-tools", network: "PartnerStack", commission: { type: "RevShare", offer: "30% + bonus" },
    tagline: "AI-generated ad creatives.",
    description: "AdCreative.ai generates ad banners, copy, product photos and video ads, and scores creatives before launch for social and display campaigns.",
    bestFor: ["Performance marketers", "E-commerce ads"],
    officialUrl: "https://www.adcreative.ai", regions: ["GLOBAL"], businessTypes: ["ecommerce", "agency", "saas", "dropshipping", "digital-products"] }),

  // ── Website & No-Code ────────────────────────────────────────────
  t({ slug: "webflow", name: "Webflow", category: "website-no-code", network: "PartnerStack",
    tagline: "Professional websites without code.",
    description: "Webflow is a visual website builder with CMS and hosting, used by marketing teams and agencies.",
    bestFor: ["Marketing sites", "Agencies"],
    officialUrl: "https://webflow.com", regions: ["GLOBAL"], businessTypes: "all" }),

  // ── Customer Support ─────────────────────────────────────────────
  t({ slug: "tidio", name: "Tidio", category: "customer-support", network: "PartnerStack",
    tagline: "Live chat and AI chatbot for small businesses.",
    description: "Tidio adds live chat, an AI support bot and a shared inbox to your website.",
    bestFor: ["Small online stores", "Service businesses"],
    officialUrl: "https://www.tidio.com", regions: ["GLOBAL"], businessTypes: "all" }),

  // ── Productivity ─────────────────────────────────────────────────
  t({ slug: "clickup", name: "ClickUp", category: "productivity", network: "PartnerStack",
    tagline: "Projects, docs and goals in one app.",
    description: "ClickUp combines tasks, docs, whiteboards and dashboards for teams of any size.",
    bestFor: ["Growing teams", "Agencies"],
    officialUrl: "https://clickup.com", regions: ["GLOBAL"], businessTypes: "all" }),

  // ── Security & Compliance ────────────────────────────────────────
  t({ slug: "1password", name: "1Password", category: "security-compliance", network: "PartnerStack",
    tagline: "Password manager for teams.",
    description: "1Password stores and shares team passwords securely, with a flat-price Teams Starter Pack for up to 10 users and a per-user Business plan with SSO.",
    bestFor: ["Any team sharing logins"],
    officialUrl: "https://1password.com", regions: ["GLOBAL"], businessTypes: "all" }),

  // ── Business Travel ──────────────────────────────────────────────
  t({ slug: "navan", name: "Navan", category: "business-travel", network: "PartnerStack",
    tagline: "Corporate travel and expense.",
    description: "Navan books business travel and manages expenses and corporate cards in one app; free for companies up to 300 employees.",
    bestFor: ["Teams travelling to trade fairs and clients"],
    officialUrl: "https://navan.com", regions: ["GLOBAL"], businessTypes: "all" }),
  // ── Impact.com, Reditus and Dub Partners programs (data/partner-tools.ts) ──
  ...partnerTools,
  ...competitorTools,
];

export const getTool = (slug: string) => tools.find((x) => x.slug === slug);
export const toolsInCategory = (category: string) => tools.filter((x) => x.category === category);
export const featuredTools = () => tools.filter((x) => x.featured);
