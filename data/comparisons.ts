/**
 * Head-to-head comparison pages. Only pairs where BOTH tools were checked on
 * their official sites are listed, so every row on the page is sourced.
 * `keyword` = Semrush US data (2026-12-16) where we pulled it.
 */
export interface Comparison {
  slug: string;
  a: string;
  b: string;
  keyword?: { phrase: string; volume: number; kd: number };
  /** Extra "choose X if" reasons. Each must restate facts from the tools' verified profiles. */
  reasons?: { a?: string[]; b?: string[] };
}

export const comparisons: Comparison[] = [
  {
    slug: "otter-vs-fireflies", a: "otter", b: "fireflies",
    reasons: {
      a: ["you want live transcription with speaker names and AI chat across meetings", "you want Pro from $8.33 a month billed annually"],
      b: ["you want unlimited transcription on the free plan", "you need 100+ languages"],
    },
  },
  {
    slug: "granola-vs-otter", a: "granola", b: "otter",
    reasons: {
      a: ["you want notes without a bot joining the call", "you also take notes in person"],
      b: ["you want a bot that joins Zoom, Teams and Google Meet automatically", "you want 300 free transcription minutes a month"],
    },
  },
  {
    slug: "later-vs-sprout-social", a: "later", b: "sprout-social",
    reasons: {
      a: ["you plan visual content for Instagram and TikTok", "you want a lower price, from $18.75 a month billed yearly"],
      b: ["your team needs reporting, listening and approvals", "you want a 30-day free trial with no card"],
    },
  },
  {
    slug: "later-vs-metricool", a: "later", b: "metricool",
    reasons: {
      a: ["you want a visual calendar built for Instagram, TikTok and Pinterest", "you want a 14-day free trial"],
      b: ["you want a free plan", "you manage several brands and want ads analytics too"],
    },
  },
  {
    slug: "uptimerobot-vs-better-stack", a: "uptimerobot", b: "better-stack",
    reasons: {
      a: ["you want the most free monitors: 50 at 5-minute checks", "you want simple setup in minutes"],
      b: ["you need phone alerts and on-call scheduling", "you want logs and error tracking next to uptime"],
    },
  },
  {
    slug: "uptimerobot-vs-statuscake", a: "uptimerobot", b: "statuscake",
    reasons: {
      a: ["you want more free monitors (50)", "you want status pages on an affordable paid plan"],
      b: ["you want SSL and domain monitoring on the free plan", "you prefer paying in pounds, from £12.49 a month billed annually"],
    },
  },
  {
    slug: "truereview-vs-senja", a: "truereview", b: "senja",
    reasons: {
      a: ["you want more Google reviews for a local or service business", "you want automated review requests after every job"],
      b: ["you want video and text testimonials on your website", "you want a free plan with 15 testimonials"],
    },
  },
  {
    slug: "reditus-vs-rewardful", a: "reditus", b: "rewardful",
    reasons: {
      a: ["you sell B2B SaaS and want access to a marketplace of B2B affiliates", "you want hands-on support"],
      b: ["you bill through Stripe and want two-way sync", "you want a lower entry price, from $49 a month"],
    },
  },
  {
    slug: "guideflow-vs-storylane", a: "guideflow", b: "storylane",
    reasons: {
      a: ["you want unlimited viewers on the free plan and video or GIF export", "you want Solo for one person from $35 a month billed yearly"],
      b: ["you want personalisation tokens for names, logos and currencies", "you want Salesforce integration on a higher plan"],
    },
  },
  {
    slug: "guideflow-vs-navattic", a: "guideflow", b: "navattic",
    reasons: {
      a: ["you want a low-cost paid plan for one person", "you want AI translation of demos"],
      b: ["you want A/B testing and account identification", "your sales team uses Gong, Salesloft or Outreach"],
    },
  },
  {
    slug: "convert-vs-vwo", a: "convert", b: "vwo",
    reasons: {
      a: ["you want published prices, from $299 a month billed annually", "you want privacy-first A/B testing"],
      b: ["you want testing, personalisation and heatmaps in one platform", "you want a 30-day free trial"],
    },
  },
  {
    slug: "page-pulse-vs-hotjar", a: "page-pulse", b: "hotjar",
    reasons: {
      a: ["you want simple page analytics with AI insights instead of reports", "you track a few key pages"],
      b: ["you want session replays, funnels and surveys", "you want a free plan with 200,000 monthly sessions"],
    },
  },
  {
    slug: "page-pulse-vs-microsoft-clarity", a: "page-pulse", b: "microsoft-clarity",
    reasons: {
      a: ["you want AI answers about your key pages and support from the vendor", "you want plans by number of pages"],
      b: ["you want heatmaps and recordings free, with no traffic limits", "you run many sites"],
    },
  },
  {
    slug: "orateur-vs-rosie", a: "orateur", b: "rosie",
    reasons: {
      a: ["your business is outside the US and Canada", "you want a free phone number and WhatsApp on Pro"],
      b: ["you're in the US or Canada and want English and Spanish", "you want iOS and Android apps and your own area code"],
    },
  },
  {
    slug: "audiorista-vs-passion-io", a: "audiorista", b: "passion-io",
    reasons: {
      a: ["you publish audio, video or text such as podcasts, audiobooks or courses", "you want a 30-day free trial"],
      b: ["you run coaching programmes with check-ins and challenges", "you want an AI coach in your app"],
    },
  },
  {
    slug: "revenuecat-vs-adapty", a: "revenuecat", b: "adapty",
    reasons: {
      a: ["you want the most integrations, including AppsFlyer, Adjust, Amplitude and Braze", "you sell on iOS, Android, the web and more from one backend"],
      b: ["you stay free longer, under $5,000 a month in revenue", "you want a paywall builder with 50+ templates and an AI generator"],
    },
  },
  {
    slug: "appsflyer-vs-adjust", a: "appsflyer", b: "adjust",
    reasons: {
      a: ["you want a published price, $0.07 per conversion after 12,000 free", "you need fraud protection and SKAN tools in one place"],
      b: ["you want iOS and SKAN measurement included at no extra charge", "you want data stored in Germany, the Netherlands or the US"],
    },
  },
  {
    slug: "amplitude-vs-mixpanel", a: "amplitude", b: "mixpanel",
    reasons: {
      a: ["you want a bigger free plan, 2 million events a month", "you're an eligible startup and want a free year of Growth"],
      b: ["you need warehouse connectors for Snowflake, BigQuery and more", "you want open-source SDKs and published Growth prices"],
    },
  },
  {
    slug: "apptweak-vs-mobileaction", a: "apptweak", b: "mobileaction",
    reasons: {
      a: ["you track keywords in many countries (100+)", "you want App Store Connect and Google Play Console data next to rankings"],
      b: ["you want the lowest price, from $12.5 a month billed yearly", "you want AI keyword suggestions and a metadata optimisation tool"],
    },
  },
  {
    slug: "onesignal-vs-braze", a: "onesignal", b: "braze",
    reasons: {
      a: ["you want a free plan and self-serve prices, Growth from $19 a month", "you're a small or mid-size app adding push fast"],
      b: ["you run cross-channel lifecycle marketing with WhatsApp and SMS", "you have a CRM team and can sign an annual contract"],
    },
  },
  {
    slug: "ahrefs-vs-semrush", a: "ahrefs", b: "semrush",
    reasons: {
      a: ["you mainly research backlinks and competitors' content", "you want API and MCP access on every plan"],
      b: ["you want a free plan to start, with 10 reports a day", "you also need social media and market research in one tool"],
    },
  },
  {
    slug: "semrush-vs-se-ranking", a: "semrush", b: "se-ranking",
    reasons: {
      a: ["you need the broadest all-in-one SEO and competitor research", "you want a free plan before paying"],
      b: ["you want daily rank tracking at a lower price (Core from $103.20/month)", "you want a 14-day free trial without a card"],
    },
  },
  {
    slug: "edesk-vs-gorgias", a: "edesk", b: "gorgias",
    reasons: {
      a: ["you sell on marketplaces such as Amazon, Kaufland, Bol or Otto and want them in one inbox", "you want replies translated automatically for buyers in many countries"],
      b: ["you sell mainly on your own Shopify, BigCommerce, Magento or WooCommerce store", "you prefer paying by ticket volume instead of per seat (from $10/month)"],
    },
  },
  {
    slug: "alli-ai-vs-semrush", a: "alli-ai", b: "semrush",
    reasons: {
      a: ["you want technical SEO, AEO and GEO fixes pushed to many pages automatically", "you manage several sites (Business from $249/month billed annually covers 5)"],
      b: ["you need keyword, competitor and backlink research in one tool", "you want a free plan to start, with 10 reports a day"],
    },
  },
  {
    slug: "orateur-vs-aircall", a: "orateur", b: "aircall",
    reasons: {
      a: ["you want an AI receptionist that answers every call, books appointments and takes messages", "you are a clinic, salon or local service without a receptionist (from £49/month)"],
      b: ["you have a team making and taking calls and need a full cloud phone system", "you need 250+ integrations such as HubSpot, Salesforce and Zendesk"],
    },
  },
  {
    slug: "ahaslides-vs-gamma", a: "ahaslides", b: "gamma",
    reasons: {
      a: ["you want live polls, quizzes and Q&A during a session", "you present to up to 50 people and want a free plan"],
      b: ["you want AI to create the deck from a prompt", "you need PowerPoint, PDF or Google Slides export"],
    },
  },
  {
    slug: "team-pulse-vs-monday", a: "team-pulse", b: "monday",
    reasons: {
      a: ["you want simple projects plus a deal pipeline with flat team pricing", "you want a free plan with unlimited collaborators"],
      b: ["you need a customisable CRM with lead, contact, deal and account boards", "you want email sequences and 850+ integrations"],
    },
  },
  {
    slug: "leavo-vs-bamboohr", a: "leavo", b: "bamboohr",
    reasons: {
      a: ["you only need leave, time-off and shift management at a low per-user price", "you want a 30-day free trial with full access"],
      b: ["you want a full HR system with hiring, onboarding, time off and reporting", "you hire abroad through its built-in EOR powered by Remote"],
    },
  },
  {
    slug: "similarweb-vs-semrush", a: "similarweb", b: "semrush",
    reasons: {
      a: ["you want to see competitors' website traffic, engagement and marketing channels", "you want country-level traffic data across 100+ countries"],
      b: ["you mainly need SEO and daily keyword rank tracking (500 keywords on the SEO plan)", "you want a free plan to start, then SEO from $117.33/month billed annually"],
    },
  },
  {
    slug: "lindy-vs-marblism", a: "lindy", b: "marblism",
    reasons: {
      a: ["you want one assistant in Slack and iMessage that handles meetings, scheduling and follow-up", "you want to connect 3,000+ apps or any MCP server"],
      b: ["you want AI employees for calls, lead outreach, social posts and SEO articles at one price (from $24/month billed yearly)", "you want unlimited team members without paying per user"],
    },
  },
  {
    slug: "lindy-vs-make", a: "lindy", b: "make",
    reasons: {
      a: ["you want an AI assistant in Slack and iMessage that also takes meeting notes", "you want nothing with outside impact sent without your approval"],
      b: ["you want to build visual no-code workflows across 3,500+ apps, starting on a free plan", "you want unlimited users, with Core from $12/month billed annually"],
    },
  },
  {
    slug: "granola-vs-lindy", a: "granola", b: "lindy",
    reasons: {
      a: ["you mainly need meeting notes without a bot joining your calls", "you want a free plan, or Business at $14 per user/month"],
      b: ["you want an assistant that also handles scheduling, prep and follow-up across 3,000+ apps", "you work in Slack threads or iMessage (from $49.99 per active user/month)"],
    },
  },
  {
    slug: "granola-vs-fyxer", a: "granola", b: "fyxer",
    reasons: {
      a: ["you want meeting notes without a bot joining your calls", "you want a free plan, or Business at $14 per user/month"],
      b: ["you also want an assistant that sorts your inbox and drafts replies in your tone", "you want meetings recorded and notes sent with promised actions (from $37 per person/month billed annually)"],
    },
  },
  // ── Impact / Reditus / Dub tools (checked 2026-12-17) ──
  {
    slug: "leadpages-vs-framer", a: "leadpages", b: "framer",
    reasons: {
      a: ["you build landing pages to collect leads, with unlimited traffic", "you want leads sent to HubSpot, Salesforce, Mailchimp and 200+ tools"],
      b: ["you want a design-led website with a free plan", "you need built-in localization to translate your site"],
    },
  },
  {
    slug: "oneflow-vs-signnow", a: "oneflow", b: "signnow",
    reasons: {
      a: ["you manage contracts end to end: editing, approvals, signing and renewals", "you need EU eIDs such as BankID, MitID or Yes.com"],
      b: ["you just need simple e-signatures at a low price (from $8/month billed annually)", "you want unlimited users"],
    },
  },
  {
    slug: "hunter-vs-apollo", a: "hunter", b: "apollo",
    reasons: {
      a: ["you mainly need to find and verify emails at companies you already know", "you want a cheaper start (from $34/month billed annually) with unlimited team members"],
      b: ["you need a big B2B database to search by industry, country and job title", "you want prospecting and email sequences on one free plan"],
    },
  },
  {
    slug: "snov-io-vs-hunter", a: "snov-io", b: "hunter",
    reasons: {
      a: ["you want email finding plus multichannel email and LinkedIn sequences", "you want unlimited seats, senders and email warm-up on every plan"],
      b: ["you want the simplest email finder and verifier with a free plan (50 credits/month)", "you want an AI Assistant that builds lead lists from a plain-English description"],
    },
  },
  {
    slug: "snov-io-vs-apollo", a: "snov-io", b: "apollo",
    reasons: {
      a: ["you want built-in email warm-up and a simple sales CRM", "you want LinkedIn steps alongside email in the same sequence"],
      b: ["you want to search a large database by industry, country and job title", "you want a free plan with no time limit"],
    },
  },
  {
    slug: "mailerlite-vs-brevo", a: "mailerlite", b: "brevo",
    reasons: {
      a: ["you want a free plan by subscribers (250 subscribers, 2,500 emails a month)", "you also want a simple website and landing pages in the same tool"],
      b: ["you want a free plan by daily sends (300 emails a day) and room for a big contact list", "you also want SMS and WhatsApp campaigns"],
    },
  },
  {
    slug: "omnisend-vs-mailerlite", a: "omnisend", b: "mailerlite",
    reasons: {
      a: ["you run an online store and want abandoned-cart, product and SMS flows built in", "you sell on Shopify, WooCommerce or BigCommerce"],
      b: ["you want the cheapest paid plan (from $10.80/month billed annually)", "you send newsletters and need landing pages and a simple website too"],
    },
  },
  {
    slug: "omnisend-vs-brevo", a: "omnisend", b: "brevo",
    reasons: {
      a: ["your business is an online store and you want e-commerce automations out of the box", "you want email and SMS in one store-focused flow builder"],
      b: ["you want a lower starting price (from $9/month)", "you want WhatsApp campaigns as well as email and SMS"],
    },
  },
  {
    slug: "hubspot-vs-pipedrive", a: "hubspot", b: "pipedrive",
    reasons: {
      a: ["you want a free CRM for up to 2 users to start", "you want live chat, chatbots and marketing tools on the same platform"],
      b: ["you want a simple, visual sales pipeline (from $14 per user/month billed annually)", "your team only needs deal tracking, not marketing or service tools"],
    },
  },
  {
    slug: "hubspot-vs-close", a: "hubspot", b: "close",
    reasons: {
      a: ["you want to start free and add marketing and service hubs later", "you want website live chat and AI agents connected to the CRM"],
      b: ["your sales team lives on the phone and needs calling and SMS built in", "you're a solo seller (Solo plan from $9/month billed annually)"],
    },
  },
  {
    slug: "copper-vs-hubspot", a: "copper", b: "hubspot",
    reasons: {
      a: ["your team works in Gmail and Google Calendar all day: Copper's Chrome extension puts the CRM inside them", "you want to track sales pipelines and client projects in one place (from $23 per seat a month billed annually)"],
      b: ["you want to start free: HubSpot's free CRM covers up to 2 users", "you plan to add marketing and service tools from the same company later"],
    },
  },
  {
    slug: "copper-vs-pipedrive", a: "copper", b: "pipedrive",
    reasons: {
      a: ["your team works in Gmail and Google Workspace all day", "you want project tracking after the deal is won"],
      b: ["you want a lower starting price (from $14 per user/month billed annually)", "you want a visual pipeline with automated follow-up reminders"],
    },
  },
  {
    slug: "wix-vs-squarespace", a: "wix", b: "squarespace",
    reasons: {
      a: ["you want to start on a free plan and upgrade later", "you want flexible drag-and-drop design and bookings on the same site"],
      b: ["you want polished design templates and a simple editor", "you want a 14-day free trial of the full product before paying (from $19/month billed annually)"],
    },
  },
  {
    slug: "framer-vs-webflow", a: "framer", b: "webflow",
    reasons: {
      a: ["you want a fast, design-led site with a low paid plan (from $10/month)", "you need built-in localization to translate your site"],
      b: ["you need a powerful CMS for a content-heavy site (CMS from $25/month billed annually)", "you want fine control over layout, interactions and code"],
    },
  },
  {
    slug: "shopify-vs-wix", a: "shopify", b: "wix",
    reasons: {
      a: ["selling online is the main goal and you want to list on Amazon, eBay, TikTok and Google from one catalog", "you expect to grow the store and need many sales apps"],
      b: ["you mainly need a business website and sell a few products or bookings", "you want to start on a free plan"],
    },
  },
  {
    slug: "sage-vs-xero", a: "sage", b: "xero",
    reasons: {
      a: ["you're a UK business and want accounting with payroll from the same vendor", "you want Making Tax Digital VAT returns from a UK-focused product"],
      b: ["your company is outside the UK (Sage's UK edition only accepts UK businesses)", "you want 1,000+ app integrations and a tool many accountants already use"],
    },
  },
  {
    slug: "kick-vs-quickbooks", a: "kick", b: "quickbooks",
    reasons: {
      a: ["you're a US company and want AI to categorise transactions for you", "you run several entities and need consolidated books"],
      b: ["your accountant already works in QuickBooks", "you want a 30-day free trial of the full product"],
    },
  },
  {
    slug: "remote-vs-deel", a: "remote", b: "deel",
    reasons: {
      a: ["you want no setup, onboarding or platform fees and a locked FX rate each billing cycle", "you need contractor payments in 190+ countries and pay only for contractors active that month"],
      b: ["you want month-to-month terms (Remote's $599 EOR price is on an annual contract)", "you want everything, including contractors from $49 a month, in one HR platform"],
    },
  },
  {
    slug: "remote-vs-oyster", a: "remote", b: "oyster",
    reasons: {
      a: ["you also need global payroll for your own entities (from $19 per employee a month)", "you want misclassification protection for contractors (Contractor Management Plus)"],
      b: ["you want to try contractors free for 30 days, then $29 a month each", "you're a startup or small team hiring your first people abroad"],
    },
  },
  {
    slug: "gusto-vs-deel", a: "gusto", b: "deel",
    reasons: {
      a: ["your company is registered in the US and runs US payroll (from $49 a month + $6 per person)", "you want US federal and state payroll taxes filed for you"],
      b: ["your company is outside the US, or you hire employees in other countries through an EOR", "you want EOR and contractors on one platform"],
    },
  },
  {
    slug: "revolut-business-vs-wise", a: "revolut-business", b: "wise-business",
    reasons: {
      a: ["you want corporate cards for an unlimited team and to accept card payments online and in person", "you want accounting sync with Xero, QuickBooks and Sage plus a Business API"],
      b: ["you don't want a monthly fee (Wise has a one-time set-up fee instead)", "you mainly send and receive international transfers in 40+ currencies"],
    },
  },
  {
    slug: "revolut-business-vs-airwallex", a: "revolut-business", b: "airwallex",
    reasons: {
      a: ["you want to take in-person payments as well as online ones", "your company is registered in the UK, EEA, Switzerland, US, Australia or Singapore"],
      b: ["you want to start free (Explore plan) and collect in 20+ currencies with local account details", "you sell on several marketplaces and want local collection accounts"],
    },
  },
  {
    slug: "soldo-vs-revolut-business", a: "soldo", b: "revolut-business",
    reasons: {
      a: ["you only need prepaid company cards with per-card rules, alongside your existing bank account", "you want dedicated cards for subscriptions and online ads"],
      b: ["you want a full multi-currency business account as well as cards", "your company is in the US, where Soldo isn't available"],
    },
  },
  {
    slug: "zoho-books-vs-xero", a: "zoho-books", b: "xero",
    reasons: {
      a: ["you want a free plan to start (1 user plus your accountant)", "you're in the UAE or Germany and want a local edition for FTA tax or e-invoicing"],
      b: ["your accountant already works in Xero (popular in the UK)", "you want Xero's large app marketplace"],
    },
  },
  {
    slug: "zoho-books-vs-quickbooks", a: "zoho-books", b: "quickbooks",
    reasons: {
      a: ["you want a free plan with invoices, expenses and bank reconciliation", "your company is outside the US and needs a local edition"],
      b: ["you're a US business and your accountant uses QuickBooks", "you want a 30-day free trial of the full product"],
    },
  },
  {
    slug: "shopify-vs-square", a: "shopify", b: "square",
    reasons: {
      a: ["you mainly sell online and want to list on Amazon, eBay, TikTok and Google from one catalog", "your business isn't in one of Square's 8 card-processing countries"],
      b: ["you mainly sell in person and want to start free, paying only processing fees", "you want POS, invoices and bookings in one app"],
    },
  },
  {
    slug: "lovable-vs-webflow", a: "lovable", b: "webflow",
    reasons: {
      a: ["you want to build a web app or tool by chatting, with no code", "you want unlimited collaborators on a credit-based plan"],
      b: ["you want a marketing website with a visual designer and CMS (site plans from $15/month billed annually)", "you want to start free on a webflow.io subdomain"],
    },
  },
  {
    slug: "miro-vs-clickup", a: "miro", b: "clickup",
    reasons: {
      a: ["you plan visually: whiteboards, diagrams and workshops", "you want AI that creates diagrams and prototypes on a shared canvas"],
      b: ["you want tasks, docs and project tracking in one tool (from $9 per user a month billed annually)", "you run projects day to day rather than plan them"],
    },
  },
  { slug: "xero-vs-quickbooks", a: "xero", b: "quickbooks", keyword: { phrase: "xero vs quickbooks", volume: 2400, kd: 56 } },
  { slug: "airwallex-vs-wise", a: "airwallex", b: "wise-business", keyword: { phrase: "airwallex vs wise", volume: 90, kd: 21 } },
  { slug: "wise-vs-payoneer", a: "wise-business", b: "payoneer" },
  { slug: "airwallex-vs-payoneer", a: "airwallex", b: "payoneer" },
  {
    slug: "melio-vs-airwallex", a: "melio", b: "airwallex",
    reasons: {
      a: ["you're a US small business paying bills and want to pay vendors by card even where cards aren't accepted (2.9% fee)", "you want a free plan with 5 free ACH payments a month, and QuickBooks or Xero sync on paid plans from $25 a month"],
      b: ["you hold and convert many currencies: FX costs 0.5% above interbank rates for major currencies", "you want multi-currency corporate cards with zero international fees, or your company is registered outside the US in a country Airwallex supports"],
    },
  },
  {
    slug: "aircall-vs-quo", a: "aircall", b: "quo",
    reasons: {
      a: ["you need local numbers outside North America: Aircall has numbers in about 40 countries, including the UK and most EU countries", "your sales or support team has at least 3 people and works in a CRM: 250+ integrations, from $30 per license a month billed annually"],
      b: ["you only need US or Canadian numbers and want to start small, from $15 per user a month billed annually", "you want to sign up from almost anywhere and use your number on mobile and desktop"],
    },
  },
  {
    slug: "quo-vs-ringcentral", a: "quo", b: "ringcentral",
    reasons: {
      a: ["you want a simple phone app with shared numbers and a shared inbox, from $15 per user a month billed annually"],
      b: ["you want phone, video meetings and team chat in one platform, from $20 per user a month paid annually", "you need local service in several countries: Global RingEX covers 45 countries"],
    },
  },
  {
    slug: "aircall-vs-ringcentral", a: "aircall", b: "ringcentral",
    reasons: {
      a: ["your sales or support team works in HubSpot, Salesforce or Pipedrive and wants calls logged there automatically"],
      b: ["you want video meetings and team chat with your phone system, from $20 per user a month paid annually", "your team lives in Microsoft Teams or Google Workspace"],
    },
  },
  // ── Reditus partners with verified countries (checked 2026-12-21) ──
  {
    slug: "warmupinbox-vs-instantly", a: "warmupinbox", b: "instantly",
    reasons: {
      a: ["you only need to warm up and monitor inboxes you already send from, on a free plan or from $15 per inbox a month", "you send from Gmail, Outlook, Amazon SES, Zoho or SendGrid"],
      b: ["you also want to send cold email campaigns, with unlimited email accounts and warm-up from $47 a month", "you want a unified inbox, A/Z testing and an API"],
    },
  },
  {
    slug: "emaillistverify-vs-hunter", a: "emaillistverify", b: "hunter",
    reasons: {
      a: ["you need to clean large lists in bulk (100K+ emails an hour) before you send", "you want blacklist monitoring and inbox placement tests"],
      b: ["you want to find new contacts, with AI-built lead lists and a free plan (50 credits a month)", "you want verified emails, enrichment and sequences in one tool, from $34 a month billed annually"],
    },
  },
  {
    slug: "signeasy-vs-signnow", a: "signeasy", b: "signnow",
    reasons: {
      a: ["you want to sign inside Gmail, Google Docs and Microsoft apps", "you're a single user: Personal starts at $7 a month billed annually (5 envelopes a month)"],
      b: ["your team is growing: every plan includes unlimited users, from $8 a month billed annually", "you need bulk send and payment collection (Business Premium)"],
    },
  },
  {
    slug: "signeasy-vs-pandadoc", a: "signeasy", b: "pandadoc",
    reasons: {
      a: ["you only need to send documents for signature, from $7 a month billed annually", "you want AI contract summaries (Business, $14 per seat a month)"],
      b: ["you build proposals and quotes from templates and collect payments inside documents", "you want HubSpot, Salesforce or Pipedrive integration, from $19 per seat a month billed annually"],
    },
  },
  {
    slug: "mera-work-vs-hubstaff", a: "mera-work", b: "hubstaff",
    reasons: {
      a: ["you want one of the lowest per-user prices: $3 per user a month billed yearly", "you need private-cloud or on-premise hosting (Enterprise)"],
      b: ["you pay contractors for tracked hours through PayPal, Payoneer, Wise or Bitwage", "you want 30+ native integrations, an API and Zapier"],
    },
  },
  {
    slug: "mera-work-vs-time-doctor", a: "mera-work", b: "time-doctor",
    reasons: {
      a: ["you want the lower price: $3 per user a month billed yearly, against $12 for Time Doctor", "you need private-cloud or on-premise hosting (Enterprise)"],
      b: ["you want every feature in one plan, with 60+ integrations", "you need to detect mouse jigglers and auto-clickers, or blur screenshots"],
    },
  },
  { slug: "algomo-vs-tidio", a: "algomo", b: "tidio" },
  { slug: "joiin-vs-kick", a: "joiin", b: "kick" },
  {
    slug: "babylovegrowth-vs-seospace", a: "babylovegrowth", b: "seospace",
    reasons: {
      a: ["you publish to WordPress, Shopify, Webflow or another CMS", "you want AI-written articles published for you: Grow is $59 a month for 30 articles"],
      b: ["your site runs on Squarespace", "you want to start small: Launch is $19 per site a month, with a 14-day trial"],
    },
  },
  { slug: "volza-vs-apollo", a: "volza", b: "apollo" },
  { slug: "brevo-vs-activecampaign", a: "brevo", b: "activecampaign" },
  { slug: "shipbob-vs-londradepo", a: "shipbob", b: "londradepo" },
  {
    slug: "deel-vs-papaya-global", a: "deel", b: "papaya-global",
    reasons: {
      a: ["you want month-to-month terms with no long-term contract", "you're a small or mid-size team hiring your first people abroad"],
      b: ["you want the lower published EOR starting price ($499 vs $599 per employee a month)", "you need EOR in more countries (180+ vs 130+)", "you're a larger company running payroll in several countries"],
    },
  },
  {
    slug: "deel-vs-oyster", a: "deel", b: "oyster",
    reasons: {
      a: ["you want month-to-month terms (Oyster's $599 EOR price is on an annual contract)", "you need EOR in a few more countries (130+ vs 120+)"],
      b: ["you want to try contractors free for 30 days, then $29 a month each (Deel: from $49)", "you want a free account to explore before you hire"],
    },
  },
  {
    slug: "papaya-global-vs-oyster", a: "papaya-global", b: "oyster",
    reasons: {
      a: ["you want the lower published EOR starting price ($499 vs $599 per employee a month)", "you need EOR in more countries (180+ vs 120+)", "you're a larger company running payroll in several countries"],
      b: ["you're a startup or small team", "you want to try contractors free for 30 days, then $29 a month each"],
    },
  },
  {
    slug: "doola-vs-firstbase", a: "doola", b: "firstbase",
    reasons: {
      a: ["you want formation, EIN, registered agent and a US address in one yearly price ($297/year)", "you want bookkeeping and tax filing from the same provider"],
      b: ["you want the lowest upfront cost ($99 one-time to form the company)", "you want annual reports and franchise tax filed for you (Agent plan)"],
    },
  },
  {
    slug: "doola-vs-stripe-atlas", a: "doola", b: "stripe-atlas",
    reasons: {
      a: ["you want formation, EIN, registered agent and a US address in one yearly price ($297/year)", "you want bookkeeping and tax filing from the same provider"],
      b: ["you want a Stripe account ready to take payments, plus Stripe credits and partner perks", "you want founder shares with vesting and 83(b) elections handled for you"],
    },
  },
  {
    slug: "firstbase-vs-stripe-atlas", a: "firstbase", b: "stripe-atlas",
    reasons: {
      a: ["you want the lower upfront cost ($99 vs $500 one-time)", "you want a Wyoming company, not only Delaware", "you want annual reports and franchise tax filed for you (Agent plan)"],
      b: ["you want a Stripe account ready to take payments, plus Stripe credits and partner perks", "you want founder shares with vesting and 83(b) elections handled for you"],
    },
  },
  {
    slug: "mercury-vs-wise", a: "mercury", b: "wise-business",
    reasons: {
      a: ["you have a US company and want free US business checking with free ACH and domestic wires", "you need debit and credit cards with spend controls"],
    },
  },
  {
    slug: "airwallex-vs-mercury", a: "airwallex", b: "mercury",
    reasons: {
      b: ["you have a US company and want free US business checking with free ACH and domestic wires", "you need debit and credit cards with spend controls"],
    },
  },
  {
    slug: "pipedrive-vs-close", a: "pipedrive", b: "close",
    reasons: {
      a: ["you want a visual pipeline for every deal and quotation", "your team sells mostly by email and meetings, not by phone"],
      b: ["you're a one-person sales team (Solo plan from $9 a month, vs $14 per user for Pipedrive)"],
    },
  },
  {
    slug: "pipedrive-vs-monday", a: "pipedrive", b: "monday",
    reasons: {
      a: ["you're a solo seller or a team of one or two (monday CRM needs at least 3 seats)", "you want a visual pipeline for every deal and quotation"],
      b: ["your team already works in monday.com", "you want to shape the CRM boards around your own process"],
    },
  },
  {
    slug: "close-vs-monday", a: "close", b: "monday",
    reasons: {
      a: ["you're a one-person sales team (Solo plan from $9 a month; monday CRM needs at least 3 seats)"],
      b: ["your team already works in monday.com", "you want to shape the CRM boards around your own process"],
    },
  },
  {
    slug: "shippo-vs-sendcloud", a: "shippo", b: "sendcloud",
    reasons: {
      a: ["you ship mostly inside the US and want discounted USPS, UPS and FedEx rates", "you want a free plan for up to 30 labels a month"],
      b: ["you ship from the UK or Europe (170+ carriers)", "you need customs documents filled in automatically"],
    },
  },
  {
    slug: "gorgias-vs-tidio", a: "gorgias", b: "tidio",
    reasons: {
      a: ["you run a Shopify, BigCommerce, Magento or WooCommerce store and want order data in every ticket", "you'd rather pay by ticket than by agent seat"],
      b: ["you run a service business, not only an online store"],
    },
  },
  // ── Reditus programs applied 2026-12-19 vs their main competitors (checked 2026-12-19) ──
  { slug: "simplybook-vs-calendly", a: "simplybook", b: "calendly" },
  { slug: "calendly-vs-cal-com", a: "calendly", b: "cal-com" },
  { slug: "authoredup-vs-taplio", a: "authoredup", b: "taplio" },
  { slug: "webinargeek-vs-livestorm", a: "webinargeek", b: "livestorm" },
  { slug: "textexpander-vs-text-blaze", a: "textexpander", b: "text-blaze" },
  { slug: "signitic-vs-wisestamp", a: "signitic", b: "wisestamp" },
  { slug: "leavo-vs-timetastic", a: "leavo", b: "timetastic" },
  { slug: "teemyco-vs-gather", a: "teemyco", b: "gather" },
  { slug: "billingnow-vs-zoho-books", a: "billingnow", b: "zoho-books" },
  { slug: "rankbolt-vs-semrush", a: "rankbolt", b: "semrush" },
  { slug: "team-pulse-vs-clickup", a: "team-pulse", b: "clickup" },
  // ── New categories: cold email, employee monitoring, LinkedIn (checked 2026-12-19) ──
  {
    slug: "instantly-vs-smartlead", a: "instantly", b: "smartlead",
    reasons: {
      a: ["you want lead data from the same vendor through a separate credits plan (from $47/month)", "you want dedicated IP pools built in on the Light Speed plan"],
      b: ["you want a cheaper start (Base $39/month)", "you run an agency and need client workspaces from Pro and a white-label add-on"],
    },
  },
  {
    slug: "woodpecker-vs-instantly", a: "woodpecker", b: "instantly",
    reasons: {
      a: ["you want unlimited team members and email verification on every plan", "you prefer a GDPR-focused EU company (Poland)"],
      b: ["you send high volume: Hypergrowth covers 125,000 emails a month for $107", "you want API and webhooks included in the plan rather than as a paid add-on"],
    },
  },
  {
    slug: "hubstaff-vs-time-doctor", a: "hubstaff", b: "time-doctor",
    reasons: {
      a: ["you want a lower entry price (Starter $4.99/seat/month billed annually) or a free plan for 1 seat", "you pay contractors and want built-in payments through PayPal, Payoneer, Wise and Bitwage"],
      b: ["you want every feature in one plan ($12/user/month billed annually) instead of comparing tiers", "you need to detect mouse jigglers and auto-clickers"],
    },
  },
  {
    slug: "activtrak-vs-insightful", a: "activtrak", b: "insightful",
    reasons: {
      a: ["you want a free plan for up to 3 workers", "you need BI templates for Power BI, Tableau and Looker Studio"],
      b: ["you want to pay monthly ($10/seat) instead of signing an annual contract", "you want a lower annual price for analytics ($8/seat/month)"],
    },
  },
  {
    slug: "hubstaff-vs-activtrak", a: "hubstaff", b: "activtrak",
    reasons: {
      a: ["you track hours for projects, client billing and contractor payments", "you want monthly billing (Starter $7 monthly) instead of an annual contract"],
      b: ["you want team-wide workforce analytics with calendar and HRIS sync", "you want to start free with up to 3 workers"],
    },
  },
  {
    slug: "expandi-vs-salesflow", a: "expandi", b: "salesflow",
    reasons: {
      a: ["you want a lower price per LinkedIn account ($79/month billed annually on Solo)", "you run campaigns for several accounts and want the Studio volume discount"],
      b: ["you want native HubSpot sync and one inbox for LinkedIn and Sales Navigator", "you run an agency and need white-label and API access"],
    },
  },

  {
    slug: "ramp-vs-brex", a: "ramp", b: "brex",
    reasons: {
      a: ["you want a free plan with unlimited physical and virtual cards and QuickBooks Online or Xero sync", "you have no SSN and want to apply with a foreign passport and proof of address"],
      b: ["you need cards in local currencies (available in 50+ countries) for teams abroad", "you have overseas subsidiaries to add under your US company"],
    },
  },
  {
    slug: "pleo-vs-payhawk", a: "pleo", b: "payhawk",
    reasons: {
      a: ["you're a small UK or EU team and want a low entry price (from £8/user/month)", "you want receipts found automatically in Gmail, Outlook or Microsoft 365"],
      b: ["you run several entities and need cards in EUR, GBP, USD, RON, PLN, DKK and CHF", "you want AI agents to chase receipts, code expenses and prep month-end close (from $449/month)"],
    },
  },
  {
    slug: "soldo-vs-pleo", a: "soldo", b: "pleo",
    reasons: {
      a: ["you want prepaid cards you top up, with dedicated cards for subscriptions and online ads", "you want to try it first with a 30-day free trial"],
      b: ["your company is registered in the US rather than the UK or EU", "you want direct integrations with 20+ accounting systems, including DATEV and e-conomic"],
    },
  },
  {
    slug: "bamboohr-vs-gusto", a: "bamboohr", b: "gusto",
    reasons: {
      a: ["you mainly need HR (hiring, onboarding, time off and an AI assistant) from $10 per employee/month", "you hire abroad and want the built-in EOR powered by Remote"],
      b: ["you want US payroll in every plan (from $49/month + $6 per person)", "you also pay contractors in 120+ countries"],
    },
  },
];

export const getComparison = (slug: string) => comparisons.find((c) => c.slug === slug);
export const comparisonsFor = (toolSlug: string) => comparisons.filter((c) => c.a === toolSlug || c.b === toolSlug);
