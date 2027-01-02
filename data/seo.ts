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
    description: "Form a US company from abroad. Compare doola, Firstbase and Stripe Atlas for LLCs and startup C-Corps: what's included, verified prices and who each suits.",
    intro: "A non-US resident can form a US LLC online without travelling. A formation service files with the state, acts as your registered agent and gets your EIN. doola's Starter plan costs $297 a year plus state fees; Firstbase starts at $99 one-time and Stripe Atlas at $500 one-time, with registered-agent fees from year two (all checked December 2026).",
    faqs: [
      { q: "Can a non-US resident open a US LLC?", a: "Yes. You don't need US citizenship or residency. A formation service files the paperwork with the state, acts as your registered agent and applies for your EIN, all online." },
      { q: "How much does it cost to form a US LLC as a non-resident?", a: "doola's Starter plan is $297 a year plus state filing fees (checked on doola.com, December 2026). Annual state reports and tax filings are extra; doola covers them in its $1,999-a-year Tax & Compliance plan." },
      { q: "Which LLC formation service should I choose?", a: "Choose doola if you want formation plus optional bookkeeping and tax plans. Firstbase ($99 one-time) is the cheapest way to just get the company set up; Stripe Atlas ($500 one-time) suits founders who want to take payments with Stripe from day one. Our free matcher scores each one against your situation." },
      { q: "Which company formation service is best for a startup?", a: "If you plan to raise money, you'll usually want a Delaware C-Corp. Stripe Atlas forms one for $500 one-time, issues founder shares with vesting and files 83(b) elections for you. Firstbase forms an LLC or C-Corp in Delaware or Wyoming from $99 one-time, and doola forms an LLC or C-Corp from $297 a year (official sites, December 2026)." },
      { q: "Do I need a virtual address or registered agent for my company?", a: "A US LLC must have a registered agent in its state; Northwest Registered Agent charges $125 a year. For a mailing address with scanned post, iPostal1 starts at $9.99 a month. A UK Ltd needs a UK registered office address: Hoxton Mix offers a London virtual office from under £21 a month plus VAT billed yearly (official sites, December 2026)." },
    ],
    keyword: { primary: "llc for non us residents", volume: 70, kd: 26, supporting: ["us llc for non residents"] },
  },
  "business-banking": {
    title: "Best Multi-Currency Business Accounts ({year})",
    h1: "Best multi-currency business accounts",
    description: "Compare Airwallex, Wise Business, Revolut Business, Mercury and Paysera: currencies, fees and which countries can open an account. Checked on official sites.",
    intro: "A multi-currency business account lets you hold, receive and convert several currencies with local account details. Airwallex (free Explore plan, 20+ collection currencies) and Wise Business (no monthly fee, 40+ currencies) are the main options. Neither accepts companies registered in Türkiye or the UAE. Revolut Business starts at £10 a month in the UK but doesn't support companies registered in Türkiye or the UAE either. Mercury is US banking only: it needs a US-registered company. Paysera accepts companies registered in Türkiye, with a €10 opening fee and €5 a month for companies outside SEPA (all checked December 2026).",
    faqs: [
      { q: "What is a multi-currency business account?", a: "An account that holds several currencies at once and gives you local account details, such as a UK sort code or a US routing number, so customers abroad can pay you like a local business." },
      { q: "Can a Turkish company open an Airwallex or Wise Business account?", a: "No. As of December 2026 neither lists Türkiye as an eligible country for company sign-ups. Payoneer accepts Türkiye-registered companies. The other route is to set up a UK Ltd and apply with that company." },
      { q: "Can a UAE company open an Airwallex account?", a: "No. As of December 2026 the UAE isn't on Airwallex's list of eligible countries for company sign-ups. Payoneer accepts UAE-registered companies, and a company registered in a supported country, such as a UK Ltd, can apply to Airwallex." },
      { q: "Is Wise Business free?", a: "There's no monthly fee, but there's a one-time set-up fee for account details ($31 in the US, £50 in the UK). Currency conversions cost from 0.23% (wise.com, December 2026)." },
      { q: "What is the best multi-currency business bank account?", a: "Wise Business holds 40+ currencies with no monthly fee, and Airwallex collects money in 20+ currencies on its free Explore plan. Revolut Business adds cards that spend in 150+ currencies, from £10 a month in the UK. Which one you can open depends on where your company is registered (official sites, December 2026)." },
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
    title: "Best Employer of Record (EOR) & Payroll Services",
    h1: "Best Employer of Record (EOR) and global payroll services",
    description: "Compare Deel, Remote, Papaya Global and Oyster for EOR and global payroll: hire abroad without a local entity. Verified prices and an EOR cost calculator.",
    intro: "An Employer of Record (EOR) legally employs staff for you in another country, handling contracts, payroll and taxes, so you can hire without opening a local company. Published starting prices per employee per month: Papaya Global from $499 (180+ countries), Deel from $599 (130+ countries), Remote from $599 and Oyster from $599, the last two on an annual contract (checked December 2026). For one-off projects, Upwork is free to join and charges clients a 5% fee per payment.",
    faqs: [
      { q: "What is an Employer of Record?", a: "A company that becomes the legal employer of your worker in their country. It runs local payroll, taxes, benefits and compliant contracts, while you manage the person's day-to-day work." },
      { q: "How much does an Employer of Record cost?", a: "Published starting prices are $499 per employee per month at Papaya Global, $599 at Deel, and $599 at Remote and Oyster (annual contract), on top of salary and employer costs (official sites, December 2026). Our EOR cost calculator estimates the full yearly cost." },
      { q: "Should I use an EOR or hire a contractor?", a: "Use a contractor agreement for independent, project-based work. Use an EOR when the person works like an employee, so you comply with local employment law. Contractor fees start at $5 a month at Papaya Global (contractor management), $29 at Remote, $29 at Oyster after 30 free days and $49 at Deel." },
      { q: "What is the difference between an EOR and global payroll?", a: "With an EOR, the provider is the legal employer in the worker's country, so you don't need a local company. With global payroll, you already have a local entity and the provider runs payroll for it. Papaya Global offers both: payroll from $29 per employee per month and EOR from $499 (papayaglobal.com, December 2026)." },
      { q: "Which Employer of Record covers the most countries?", a: "Of the providers we compare, Papaya Global lists EOR coverage in 180+ countries and Deel in 130+ countries (official sites, December 2026). Check that your hiring country is covered before you sign." },
      { q: "Can a non-US company use Gusto for payroll?", a: "No. Gusto runs payroll for companies registered in the US with a US bank account. To employ people in other countries, use an Employer of Record such as Remote or Deel." },
    ],
    keyword: { primary: "best employer of record", volume: 720, kd: 28, supporting: ["employer of record", "employer of record cost"] },
  },
  "accounting-tax": {
    title: "Best Accounting Software for Small Business ({year})",
    h1: "Best accounting software for small businesses",
    description: "Compare Xero, QuickBooks, Zoho Books, Sage and Kick: verified starting prices, free plans, VAT and sales-tax features for UK and US companies.",
    intro: "For most small businesses the choice is Xero or QuickBooks Online. Xero starts at $27 a month in the US and £18 a month + VAT in the UK. QuickBooks Simple Start is $38 a month in the US, with a 30-day free trial (both checked December 2026). Zoho Books has a free plan and paid plans from $15 a month, and Sage starts at £20 a month excl. VAT in the UK. Add Dext for receipts, Synder to sync e-commerce sales, or Joiin to consolidate several companies.",
    faqs: [
      { q: "Xero or QuickBooks: which is better for a small business?", a: "Xero is popular with UK accountants and files MTD-compliant VAT returns. QuickBooks is the default for many US businesses. Both connect to Shopify and PayPal. Usually the best choice is the one your accountant already uses." },
      { q: "Is there free accounting software?", a: "Yes. Zoho Books has a free plan for 1 user plus your accountant, and Kick has a free plan for up to 250 transactions a year (official sites, December 2026). Xero has no free plan." },
      { q: "Which accounting software works for a group of companies in different countries?", a: "Keep each company in Xero, QuickBooks or Sage, then use a consolidation tool such as Joiin to combine them into group reports with currency conversion." },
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
    description: "Find importers and B2B buyers abroad with Volza shipment data and Similarweb market research, then reach decision-makers with Apollo.io, Hunter or Snov.io.",
    intro: "Exporters find buyers in two ways. Shipment data shows which companies actually import your product, and contact tools find the decision-makers to email. Volza covers 200+ countries, with a free plan and paid plans from $1,500 a year. Apollo.io, Hunter (50 credits a month) and Snov.io have free plans for finding emails; Snitcher shows which companies visit your website (checked December 2026).",
    faqs: [
      { q: "How do I find importers for my product?", a: "Search import-export shipment data by product or HS code to see which companies import it and from whom. Then find their decision-makers and reach out. Volza covers both steps, and Apollo.io adds email sequences." },
      { q: "Is export data free?", a: "Volza's free plan shows full data up to December 2025 and includes 10 contacts (December 2026). Recent data, downloads and more contacts need a paid plan." },
      { q: "How do I find a company's email address?", a: "Email finders such as Hunter and Snov.io look up and verify addresses from a company's domain. Hunter's free plan includes 50 credits a month; paid plans start at $34 a month billed annually." },
      { q: "Can I see which companies visit my website?", a: "Yes. Visitor-identification tools like Snitcher match website traffic to companies, so you can follow up with the ones showing interest. Snitcher starts at $49 a month billed annually, with a 14-day free trial." },
    ],
    keyword: { primary: "export data", volume: 480, kd: 55, supporting: ["find importers"] },
  },
  "crm-sales": {
    title: "Best CRM for Small Business: Simple Sales Pipelines",
    h1: "Best CRM software for small businesses",
    description: "Compare HubSpot, Pipedrive, Close, Copper and monday.com for small B2B sales teams: free plans, pipelines, follow-up automation and verified prices.",
    intro: "A CRM keeps every lead, deal and follow-up in one place. Pipedrive is built for small sales teams: it costs from $14 per user per month (billed annually) and has a 14-day free trial (checked December 2026). Close starts at $9 a month for one user and adds built-in calling; monday CRM starts at $12 per seat with a 3-seat minimum. HubSpot has a free CRM for up to 2 users, and Copper (from $23 per seat a month) suits teams working in Google Workspace.",
    faqs: [
      { q: "Is there a free CRM?", a: "Yes. HubSpot's free CRM covers up to 2 users with contacts, deals and email tracking (hubspot.com, December 2026). Paid Sales Hub Starter costs $20 per seat a month billed monthly." },
      { q: "What is the best CRM for a small business?", a: "One your team will actually use. For small B2B teams, a visual pipeline with automatic follow-up reminders, like Pipedrive, is the usual starting point. Choose Close if you sell mostly by phone." },
      { q: "Which CRM is best for exporters?", a: "One that tracks distributor deals and quotations through stages and syncs your email. A CRM doesn't find new buyers by itself, so pair it with Apollo.io or Volza." },
    ],
    keyword: { primary: "best crm for small business", volume: 6600, kd: 59 },
  },
  "marketing-automation": {
    title: "Best Email Marketing Software for Small Business",
    h1: "Best email marketing and automation software",
    description: "Compare Brevo, MailerLite, Omnisend, beehiiv and ActiveCampaign for email, SMS and WhatsApp marketing: free plans and verified prices.",
    intro: "Most small businesses should start with email. Brevo (300 emails a day), MailerLite (250 subscribers) and Omnisend (250 contacts) all have free plans; paid plans start at $9 a month at Brevo, $10.80 at MailerLite (billed annually) and $16 at Omnisend. Omnisend and Privy are built for online stores, beehiiv for newsletters, and Wati or Heyy for WhatsApp (checked December 2026).",
    faqs: [
      { q: "Is there free email marketing software?", a: "Yes. Brevo's free plan sends 300 emails a day, MailerLite's covers 250 subscribers and 2,500 emails a month, and beehiiv's covers up to 2,500 newsletter subscribers (official sites, December 2026)." },
      { q: "Which email marketing tool is best for Shopify stores?", a: "Omnisend and Privy are built for e-commerce: pop-ups, abandoned-cart flows and SMS. Omnisend has a free plan (250 contacts, 500 emails a month) and paid plans from $16 a month." },
      { q: "Can I send WhatsApp marketing campaigns?", a: "Brevo includes WhatsApp campaigns only on its Professional plan ($499 a month). Dedicated tools like Wati and Heyy are built around the WhatsApp Business API; Heyy adds an AI agent that answers messages." },
    ],
    keyword: { primary: "best email marketing software for small business", volume: 260, kd: 52 },
  },
  ecommerce: {
    title: "Best E-commerce Platforms & Tools for Online Sellers",
    h1: "Best e-commerce platforms and tools for online sellers",
    description: "Compare Shopify, Printify, Spocket, Gorgias, Pricefy and Goflow: store builder, print-on-demand, dropshipping, helpdesk and price monitoring.",
    intro: "Most online sellers start with a store platform. Shopify costs from $29 a month (Basic, billed annually). Add a product source (print-on-demand like Printify or dropshipping suppliers like Spocket), a helpdesk such as Gorgias, and Pricefy to watch competitor prices (free for 50 SKUs). Prices checked December 2026.",
    faqs: [
      { q: "How much does Shopify cost?", a: "Shopify Basic is $29 a month billed annually or $39 billed monthly, after a 3-day free trial and 3 months at $1 a month (shopify.com, December 2026). Card fees start at 2.9% + 30¢ in the US." },
      { q: "How do I track competitor prices for my online store?", a: "A price-monitoring tool such as Pricefy checks competitor sites and marketplaces like Amazon and can reprice your products automatically. Its free plan covers 50 SKUs; paid plans start at $37 a month billed annually." },
    ],
  },
  "website-no-code": {
    title: "Best Website Builders for Small Business ({year})",
    h1: "Best website builders for small businesses",
    description: "Compare Webflow, Wix, Squarespace, Framer, Durable and Lovable: AI website builders, free plans and verified starting prices.",
    intro: "Wix and Framer have free plans; paid plans start at about $17 a month at Wix (Light, billed yearly), $19 at Squarespace (Basic, billed annually) and $22 at Durable (Launch, billed yearly). Durable and Lovable build a first version from a text prompt with AI. To sell to several countries, add Clonable to translate your site or Geo Targetly to show each country its own content (checked December 2026).",
    faqs: [
      { q: "What is the cheapest website builder for a small business?", a: "Wix, Framer and Durable all have free plans with limits. Paid plans start around $10 a month at Framer, about $17 at Wix and $19 at Squarespace (official sites, December 2026)." },
      { q: "Can AI build my business website?", a: "Yes. Durable generates a site with a CRM and booking from a short description, and Lovable builds full web apps from a prompt. You can then edit text, images and pages yourself." },
      { q: "How do I translate my website for customers in other countries?", a: "Use a translation layer such as Clonable, which clones and translates your site with AI into 140+ languages and keeps it in sync, with SEO-friendly language versions." },
    ],
  },
  "customer-support": {
    title: "Best AI Customer Support Software for Small Business",
    h1: "Best AI customer support and live chat software",
    description: "Compare Tidio, Chatbase, eDesk, Algomo and Weav: AI support agents, live chat and helpdesks for online sellers, with verified prices.",
    intro: "AI support agents now answer most routine questions before a human sees them. Tidio combines live chat and an AI agent for small stores. Chatbase builds an AI agent trained on your content (from $32 a month billed annually). eDesk is a helpdesk built for marketplace sellers on Amazon, eBay and Shopify (from $45 per seat). Algomo has a free plan and answers on WhatsApp, Instagram and web chat (checked December 2026).",
    faqs: [
      { q: "What is the best customer support software for e-commerce?", a: "If you sell on several marketplaces, a helpdesk that pulls in order data from Amazon, eBay and your store, such as eDesk, saves the most time. Small stores can start with live chat plus an AI agent, such as Tidio." },
      { q: "Can an AI chatbot answer customers in other languages?", a: "Yes. Multilingual AI agents such as Algomo answer in the customer's language. Check each vendor's language list before you rely on it for a market." },
    ],
  },
  "creator-digital-products": {
    title: "Best Tools for Creators & Digital Products",
    h1: "Best tools for creators and digital product sellers",
    description: "Compare Audiorista, WebinarGeek, AhaSlides and Eurekaa: branded apps, webinars, interactive sessions and course research for creators and digital products.",
    intro: "Creators who sell courses, memberships or content usually need a place to deliver it, a way to run live sessions and a steady content engine. Audiorista builds branded iOS, Android and web apps (Demo $29 a month; Lite $240 a month with a 30-day free trial), WebinarGeek runs live and automated webinars (Premium €59 a month billed yearly) and AhaSlides adds polls and quizzes (free for up to 50 participants). Eurekaa checks demand before you build a course (from $14 a month billed annually) and AuthoredUp helps you write on LinkedIn (from $16.63 a month billed yearly). Prices checked December 2026.",
    faqs: [
      { q: "How can I launch my own app for my courses or podcast?", a: "Audiorista lets you publish a branded iOS, Android and web app without code and keep control of subscriptions and user data. Real branded apps start on the Lite plan at $240 a month, with a 30-day free trial (official site, December 2026)." },
      { q: "Is there a free tool for interactive sessions?", a: "Yes. AhaSlides has a free plan for live sessions with up to 50 participants, with polls, quizzes and Q&A. Paid plans start at $7.95 a month billed yearly." },
    ],
  },
  "domains-hosting": {
    title: "Best Web Hosting & Domains for Small Business",
    h1: "Best domains and web hosting for small businesses",
    description: "Compare Hostinger, Namecheap, Cloudways and Kinsta: domain names, shared and WordPress hosting and managed cloud servers, with verified prices.",
    intro: "Most new companies need a domain, business email and a simple site first. Hostinger starts at $2.99 a month on a 48-month term (renews at $10.99) and Namecheap shared hosting at $2.11 a month billed yearly. Growing stores and agencies move to managed hosting: Cloudways servers start at $14 a month billed hourly, and Kinsta runs premium managed WordPress from $70 a month for two sites. Prices checked December 2026.",
    faqs: [
      { q: "What is the cheapest way to host a small business website?", a: "Shared hosting. Namecheap Stellar starts at $2.11 a month billed yearly and Hostinger Premium at $2.99 a month on a 48-month term. Check renewal prices: Hostinger renews at $10.99 a month (official sites, December 2026)." },
      { q: "When should I move to managed hosting?", a: "When your site makes money or gets steady traffic. Cloudways lets you scale servers hourly from $14 a month, and Kinsta handles WordPress for you with 24/7 support." },
    ],
  },
  "marketplace-seller-tools": {
    title: "Best Amazon Seller Tools Compared",
    h1: "Best Amazon and marketplace seller tools",
    description: "Compare Helium 10, SellerApp and sellerboard: product and keyword research, listings, PPC automation and true profit analytics for Amazon sellers.",
    intro: "Selling on Amazon from abroad takes three things: finding products and keywords, running ads, and knowing your real profit after fees. Helium 10 covers research, listings and ads from $129 a month, SellerApp has a free plan and PPC automation from $149 a month, and sellerboard tracks true profit from $15 a month with a 1-month free trial. Prices checked December 2026.",
    faqs: [
      { q: "Is there a free Amazon seller tool?", a: "Yes. SellerApp has a freemium plan with no card required, and sellerboard offers a 1-month free trial (official sites, December 2026)." },
      { q: "Do I need Helium 10 to start selling on Amazon?", a: "No. It is the most complete suite, but at $129 a month it pays off once you sell regularly. Many new sellers start with a free plan and a profit tracker." },
    ],
  },
  "business-phone": {
    title: "Best Business Phone Systems & Virtual Numbers",
    h1: "Best business phone systems and virtual numbers",
    description: "Compare Aircall, Quo (OpenPhone), RingCentral and Zadarma: cloud phone systems, local virtual numbers and AI call features for small teams.",
    intro: "A local phone number builds trust when you sell abroad, and a cloud phone system lets your team answer from anywhere. Quo starts at $15 per user a month billed annually, RingCentral at $20 per user a month paid annually, and Aircall at $30 per license a month with 250+ integrations. Zadarma offers a free cloud PBX and virtual numbers priced per country. Prices checked December 2026.",
    faqs: [
      { q: "How can I get a US or UK phone number from abroad?", a: "Use a cloud phone provider with virtual numbers. Quo gives a US or Canadian number from $15 per user a month billed annually, and Aircall and Zadarma offer local numbers in many countries (official sites, December 2026)." },
      { q: "Which business phone works with my CRM?", a: "Aircall has 250+ integrations, including HubSpot, Salesforce and Pipedrive, so calls and notes sync automatically." },
    ],
  },
  productivity: {
    title: "Best Productivity & E-signature Tools",
    h1: "Best productivity, scheduling and e-signature tools",
    description: "Compare ClickUp, Miro, Cal.com, Granola, signNow and Signeasy: project management, whiteboards, scheduling, AI meeting notes and e-signatures.",
    intro: "Small teams usually need four things: a place to manage work (ClickUp, or Miro for visual planning from $8 per member a month), a booking page (Cal.com is free for individuals), AI meeting notes (Granola has a free plan) and e-signatures. signNow starts at $8 a month billed annually and Signeasy at $7 a month (checked December 2026).",
    faqs: [
      { q: "What is the cheapest e-signature tool?", a: "Signeasy Personal starts at $7 a month billed annually (limited-time discount; list price $10), and signNow Business at $8 a month billed annually with unlimited users and 100 invites a year (official sites, December 2026)." },
      { q: "Is there a free scheduling tool?", a: "Yes. Cal.com is free for individuals with unlimited booking links and calendars. Team features start at $12 per user a month billed yearly." },
    ],
  },
  "security-compliance": {
    title: "GDPR, Cookie Consent & Password Tools",
    h1: "Best compliance and security tools for small businesses",
    description: "Compare 1Password, Termly and Papermark: password management, GDPR cookie consent and privacy policies, and secure data rooms.",
    intro: "Selling across borders means following privacy laws like GDPR in Europe and CCPA in California. Termly generates privacy policies and a cookie-consent banner (free plan; paid from $10 per website a month billed annually). 1Password keeps team passwords safe, and Papermark shares documents and data rooms with tracking (free plan; Pro from €24 a month). Prices checked December 2026.",
    faqs: [
      { q: "Do I need a cookie banner on my website?", a: "If visitors from the EU or UK use your site and you set non-essential cookies (analytics or advertising), you generally need their consent first. A consent manager such as Termly shows the banner and records consent." },
    ],
  },
  "seo-social": {
    title: "Best SEO & Social Media Tools for Small Business",
    h1: "Best SEO and social media management tools",
    description: "Compare Semrush, Search Atlas, Hootsuite and Buffer: keyword research, AI search visibility and post scheduling, with verified prices.",
    intro: "To be found on Google and in AI answers, start with an SEO tool: Semrush has a free plan (10 reports a day) and paid plans from $117.33 a month billed annually; Search Atlas starts at $99 a month and adds OTTO, an AI agent that applies on-page SEO fixes to your site. To publish on social media, Buffer is free for 3 channels and then $5 per channel a month; Hootsuite starts at $69 per user a month for teams (checked December 2026).",
    faqs: [
      { q: "Is there a free SEO tool for small businesses?", a: "Semrush has a free plan with 10 reports a day, enough to check a few keywords and competitors. Full keyword research and site audits need a paid plan, from $117.33 a month billed annually (semrush.com, December 2026)." },
      { q: "What is the cheapest social media scheduling tool?", a: "Buffer's free plan covers 3 channels. Paid plans cost $5 per channel a month billed annually, or $6 monthly (buffer.com, December 2026)." },
      { q: "Buffer or Hootsuite?", a: "Buffer is simpler and cheaper for a few channels. Hootsuite starts at $69 per user a month billed annually, with a 14-day free trial; its Standard plan and above add a unified inbox and social listening." },
      { q: "How do I show up in AI search like ChatGPT?", a: "Clear pages that answer real questions, with structured data and mentions on trusted sites, help. Semrush and Search Atlas both track how your brand appears in AI-generated answers." },
    ],
  },
  "app-growth": {
    title: "Best App Growth & Marketing Tools (ASO, Analytics)",
    h1: "Best app growth and marketing tools for mobile apps",
    description: "Compare AppTweak, MobileAction, Appfigures, Amplitude, AppsFlyer, RevenueCat and OneSignal: ASO, analytics, attribution, subscriptions and push.",
    intro: "Mobile apps grow with a small stack: an ASO tool for organic downloads (MobileAction from $12.5 a month billed yearly, AppTweak from $79 a month, Appfigures with a free plan), product analytics (Amplitude free up to 2 million events a month, Mixpanel free up to 1 million), attribution for paid campaigns (AppsFlyer charges $0.07 per conversion after 12,000 free ones), a subscription platform (RevenueCat is free up to $2,500 in monthly tracked revenue, then 1%) and push notifications (OneSignal has a free plan; Growth from $19 a month). Prices checked December 2026 on the official sites.",
    faqs: [
      { q: "What is the cheapest ASO tool?", a: "Appfigures has a free Starter plan, and MobileAction's Lite plan costs $15 a month or $12.5 a month billed yearly (100 keywords, 5 apps). AppTweak starts at $79 a month with a 7-day free trial (official sites, December 2026)." },
      { q: "RevenueCat, Adapty or Qonversion?", a: "All three manage in-app subscriptions and paywalls and are free up to a revenue threshold: RevenueCat up to $2,500 in monthly tracked revenue (then 1%), Adapty under $5,000 (then 1%) and Qonversion up to $7,000 (then 0.8% of all tracked revenue)." },
      { q: "Do I need a mobile attribution tool?", a: "Only if you run paid campaigns and need to know which ads bring installs. AppsFlyer's first 12,000 conversions are free, then $0.07 each; Adjust's Base plan is free for the first year up to 1,500 conversions a month. Organic installs aren't charged by AppsFlyer." },
    ],
  },
  "ai-tools": {
    title: "Best AI Tools for Small Business: Agents & Voice",
    h1: "Best AI tools and AI agents for small businesses",
    description: "Compare AI assistants and agents (Sintra, Lindy, Fyxer, Julius) with ElevenLabs, Gamma and AdCreative.ai for voice, slides and ads. Verified prices.",
    intro: "Small businesses get the fastest wins from AI that replaces a specific job: ElevenLabs for voiceovers and dubbing, Gamma for presentations, AdCreative.ai or Superscale for ad creatives, Fyxer for drafting email replies (free plan; Pro from $37 a month billed annually) and Julius for data analysis (from $16 a month billed annually). AI agent platforms such as Lindy ($49.99 per active user a month) and Sintra run whole workflows (prices checked December 2026).",
    faqs: [
      { q: "What is an AI agent for business?", a: "Software that carries out multi-step tasks for you, such as answering emails, booking meetings or updating your CRM, instead of only answering questions. Lindy, Viktor and Sintra are examples." },
      { q: "Are there free AI tools for small businesses?", a: "Yes. Fyxer and Julius have free plans with monthly credits, and Superscale gives 3 free ad credits a day (official sites, December 2026). Paid plans add more credits and team features." },
    ],
  },
  "lead-data": {
    title: "Best B2B Lead Data & Enrichment Tools",
    h1: "Best B2B lead data and enrichment tools",
    description: "Compare Apollo.io, Hunter, Snov.io, Snitcher and Grape Leads: find decision-makers, verify B2B emails and see which companies visit your site.",
    intro: "Lead data tools find the decision-makers at a company and check their emails before you reach out. Apollo.io, Hunter and Snov.io all have free plans; paid plans start at $34 a month at Hunter, $36.75 at Snov.io and $49 per user at Apollo.io (all billed annually). Snitcher shows which companies visit your website, from $49 a month billed annually, and Grape Leads finds local businesses without a website (checked December 2026).",
    faqs: [
      { q: "Which B2B lead data tools have a free plan?", a: "Apollo.io, Hunter and Snov.io. Hunter's free plan includes 50 credits a month, and Snov.io's free trial plan gives 50 credits and 100 recipients (official sites, December 2026)." },
      { q: "What is the difference between an email finder and a lead database?", a: "An email finder such as Hunter looks up and verifies work emails for companies you already know. A lead database such as Apollo.io lets you search people by job title, industry and company size and then contact them." },
      { q: "Can I see which companies visit my website?", a: "Yes. Snitcher matches website traffic to companies so you can follow up with the ones showing interest. It starts at $49 a month billed annually, with a 14-day free trial and no card needed." },
    ],
  },
  "cold-email-deliverability": {
    title: "Cold Email Deliverability Tools: Send & Warm Up",
    h1: "Best tools for cold email deliverability",
    description: "Compare Instantly, Smartlead, lemlist, Woodpecker and Warmup Inbox: send cold email at scale, warm up inboxes and verify lists. Prices checked.",
    intro: "Cold email only works if it lands in the inbox. You need a sending tool, inbox warm-up and a clean list. Smartlead starts at $39 a month, Woodpecker at $39 a month billed monthly, Instantly at $47 a month and lemlist at $55 a month billed yearly; Instantly and Smartlead include unlimited email accounts and warm-up. Warmup Inbox has a free plan, EmailListVerify subscriptions start at €24 a month and ScaledMail sets up Google Workspace mailboxes from $3.50 each a month (checked December 2026).",
    faqs: [
      { q: "What is email deliverability?", a: "The share of your emails that reach the inbox instead of spam. It depends on your domain and mailbox setup (SPF, DKIM and DMARC), your sending volume, the quality of your list and how recipients react." },
      { q: "Do I need email warm-up for cold email?", a: "New mailboxes should build a sending reputation step by step. Instantly, Smartlead and lemlist include warm-up; Warmup Inbox sells it on its own, from a free plan (15 emails a week) to $15 per inbox a month on Basic." },
      { q: "Which cold email tool is cheapest?", a: "Smartlead's Base plan costs $39 a month for 6,000 sends, and Woodpecker starts at $39 a month for 5,000 emails billed monthly. Instantly's Growth plan costs $47 a month with unlimited email accounts and warm-up (official sites, December 2026)." },
    ],
  },
  "linkedin-automation": {
    title: "Best LinkedIn Automation Tools for B2B Sales",
    h1: "Best LinkedIn automation and social selling tools",
    description: "Compare Expandi, Salesflow, Buzz.ai, Taplio and AuthoredUp: automate LinkedIn outreach and write posts that bring in B2B leads. Verified prices.",
    intro: "LinkedIn tools do one of two jobs. Outreach tools send connection requests and message sequences for you: Expandi starts at $79 a month per LinkedIn account billed annually, Buzz.ai at $59 per seat a month billed annually and Salesflow at $99 per seat a month. Content tools help you write posts that bring in leads: AuthoredUp starts at $16.63 a month billed yearly, and Taplio offers a 7-day free trial (checked December 2026).",
    faqs: [
      { q: "Is LinkedIn automation safe for my account?", a: "LinkedIn limits how many invitations and messages you can send, and its user agreement restricts automation, so there is always some risk. Keep daily volumes low, personalise your messages and stop if LinkedIn shows a warning." },
      { q: "Which LinkedIn automation tools have a free trial?", a: "Expandi and Salesflow offer 7-day free trials, and Salesflow needs no card. Buzz.ai is free to start (official sites, December 2026)." },
      { q: "Do I need an outreach tool or a content tool?", a: "Use an outreach tool such as Expandi or Salesflow to start conversations with people you choose. Use a content tool such as AuthoredUp or Taplio if you want buyers to come to you through your posts. Many founders use one of each." },
    ],
  },
  "ai-search-visibility": {
    title: "Best AI Search Visibility Tools for GEO & AEO",
    h1: "Best AI search visibility tools for GEO and AEO",
    description: "Compare Alli AI, BabyLoveGrowth and SEOSpace: get found and cited by ChatGPT, Perplexity and Google AI answers, and track your AI visibility.",
    intro: "GEO (generative engine optimisation) and AEO (answer engine optimisation) help AI assistants find, understand and cite your website. Alli AI applies technical SEO, AEO and GEO fixes automatically and serves pre-rendered pages to AI crawlers, with a 10-day free trial. BabyLoveGrowth writes and publishes articles and tracks visibility on Google, ChatGPT and Perplexity, from $59 a month. SEOSpace tracks AI visibility for Squarespace sites from $19 per site a month (checked December 2026).",
    faqs: [
      { q: "What is the difference between SEO, GEO and AEO?", a: "SEO helps you rank in classic search results. GEO and AEO help AI tools such as ChatGPT, Perplexity and Google's AI answers pick up and cite your content. The basics overlap: clear answers, well-structured pages and pages that crawlers can read." },
      { q: "Can I track whether ChatGPT mentions my brand?", a: "Yes. BabyLoveGrowth tracks visibility on Google, ChatGPT and Perplexity, and SEOSpace tracks AI visibility for Squarespace sites." },
      { q: "How much do AI search visibility tools cost?", a: "SEOSpace starts at $19 per site a month and BabyLoveGrowth at $59 a month for 30 articles. Alli AI starts at $249 a month billed annually ($299 monthly) for 5 sites, with a 10-day free trial (official sites, December 2026)." },
    ],
  },
  "website-translation": {
    title: "Website Localization Software for Going Global",
    h1: "Website localization software for international growth",
    description: "Compare Weglot, WPML, Clonable, Localize and Geo Targetly: translate your website, handle multilingual SEO and show each country the right version.",
    intro: "To sell in a new country, your website needs the local language, and search engines need to find each version. Weglot works on 70+ platforms, with a free plan and paid plans from €15 a month; WPML is the WordPress option from €39 a year; Clonable has a free plan and paid plans from €49 a month. Localize suits larger SaaS companies, from $25,000 a year. Geo Targetly shows each visitor the right country version, from $9 a month billed yearly (checked December 2026).",
    faqs: [
      { q: "What is the cheapest way to translate my website?", a: "Weglot and Clonable both have free plans: Weglot's covers 2,000 words in 1 language and Clonable's 20 translated pages. On WordPress, WPML starts at €39 a year (official sites, December 2026)." },
      { q: "Which translation tool is best for WordPress and WooCommerce?", a: "WPML runs inside WordPress and translates WooCommerce products, checkout and emails; its Multilingual CMS plan costs €99 a year for 3 sites. Weglot also connects to WordPress and WooCommerce and is quicker to set up, but it charges by word quota." },
      { q: "Do translated pages help with international SEO?", a: "Yes, if search engines can find each language version. Weglot and Clonable create separate language URLs, Clonable adds hreflang tags, and WPML adds SEO settings for each language." },
    ],
  },
  "employee-monitoring": {
    title: "Employee Monitoring & Workforce Analytics Tools",
    h1: "Best employee monitoring and workforce analytics tools",
    description: "Compare Insightful, Hubstaff, Time Doctor, ActivTrak, DeskTime and Mera Work: time tracking, activity insights and workload analytics for remote teams.",
    intro: "Employee monitoring tools track time and activity, so you can see workload, capacity and where time goes in remote or hybrid teams. ActivTrak is free for up to 3 workers; paid plans start at $3 per user a month at Mera Work, $4.99 per seat at Hubstaff, $6.42 per user at DeskTime, $8 per seat at Insightful, $10 per worker at ActivTrak and $12 per user at Time Doctor (all billed annually). Always tell your team what is tracked and check local law first (checked December 2026).",
    faqs: [
      { q: "Is employee monitoring legal?", a: "It depends on the country. Many places, including the EU and the UK, require you to tell employees what you track and why, and features such as screenshots need extra care. Check local law and your employment contracts before you roll out a tool." },
      { q: "Which employee monitoring tool has a free plan?", a: "ActivTrak is free for up to 3 workers, Hubstaff has a free plan for 1 seat and Team Pulse has a free plan for 2 projects. Most of the others offer a 14-day free trial without a card (official sites, December 2026)." },
      { q: "Time tracking or workforce analytics: which do I need?", a: "Time tracking (Hubstaff, DeskTime, Time Doctor) records hours for billing, payroll and projects. Workforce analytics (ActivTrak, Insightful) looks at patterns across the team, such as workload, focus time and capacity." },
    ],
  },
  "spend-management": {
    title: "Best Spend Management Software & Corporate Cards",
    h1: "Best spend management software and corporate cards",
    description: "Compare Ramp, Brex, Pleo, Payhawk, Spendesk and Soldo: company cards, receipt capture and approvals, and which countries each one accepts.",
    intro: "Spend management software gives staff company cards with limits, collects receipts and syncs spending to your accounting. Ramp and Brex have free plans but only accept companies registered in the US. In the UK and Europe, Pleo starts at £8 per user a month and Soldo at £27 a month + VAT for prepaid cards. Payhawk starts at $449 a month and Spendesk is quote-only, both aimed at larger finance teams. None of them issue cards to companies registered in Türkiye or the UAE (checked December 2026).",
    faqs: [
      { q: "What is spend management software?", a: "Software that combines company cards, expense approvals, receipt capture and accounting sync, so you control what staff spend before it happens instead of chasing expense reports afterwards." },
      { q: "Can a non-US company use Ramp or Brex?", a: "No. Ramp and Brex only accept companies registered in the US with a US EIN and a physical US address; Brex adds foreign companies only as subsidiaries of a US company. A UK or EU company can look at Pleo, Payhawk or Spendesk." },
      { q: "Which spend management tools are free?", a: "Ramp's free plan and Brex's Essentials plan cost $0 per user a month. Paid plans start at $15 per user a month at Ramp (Plus, plus a platform fee) and $12 at Brex (Premium). Pleo starts at £8 per user a month (official sites, December 2026)." },
      { q: "Can a company in Türkiye or the UAE get corporate cards from these tools?", a: "No. Pleo, Payhawk and Spendesk only issue cards to companies registered in the UK, the EU/EEA or the US, and Soldo to companies in the UK or EU/EEA. Payhawk and Spendesk let other companies use their software without cards. Another route is to set up a UK Ltd and apply with that company." },
    ],
  },
  "sales-tax-vat": {
    title: "Sales Tax & VAT Software and Merchant of Record",
    h1: "Best sales tax, VAT and merchant of record tools",
    description: "Compare Avalara, Quaderno, Anrok, Fonoa and Paddle: calculate and file sales tax and VAT, or let a merchant of record handle the tax for you.",
    intro: "If you sell online to customers in other states or countries, you may have to collect and file their sales tax or VAT. Tax software calculates and files it for you: Quaderno starts at $24 a month billed annually, Anrok at $100 per market a month and Avalara at $69 per US state a month; Fonoa is quote-only for large platforms. A merchant of record such as Paddle sells for you and takes on the tax itself, for 5% + 50¢ per transaction with no monthly fee (checked December 2026).",
    faqs: [
      { q: "What is a merchant of record?", a: "The company that legally sells your product to the customer. A merchant of record such as Paddle runs checkout, collects and pays sales tax and VAT in its own name and handles refunds and chargebacks, so you don't register for tax in every country." },
      { q: "Should I use tax software or a merchant of record?", a: "With tax software (Avalara, Quaderno, Anrok) you stay the seller: you register where needed and the tool calculates and files. A merchant of record takes the tax off your hands, which is simpler for software and digital products but costs a percentage of every sale." },
      { q: "Which sales tax tool is cheapest for a small online business?", a: "Quaderno starts at $24 a month billed annually ($29 monthly), with a 7-day free trial. Paddle has no monthly fee and charges 5% + 50¢ per transaction. Avalara's published plans start at $69 per state a month with a 3-state minimum (official sites, December 2026)." },
      { q: "Can a Turkish company use Paddle?", a: "Yes. Paddle works with software businesses in every country except a published list of unsupported countries, and Türkiye is not on it. It sells software and digital products only, not physical goods." },
    ],
  },
  "payroll-hr": {
    title: "Best Payroll & HR Software for Small Businesses",
    h1: "Best payroll and HR software for small businesses",
    description: "Compare Gusto, Rippling, BambooHR, Personio and HiBob: run payroll, onboard staff and manage time off. Prices and payroll countries checked.",
    intro: "Payroll and HR software keeps employee records, time off and onboarding in one place and pays your staff correctly. In the US, Gusto starts at $49 a month + $6 per person, BambooHR at $10 per employee a month (payroll is a US-only add-on) and Rippling at $8 per employee a month plus a base fee. Personio suits European SMBs, with native payroll in Germany, and HiBob runs native payroll in the US and UK; both are quote-only. To employ staff in a country where you have no company, use an Employer of Record instead (checked December 2026).",
    faqs: [
      { q: "Which payroll software works outside the US?", a: "Personio runs native payroll in Germany, and HiBob in the US and UK. Gusto and BambooHR payroll only cover the US. Rippling runs native payroll in a limited set of countries and also offers an Employer of Record in 115 countries." },
      { q: "What is the difference between HR software and payroll software?", a: "HR software (BambooHR, Personio, HiBob) stores employee records, time off, hiring and performance. Payroll software calculates pay and taxes and files them. Gusto and Rippling do both, and BambooHR adds US payroll as an add-on." },
      { q: "How much does payroll software cost?", a: "Gusto starts at $49 a month plus $6 per person, BambooHR at $10 per employee a month and Rippling at $8 per employee a month plus a monthly base fee. Personio and HiBob only give quotes (official sites, December 2026)." },
      { q: "Payroll software or an Employer of Record?", a: "Use payroll software when you have your own company in the country where people work. If you don't, an Employer of Record such as Deel or Remote employs them for you." },
    ],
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
  const s = categorySeo[slug];
  // "{year}" in a title becomes the current year at build time, so it never shows a past year.
  if (s) return { ...s, title: s.title.replace("{year}", String(new Date().getUTCFullYear())) };
  return fallback(name, description, toolNames);
}

/** A category needs at least this many tools to be indexed (avoid thin "best of" pages). */
export const MIN_TOOLS_TO_INDEX = 2;
/** Pages that are always noindex (they set robots: { index: false }); never list them in a sitemap. */
export const NOINDEX_PATHS = ["/find", "/de/finder", "/badges", "/admin"];
