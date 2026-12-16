/**
 * SEO / GEO copy per category.
 *
 * `keyword` records the Semrush (US database) data the page was planned around,
 * pulled 2026-12-16. Facts in `intro` and `faqs` must come from verified tool
 * profiles (see data/profiles.ts → verification) — never from memory.
 */
export interface Faq { q: string; a: string }
export interface CategorySeo {
  title: string;
  h1: string;
  description: string;
  /** Answer-first summary under the H1 (what AI answers and snippets quote). */
  intro: string;
  faqs: Faq[];
  keyword?: { primary: string; volume: number; kd: number; supporting?: string[] };
}

export const categorySeo: Record<string, CategorySeo> = {
  "company-formation": {
    title: "Best LLC Formation Services for Non-US Residents",
    h1: "Best LLC formation services for non-US residents",
    description: "Form a US LLC from abroad. Compare doola, Firstbase and Stripe Atlas: what's included, verified starting prices and which suits non-US founders.",
    intro: "A non-US resident can form a US LLC online without travelling. A formation service files with the state, acts as your registered agent and gets your EIN. doola's Starter plan costs $297 a year plus state fees; Firstbase starts at $99 one-time and Stripe Atlas at $500 one-time, with registered-agent fees from year two (all checked December 2026).",
    faqs: [
      { q: "Can a non-US resident open a US LLC?", a: "Yes. You don't need US citizenship or residency. A formation service files the paperwork with the state, acts as your registered agent and applies for your EIN, all online." },
      { q: "How much does it cost to form a US LLC as a non-resident?", a: "doola's Starter plan is $297 a year plus state filing fees (checked on doola.com, December 2026). Annual state reports and tax filings are extra; doola covers them in its $1,999-a-year Tax & Compliance plan." },
      { q: "Which LLC formation service should I choose?", a: "Choose doola if you want formation plus optional bookkeeping and tax plans. Firstbase ($99 one-time) is the cheapest way to just get the company set up; Stripe Atlas ($500 one-time) suits founders who want to take payments with Stripe from day one. Our free matcher scores each one against your situation." },
    ],
    keyword: { primary: "llc for non us residents", volume: 70, kd: 26, supporting: ["us llc for non residents"] },
  },
  "business-banking": {
    title: "Best Multi-Currency Business Accounts (2026)",
    h1: "Best multi-currency business accounts",
    description: "Compare Airwallex, Wise Business and Mercury: currencies, fees and which countries can open an account. Every fact checked on the official sites.",
    intro: "A multi-currency business account lets you hold, receive and convert several currencies with local account details. Airwallex (free Explore plan, 20+ collection currencies) and Wise Business (no monthly fee, 40+ currencies) are the main options. Neither accepts companies registered in Türkiye or the UAE. Mercury is US banking only: it needs a US-registered company (checked December 2026).",
    faqs: [
      { q: "What is a multi-currency business account?", a: "An account that holds several currencies at once and gives you local account details, such as a UK sort code or a US routing number, so customers abroad can pay you like a local business." },
      { q: "Can a Turkish company open an Airwallex or Wise Business account?", a: "No. As of December 2026 neither lists Türkiye as an eligible country for company sign-ups. Payoneer accepts Türkiye-registered companies. The other route is to set up a UK Ltd and apply with that company." },
      { q: "Is Wise Business free?", a: "There's no monthly fee, but there's a one-time set-up fee for account details ($31 in the US, £50 in the UK). Currency conversions cost from 0.23% (wise.com, December 2026)." },
    ],
    keyword: { primary: "multi currency business account", volume: 260, kd: 30 },
  },
  "international-payments": {
    title: "International Payment Platforms for Businesses",
    h1: "International payment platforms for businesses",
    description: "Get paid by marketplaces and clients abroad and pay suppliers worldwide. Compare fees, supported countries and marketplace payouts.",
    intro: "To get paid across borders, marketplace sellers and service businesses use payment platforms that collect payouts and convert currencies. Payoneer collects from Amazon, Walmart, eBay and Upwork, accepts companies in Türkiye, the UK, EU, US and UAE, and charges no monthly subscription (checked December 2026).",
    faqs: [
      { q: "Does Payoneer have an annual fee?", a: "Yes, $29.95 a year if your account receives less than $6,000 in 12 months (payoneer.com, December 2026). Transaction fees vary by currency and payment type." },
    ],
  },
  "global-hiring": {
    title: "Best Employer of Record (EOR) Services Compared",
    h1: "Best Employer of Record (EOR) services",
    description: "Compare Deel, Papaya Global, Oyster and RemotePeople to hire abroad without a local entity. Verified Deel pricing and a free EOR cost calculator.",
    intro: "An Employer of Record (EOR) legally employs staff for you in another country, handling contracts, payroll and taxes, so you can hire without opening a local company. Published starting prices per employee per month: Papaya Global from $499 (180+ countries), Deel from $599 (130+ countries) and Oyster from $599 on an annual contract (120+ countries), checked December 2026.",
    faqs: [
      { q: "What is an Employer of Record?", a: "A company that becomes the legal employer of your worker in their country. It runs local payroll, taxes, benefits and compliant contracts, while you manage the person's day-to-day work." },
      { q: "How much does an Employer of Record cost?", a: "Published starting prices are $499 per employee per month at Papaya Global, $599 at Deel and $599 at Oyster (annual contract), on top of salary and employer costs (official sites, December 2026). Our EOR cost calculator estimates the full yearly cost." },
      { q: "Should I use an EOR or hire a contractor?", a: "Use a contractor agreement for independent, project-based work. Use an EOR when the person works like an employee, so you comply with local employment law. Contractor fees start at $5 a month at Papaya Global (contractor management), $29 at Oyster after 30 free days and $49 at Deel." },
    ],
    keyword: { primary: "best employer of record", volume: 720, kd: 28, supporting: ["employer of record", "employer of record cost"] },
  },
  "accounting-tax": {
    title: "Best Accounting Software for Small Business (2026)",
    h1: "Best accounting software for small businesses",
    description: "Compare Xero, QuickBooks, Dext and Synder: verified starting prices, VAT and sales-tax features, and which fits UK or US companies.",
    intro: "For most small businesses the choice is Xero or QuickBooks Online. Xero starts at $27 a month in the US and £18 a month + VAT in the UK. QuickBooks Simple Start is $38 a month in the US, with a 30-day free trial (both checked December 2026). Add Dext for receipts or Synder to sync e-commerce sales.",
    faqs: [
      { q: "Xero or QuickBooks: which is better for a small business?", a: "Xero is popular with UK accountants and files MTD-compliant VAT returns. QuickBooks is the default for many US businesses. Both connect to Shopify and PayPal. Usually the best choice is the one your accountant already uses." },
      { q: "Is there free accounting software?", a: "QuickBooks has a limited free plan in the US (1 user, 2 invoices a month, as of December 2026). Xero has no free plan." },
    ],
    keyword: { primary: "best accounting software for small business", volume: 8100, kd: 75 },
  },
  "logistics-fulfilment": {
    title: "Best 3PL & Fulfillment Services for Ecommerce",
    h1: "Best 3PL and fulfilment services for e-commerce",
    description: "Compare ShipBob, LondraDepo, Sendcloud and Shippo for warehousing, pick-and-pack and shipping in the UK, EU and US. Verified prices and coverage.",
    intro: "A 3PL (third-party logistics provider) stores your stock and ships your orders. ShipBob runs 60+ fulfilment centres in the US, Canada, UK, EU and Australia. LondraDepo offers UK warehousing from £4.50 + VAT per pallet per week. If you only need shipping labels, Sendcloud has a free plan and 170+ carriers (checked December 2026).",
    faqs: [
      { q: "What is a 3PL?", a: "A third-party logistics company that receives your stock, stores it, and picks, packs and ships each order. Many also handle returns and B2B pallet deliveries." },
      { q: "How much does a 3PL cost?", a: "Most 3PLs quote a price that combines storage, pick-and-pack and shipping. As a reference point, LondraDepo publishes pallet storage from £4.50 + VAT per pallet per week. Our 3PL cost calculator estimates your monthly bill." },
      { q: "Do I need a UK warehouse to sell in the UK?", a: "Not always. Holding stock in the UK does mean faster delivery, simpler returns and cheaper pallet deliveries to UK business buyers." },
    ],
    keyword: { primary: "best 3pl for ecommerce", volume: 140, kd: 34, supporting: ["3pl cost"] },
  },
  "trade-intelligence": {
    title: "Best Export Data & Buyer-Finding Tools for Exporters",
    h1: "Best import-export data and buyer-finding tools",
    description: "Find importers and B2B buyers abroad. Compare Volza, Apollo.io and Similarweb: shipment data, decision-maker contacts and verified pricing.",
    intro: "Exporters find buyers in two ways. Shipment data shows which companies actually import your product, and contact databases find the decision-makers to email. Volza covers 200+ countries, with a free plan and paid plans from $1,500 a year. Apollo.io has a free plan for finding and emailing B2B contacts (checked December 2026).",
    faqs: [
      { q: "How do I find importers for my product?", a: "Search import-export shipment data by product or HS code to see which companies import it and from whom. Then find their decision-makers and reach out. Volza covers both steps, and Apollo.io adds email sequences." },
      { q: "Is export data free?", a: "Volza's free plan shows full data up to December 2025 and includes 10 contacts (December 2026). Recent data, downloads and more contacts need a paid plan." },
    ],
    keyword: { primary: "export data", volume: 480, kd: 55, supporting: ["find importers"] },
  },
  "crm-sales": {
    title: "Best CRM for Small Business: Simple Sales Pipelines",
    h1: "Best CRM software for small businesses",
    description: "Compare Pipedrive, Close and monday.com for small B2B sales teams: visual pipelines, follow-up automation and verified starting prices.",
    intro: "A CRM keeps every lead, deal and follow-up in one place. Pipedrive is built for small sales teams: it costs from $14 per user per month (billed annually) and has a 14-day free trial (checked December 2026). Close starts at $9 a month for one user and adds built-in calling; monday CRM starts at $12 per seat with a 3-seat minimum.",
    faqs: [
      { q: "What is the best CRM for a small business?", a: "One your team will actually use. For small B2B teams, a visual pipeline with automatic follow-up reminders, like Pipedrive, is the usual starting point. Choose Close if you sell mostly by phone." },
      { q: "Which CRM is best for exporters?", a: "One that tracks distributor deals and quotations through stages and syncs your email. A CRM doesn't find new buyers by itself, so pair it with Apollo.io or Volza." },
    ],
    keyword: { primary: "best crm for small business", volume: 6600, kd: 59 },
  },
  "marketing-automation": {
    title: "Best Email Marketing Software for Small Business",
    h1: "Best email marketing and automation software",
    description: "Compare Brevo, ActiveCampaign, Wati and Manychat for email, SMS and WhatsApp marketing: free plans, verified prices and limits.",
    intro: "Most small businesses should start with email. Brevo has a free plan (300 emails a day) and paid plans from $9 a month. ActiveCampaign suits complex automation and offers a 14-day free trial. For WhatsApp campaigns look at Wati; for Instagram and Messenger DMs, Manychat (checked December 2026).",
    faqs: [
      { q: "Is there free email marketing software?", a: "Yes. Brevo's free plan sends 300 emails a day and stores up to 100,000 contacts, with no time limit (brevo.com, December 2026)." },
      { q: "Can I send WhatsApp marketing campaigns?", a: "Brevo includes WhatsApp campaigns only on its Professional plan ($499 a month). Dedicated tools like Wati are built around the WhatsApp Business API." },
    ],
    keyword: { primary: "best email marketing software for small business", volume: 260, kd: 52 },
  },
  ecommerce: {
    title: "Best E-commerce Tools: Dropshipping, POD & Helpdesk",
    h1: "Best e-commerce tools for online sellers",
    description: "Compare Printify, Spocket, Gorgias and Goflow: print-on-demand, dropshipping suppliers, helpdesk and multichannel inventory for online stores.",
    intro: "Online sellers usually combine a product source (print-on-demand like Printify or dropshipping suppliers like Spocket) with operations tools: a helpdesk such as Gorgias and multichannel inventory such as Goflow.",
    faqs: [],
  },
  "ai-tools": {
    title: "Best AI Tools for Business: Voice, Slides & Ads",
    h1: "Best AI tools for small businesses",
    description: "Compare ElevenLabs, Gamma and AdCreative.ai: AI voice and dubbing, AI presentations and AI ad creatives for small teams.",
    intro: "Small businesses get the fastest wins from AI that replaces a specific job: ElevenLabs for voiceovers and dubbing, Gamma for presentations and documents, and AdCreative.ai for ad creatives.",
    faqs: [],
  },
};

const fallback = (name: string, description: string, toolNames: string[]): CategorySeo => ({
  title: `Best ${name} Tools for Small Business`,
  h1: `Best ${name.toLowerCase()} tools`,
  description: `Compare ${toolNames.join(", ")}. ${description}`.slice(0, 158),
  intro: description,
  faqs: [],
});

export function seoForCategory(slug: string, name: string, description: string, toolNames: string[]): CategorySeo {
  return categorySeo[slug] ?? fallback(name, description, toolNames);
}

/** A category needs at least this many tools to be indexed (avoid thin "best of" pages). */
export const MIN_TOOLS_TO_INDEX = 2;
