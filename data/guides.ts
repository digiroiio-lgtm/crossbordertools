/**
 * "Best X" buyer's guides: indexable pages for popular searches the matcher handles.
 *
 * Each guide targets a search that no category page already covers, so guides and
 * categories don't compete for the same query. The tool list is chosen by hand; the
 * ORDER comes from the Tool Match Score for the guide's need (never commission).
 * Facts in the copy must come from verified tool profiles (data/profiles.ts and
 * data/partner-tools.ts) — tests/guides.test.ts checks every price against them.
 */
import type { BusinessType, NeedId, UseCase } from "./types";
import type { Faq } from "./seo";

export interface Guide {
  slug: string;
  /** <title> without the site name; title + " | YourGrowthTools" must stay ≤ 70 characters. */
  title: string;
  h1: string;
  /** Meta description, ≤ 160 characters. */
  description: string;
  need: NeedId;
  useCases: UseCase[];
  /** Who the page is for, when that should shape the score (e.g. e-commerce sellers). */
  businessType?: BusinessType;
  /** When set, the guide is only suggested on /find if the search text matches. */
  queryPattern?: RegExp;
  /** Tools compared on the page, in no particular order — the score decides the order. */
  tools: string[];
  /** Answer-first summary under the H1. */
  intro: string;
  /** Text shown above the search box link, pre-filled into /find. */
  query: string;
  howToChoose: { title: string; text: string }[];
  faqs: Faq[];
  /** Category pages this guide sits under (internal links both ways). */
  categories: string[];
  /** Date the list, prices and copy were last reviewed (ISO). Drives the year in the title. */
  reviewedAt: string;
  /** Search phrase the page is planned around. Volumes not yet checked (Semrush unavailable). */
  keyword: string;
}

export const guides: Guide[] = [
  {
    slug: "cold-email-software",
    title: "Best Cold Email Software for B2B Outreach",
    h1: "Best cold email software for B2B outreach",
    description: "Compare cold email tools for B2B outreach: Apollo, Woodpecker, Snov.io, Hunter, Salesflow and Buzz.ai. Verified prices, limits and who each one suits.",
    need: "leads",
    useCases: ["email-outreach"],
    tools: ["apollo", "woodpecker", "snov-io", "hunter", "salesflow", "buzz-ai", "salestarget", "expandi", "instantly", "smartlead", "lemlist"],
    intro: "Cold email software finds prospects, sends personalised sequences and stops when someone replies. Apollo and Hunter have free plans to start; Woodpecker starts at $39 a month for 5,000 emails; Snov.io includes unlimited team seats and email warm-ups on every plan. If you also want LinkedIn steps, Salesflow and Buzz.ai combine both channels. Instantly ($47 a month) and Smartlead ($39 a month) include unlimited email accounts and warm-up, and lemlist adds LinkedIn and calls from $55 a month billed yearly.",
    query: "Cold email software to reach B2B prospects",
    howToChoose: [
      { title: "Do you need contacts, or just sending?", text: "Apollo, Hunter and Snov.io include a contact database or email finder, so you can build lists and send in one tool. Woodpecker focuses on sending and deliverability, so pair it with a list source." },
      { title: "Protect your domain", text: "Send from a separate domain, warm it up and keep daily volumes low at first. Woodpecker and Snov.io include warm-up on every plan." },
      { title: "Email only, or LinkedIn too?", text: "Salesflow and Buzz.ai add LinkedIn steps to your sequences. LinkedIn's own rules still apply to your account, so keep volumes conservative." },
      { title: "Count the real monthly cost", text: "Check what each plan caps: credits, sending volume, seats or LinkedIn accounts. Add-ons such as LinkedIn slots or API access can change the price a lot." },
    ],
    faqs: [
      { q: "What is the best cold email software for a small business?", a: "It depends on whether you need contacts as well as sending. Apollo and Hunter have free plans and include contact data; Woodpecker is built around sending and deliverability; Snov.io combines finding, verifying and sending with unlimited team seats. Our matcher ranks them for your situation." },
      { q: "Is there free cold email software?", a: "Apollo has a free plan with no time limit, and Hunter's free plan includes 50 credits a month. Free plans have tight limits, so serious outreach usually needs a paid plan." },
      { q: "How much does cold email software cost?", a: "Woodpecker starts at $39 a month for 5,000 emails, Hunter at $34 a month billed annually and Apollo at $49 per user a month billed annually (checked December 2026). Tools that add LinkedIn automation cost more: Salesflow starts at $99 per seat a month." },
      { q: "Is cold email legal?", a: "B2B cold email is allowed in many countries if you target relevant business contacts, say who you are and offer an easy opt-out, but the rules differ by country (for example GDPR in the EU and PECR in the UK). Check the rules for the countries you email." },
    ],
    categories: ["cold-email-deliverability", "lead-data"],
    keyword: "cold email software",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "ecommerce-email-marketing",
    title: "Best Email Marketing Software for E-commerce",
    h1: "Best email marketing software for e-commerce stores",
    description: "Email marketing for online stores compared: Omnisend, MailerLite, Privy, Brevo, ActiveCampaign and rapidmail. Free plans, store integrations, verified prices.",
    need: "marketing",
    useCases: ["email-marketing"],
    businessType: "ecommerce",
    tools: ["omnisend", "mailerlite", "privy", "brevo", "activecampaign", "rapidmail"],
    intro: "An online store needs email marketing that connects to the shop, so abandoned-cart, welcome and post-purchase emails send themselves. Omnisend connects to Shopify, WooCommerce, BigCommerce and Wix in one click and has a free plan for 250 contacts. MailerLite's free plan covers 250 subscribers; Brevo's free plan sends 300 emails a day.",
    query: "Email marketing for my online store",
    howToChoose: [
      { title: "Check the store integration first", text: "Pre-built e-commerce automations only work if the tool syncs orders and products from your platform. Omnisend lists one-click connections for Shopify, WooCommerce, BigCommerce and Wix; Privy syncs natively with Shopify, BigCommerce and Wix." },
      { title: "Do you also want SMS?", text: "Omnisend, Brevo and Privy send SMS as well as email. Privy's SMS currently works only in the US and Canada, and Omnisend's free plan has no SMS." },
      { title: "Price by list size", text: "Most tools charge by contacts or subscribers, so compare the plan that fits your list in 12 months, not today." },
      { title: "Where your data lives", text: "If you sell in Europe, Brevo (France) hosts data in the EU and rapidmail runs its servers only in Germany." },
    ],
    faqs: [
      { q: "What is the best email marketing software for Shopify stores?", a: "Omnisend is built for online stores and connects to Shopify in one click, with pre-built e-commerce automations even on the free plan. MailerLite and Brevo are cheaper general-purpose options; Privy combines pop-ups, email and SMS." },
      { q: "Is there free email marketing software for e-commerce?", a: "Yes. Omnisend's free plan covers 250 contacts and 500 emails a month, MailerLite's covers 250 subscribers and 2,500 emails a month, and Brevo's sends up to 300 emails a day (checked December 2026)." },
      { q: "Which tools send both email and SMS?", a: "Omnisend, Brevo and Privy. Omnisend charges SMS per message by country; Privy includes 250 SMS credits a month but sends SMS only in the US and Canada for now." },
    ],
    categories: ["marketing-automation", "ecommerce"],
    keyword: "email marketing for ecommerce",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "ai-website-builders",
    title: "Best AI Website Builders for Small Business",
    h1: "Best AI website builders for small businesses",
    description: "AI website builders compared: Wix, Durable, Lovable, Framer and Squarespace. What the AI actually does, verified prices, free plans and limits.",
    need: "website",
    useCases: ["website"],
    tools: ["wix", "durable", "lovable", "framer", "squarespace"],
    intro: "An AI website builder drafts your site from a short description, then lets you edit it. Wix creates a site from an AI prompt and lets you fine-tune it in its drag-and-drop editor; Durable builds an SEO-ready site with a CRM and bookings; Lovable builds web apps and sites by chat. Wix, Durable, Lovable and Framer have free plans; Squarespace has a 14-day trial.",
    query: "Build a website with AI",
    howToChoose: [
      { title: "Brochure site, store or web app?", text: "For a service business site, Durable and Wix get you live fastest. For an online store, Wix (Core and up) and Squarespace sell online; Durable is not designed for stores. For a custom web app or SaaS prototype, Lovable writes the code for you." },
      { title: "How much will you edit by hand?", text: "Framer and Squarespace suit design-led sites you keep polishing. Durable is a no-code tool with limited HTML customisation." },
      { title: "Check what the free plan allows", text: "Free plans usually use the builder's own domain or badge. A custom domain needs a paid plan on Wix, Framer and Lovable; Durable's free site is a private preview." },
      { title: "Plan for more languages", text: "Framer's localization add-on and Durable's Grow plan translate your site, which matters if you sell abroad." },
    ],
    faqs: [
      { q: "What is the best AI website builder?", a: "For most small businesses, Wix is the safest all-rounder: an AI prompt creates the site and the editor, hosting, payments and bookings are built in. Durable is fastest for local service businesses; Lovable is best when you need a web app, not just pages." },
      { q: "Is there a free AI website builder?", a: "Wix, Durable, Lovable and Framer all have free plans. Free sites use the builder's address or badge, and Framer's free plan is for non-commercial use only." },
      { q: "How much does an AI website builder cost?", a: "Paid plans start at $10 a month on Framer, $22 a month on Durable (billed yearly), $25 a month on Lovable and $19 a month on Squarespace (billed annually); Wix starts at about $17 a month, varying by location (checked December 2026)." },
      { q: "Can an AI website builder run an online store?", a: "Wix (from its Core plan) and Squarespace include e-commerce. Durable is not designed for e-commerce stores. For a larger store, see our e-commerce platform comparison." },
    ],
    categories: ["website-no-code", "ai-tools"],
    keyword: "ai website builder",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "business-bank-account-non-residents",
    title: "Best Business Accounts for Non-Residents",
    h1: "Best business bank accounts for non-residents",
    description: "Open a business account from abroad: Wise, Airwallex, Revolut Business, Payoneer and Mercury compared by where your company can be registered, fees and limits.",
    need: "banking",
    useCases: ["business-account", "multi-currency"],
    tools: ["wise-business", "airwallex", "revolut-business", "payoneer", "mercury"],
    intro: "For an online business account, what matters most is where your company is registered, not where you live. Mercury opens online without US citizenship or residency, but the company must be registered in the US. Wise and Airwallex accept companies from many countries but not those registered in Türkiye or the UAE; Payoneer is open to companies in Türkiye, the UK, the EU, the US and the UAE.",
    query: "Business bank account for a company abroad",
    howToChoose: [
      { title: "Start with your company's country", text: "Each provider decides by the country your company is registered in. Check the 'Not available for' line on each tool below before you apply." },
      { title: "Full bank, or a payment account?", text: "Wise and Payoneer hold and move money but are not full banks and don't offer credit. Mercury offers US business checking; Revolut Business and Airwallex add cards and payment collection." },
      { title: "Which currencies do you need?", text: "If you invoice in several currencies, local account details matter: Wise gives them in 22 currencies and Airwallex in 20+. Mercury accounts are in USD." },
      { title: "Compare the FX cost, not just the monthly fee", text: "Wise converts from 0.23%; Revolut charges 0.6% once you exceed your plan's allowance; Mercury charges 1% on non-USD wires. On large volumes the exchange cost outweighs the subscription." },
    ],
    faqs: [
      { q: "Can a non-resident open a business bank account online?", a: "Yes, with online providers. What they check is where your company is registered. Mercury accepts non-US residents who own a US-registered company; Wise, Airwallex and Revolut Business accept companies registered in supported countries." },
      { q: "Which business account works for a company registered in Türkiye or the UAE?", a: "Of the providers here, Payoneer is open to companies in Türkiye and the UAE. Wise, Airwallex and Revolut Business don't accept companies registered there (checked December 2026)." },
      { q: "Do I need a US company to open a Mercury account?", a: "Yes. Mercury requires a company formed and registered in the US with existing or planned US operations. You don't need to be a US citizen or resident. Our LLC formation guide covers how non-residents set one up." },
      { q: "Which account has the lowest exchange fees?", a: "Wise uses the mid-market rate with conversion from 0.23% and shows the fee separately. Revolut Business includes an interbank-rate allowance each month and then charges 0.6%." },
    ],
    categories: ["business-banking", "international-payments", "company-formation"],
    keyword: "business bank account for non residents",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "email-finder-tools",
    title: "Best Email Finder Tools for B2B Sales",
    h1: "Best email finder tools for B2B sales",
    description: "Find and verify business email addresses: Hunter, Snov.io, Apollo and EmailListVerify compared. Free credits, verified prices and data limits.",
    need: "leads",
    useCases: ["contact-data"],
    tools: ["hunter", "snov-io", "apollo", "emaillistverify"],
    intro: "An email finder looks up a person's work email from their name and company, then checks it will deliver. Hunter's free plan gives 50 credits a month; Snov.io uses one credit pool for search, finding and verification; Apollo adds a contact database you can filter by industry, country and job title. EmailListVerify cleans lists before you send.",
    query: "Find email addresses of B2B decision makers",
    howToChoose: [
      { title: "Find one email, or build whole lists?", text: "Hunter and Snov.io are fastest for looking up emails by domain or name. Apollo is better when you need to search a database by industry, country and job title." },
      { title: "Always verify before sending", text: "Bounced emails hurt your domain's reputation. Hunter and Snov.io verify as they find; EmailListVerify cleans lists you already have, with 100 free verifications to test." },
      { title: "Check how credits work", text: "Monthly credits on Hunter don't roll over, and EmailListVerify's email finder uses 5 credits per email found. Estimate how many contacts you need each month." },
    ],
    faqs: [
      { q: "What is the best free email finder?", a: "Hunter's free plan gives 50 credits a month with unlimited team members, and Apollo has a free plan with no time limit. Snov.io's free trial plan includes 50 credits. All three need a paid plan for regular prospecting." },
      { q: "How accurate are email finder tools?", a: "Accuracy depends on the country and niche. Apollo notes that data quality varies by country and industry, so verify emails before sending and check bounces on your first campaigns." },
      { q: "Can I find emails of importers or distributors abroad?", a: "Yes. Hunter, Snov.io and Apollo all work for finding contacts at foreign importers and distributors. To find the buyers themselves from shipping records, see our export and trade intelligence tools." },
    ],
    categories: ["lead-data", "cold-email-deliverability"],
    keyword: "email finder",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "whatsapp-business-tools",
    title: "Best WhatsApp Business Tools for Marketing",
    h1: "Best WhatsApp Business tools for marketing and support",
    description: "WhatsApp broadcast, chatbot and shared-inbox tools compared: WATI, ManyChat, Heyy, Brevo, Chatbase and Algomo. Message fees, plans and limits.",
    need: "marketing",
    useCases: ["whatsapp"],
    tools: ["wati", "manychat", "heyy", "brevo", "chatbase", "algomo"],
    intro: "The free WhatsApp Business app works for one phone. To send broadcasts, run a chatbot or share one number across a team, you need a tool on the WhatsApp Business Platform. WATI runs on the official platform with broadcasts, chatbots and a shared inbox; ManyChat and Heyy build automations across WhatsApp, Instagram and Messenger. WhatsApp message fees are charged on top of these plans.",
    query: "WhatsApp marketing and customer support tool",
    howToChoose: [
      { title: "Marketing broadcasts or support chats?", text: "WATI and Brevo are strongest for campaigns and broadcasts. Chatbase and Algomo are AI support agents that also answer on WhatsApp." },
      { title: "Budget for message fees", text: "WhatsApp charges per message, and the rate depends on the recipient's country. WATI and Heyy list these fees as extra on top of the plan." },
      { title: "Check which plan includes WhatsApp", text: "On ManyChat, WhatsApp needs the Pro plan; Brevo's WhatsApp campaigns start on Professional; Algomo's free plan has no WhatsApp channel." },
      { title: "One inbox for every channel", text: "If customers also message you on Instagram and Messenger, Heyy and ManyChat handle them in the same builder." },
    ],
    faqs: [
      { q: "What is the best WhatsApp Business tool?", a: "For broadcasts, chatbots and a team inbox on the official WhatsApp Business Platform, WATI is the most complete. ManyChat suits brands that also automate Instagram; Chatbase and Algomo suit AI customer support." },
      { q: "How much does a WhatsApp Business tool cost?", a: "WATI starts at $59 a month billed annually, Heyy at $41 a month billed yearly and ManyChat's paid plans at $14 a month billed annually, though WhatsApp needs ManyChat Pro. WhatsApp's own message fees are extra (checked December 2026)." },
      { q: "Can I send WhatsApp broadcasts without getting banned?", a: "Use a tool on the official WhatsApp Business Platform, message only people who opted in and use approved templates." },
    ],
    categories: ["marketing-automation", "customer-support"],
    keyword: "whatsapp business tools",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "social-media-scheduling-tools",
    title: "Best Social Media Scheduling Tools",
    h1: "Best social media scheduling tools",
    description: "Schedule posts across social networks: Buffer, Hootsuite, Sintra and Marblism compared. Free plans, AI writing, per-channel pricing and limits.",
    need: "marketing",
    useCases: ["social-media"],
    tools: ["buffer", "hootsuite", "socialdesk", "authoredup", "taplio", "sintra", "marblism"],
    intro: "A scheduling tool lets you plan posts for every network from one calendar. Buffer has a free plan for 3 channels and paid plans from $5 per channel a month; Hootsuite adds a unified inbox and social listening on its Standard plan and above. Sintra and Marblism are AI assistants that write and post content for you as part of a wider bundle.",
    query: "Schedule social media posts",
    howToChoose: [
      { title: "Just scheduling, or listening too?", text: "Buffer covers scheduling, AI drafts and basic analytics at a low price. Hootsuite adds an inbox for comments and messages plus social listening, from its Standard plan." },
      { title: "Price per channel or per user?", text: "Buffer charges per connected channel; Hootsuite charges per user. A solo founder with many channels usually pays less on Buffer; a team with few channels compares more evenly." },
      { title: "Want AI to do the posting?", text: "Sintra's social helper and Marblism's Sonny draft and post content for you, bundled with other AI helpers. Check their monthly credit or work allowances." },
    ],
    faqs: [
      { q: "What is the best free social media scheduler?", a: "Buffer's free plan covers 3 channels with 10 scheduled posts each and includes its AI Assistant (checked December 2026)." },
      { q: "Buffer or Hootsuite?", a: "Buffer is cheaper and simpler for scheduling. Hootsuite costs more but adds a unified inbox and social listening with sentiment analysis on Standard and above. Hootsuite's Essentials plan has neither." },
      { q: "Can AI schedule social media posts for me?", a: "Yes. Buffer and Hootsuite both write captions with AI, and Buffer connects to Claude and ChatGPT to draft and schedule posts. Sintra and Marblism go further and post content for you." },
    ],
    categories: ["seo-social", "marketing-automation"],
    keyword: "social media scheduling tools",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "ecommerce-accounting-software",
    title: "Best Accounting Software for E-commerce",
    h1: "Best accounting software for e-commerce sellers",
    description: "Accounting for Shopify, Amazon and multi-channel sellers: Xero, QuickBooks, Zoho Books, Synder, Dext and Sage compared. Integrations and verified prices.",
    need: "accounting",
    useCases: ["bookkeeping"],
    businessType: "ecommerce",
    tools: ["xero", "quickbooks", "zoho-books", "synder", "dext", "sage"],
    intro: "E-commerce books are hard because each payout mixes sales, fees, refunds and currencies. Most sellers use an accounting platform such as Xero, QuickBooks or Zoho Books plus a sync tool: Synder posts sales, fees and payouts from 30+ platforms including Shopify, Amazon, Stripe and PayPal into your accounts. Dext captures supplier bills and receipts.",
    query: "Accounting software for my online store",
    howToChoose: [
      { title: "Pick the accounting platform your accountant uses", text: "Xero is popular with UK accountants, QuickBooks is the default for many US businesses, and Zoho Books has local editions for the UK, US, UAE and Germany plus a free plan." },
      { title: "Add a sync tool if you sell on several channels", text: "Synder reconciles payouts from Shopify, Amazon, Stripe, PayPal and more into QuickBooks, Xero, NetSuite or Sage Intacct. It needs an accounting platform alongside it." },
      { title: "Check VAT and sales tax", text: "If you are VAT-registered in the UK, Xero, Sage and Zoho Books file MTD-compliant VAT returns. Sage is built for UK tax only." },
    ],
    faqs: [
      { q: "What is the best accounting software for Shopify sellers?", a: "Xero, QuickBooks and Zoho Books all connect to Shopify. If you sell on several channels, add Synder to post each payout's sales, fees and refunds correctly." },
      { q: "Is there free accounting software for e-commerce?", a: "Zoho Books has a free plan for 1 user plus your accountant, covering invoices, expenses and bank reconciliation. Inventory sync with Amazon, Etsy, eBay and Shopify needs its Elite plan." },
      { q: "Do I need Synder if I use Xero or QuickBooks?", a: "Not if you have few orders. With many orders across Shopify, Amazon, Stripe or PayPal, Synder saves manual reconciliation. Its Basic plan covers 500 synced transactions a month." },
    ],
    categories: ["accounting-tax", "ecommerce"],
    keyword: "ecommerce accounting software",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "pay-international-contractors",
    title: "Best Ways to Pay International Contractors",
    h1: "Best ways to pay international contractors",
    description: "Pay freelancers and contractors abroad: Deel, Remote, Oyster, Papaya Global, Upwork, RemotePeople and Gusto compared. Fees per contractor and coverage.",
    need: "hiring",
    useCases: ["contractors"],
    tools: ["deel", "remote", "oyster", "papaya-global", "upwork", "remotepeople", "gusto"],
    intro: "A contractor platform handles contracts, invoices and payouts in the contractor's own currency. Remote and Oyster start at $29 a month per contractor, Deel at $49; Papaya Global's contractor management starts at $5 a month per contractor. If you hire through a marketplace, Upwork charges a 5% fee per payment on its Basic plan instead of a monthly fee.",
    query: "Pay international contractors",
    howToChoose: [
      { title: "Contractor or employee?", text: "Someone who works only for you, on your schedule, may legally count as an employee in their country. If so, use an Employer of Record instead; all of the platforms here except Upwork and Gusto also offer EOR." },
      { title: "Compare cost per active contractor", text: "Remote charges only for contractors active that month, and Oyster is free for the first 30 days. Upwork charges a percentage of each payment rather than a monthly fee." },
      { title: "Check where your company is registered", text: "Gusto is only for US-registered companies with a US checking account. The other platforms accept companies from most countries." },
      { title: "Protection against misclassification", text: "Remote's Contractor Management Plus adds up to $100,000 misclassification indemnity per contractor." },
    ],
    faqs: [
      { q: "What is the cheapest way to pay international contractors?", a: "Papaya Global's contractor management starts at $5 a month per contractor, and Remote and Oyster at $29. Gusto has no monthly per-contractor fee for global payments but is only for US companies (checked December 2026)." },
      { q: "Deel or Remote for contractors?", a: "Remote starts at $29 a month per contractor and charges only for active contractors; Deel starts at $49 and is month-to-month. Both also offer Employer of Record if a contractor becomes an employee." },
      { q: "Can I pay contractors with a business account instead?", a: "Yes. A multi-currency account such as Wise Business can pay contractors directly with low exchange fees, but you handle contracts, invoices and compliance yourself." },
    ],
    categories: ["global-hiring", "international-payments"],
    keyword: "pay international contractors",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "expense-management-software",
    title: "Best Expense Management Software",
    h1: "Best expense management software and company cards",
    description: "Company cards and expense tools compared: Soldo, Navan, Revolut Business, Airwallex, Mercury and Dext. Who can sign up, receipt capture and verified prices.",
    need: "banking",
    useCases: ["corporate-cards", "receipts"],
    tools: ["soldo", "navan", "revolut-business", "airwallex", "mercury", "dext"],
    intro: "Expense software gives your team company cards with limits, collects receipts and syncs spending to your accounts. Navan is free for companies up to 300 employees and includes expense for 5 users; Soldo issues prepaid cards with per-card rules for UK and EU companies; Revolut Business and Airwallex include cards with their business accounts. Dext captures receipts and supplier bills automatically.",
    query: "Company cards and expense management",
    howToChoose: [
      { title: "Cards from your bank account, or a separate tool?", text: "Revolut Business, Airwallex and Mercury issue cards straight from your business account. Soldo works alongside your main bank with prepaid cards you top up." },
      { title: "Who can sign up", text: "Soldo is only for incorporated companies in the UK or EU/EEA, Mercury only for US-registered companies, and Revolut and Airwallex don't accept companies registered in Türkiye or the UAE." },
      { title: "Lots of travel?", text: "Navan combines travel booking with expenses, per diems and mileage in 45+ countries." },
      { title: "Receipts and bookkeeping", text: "Dext extracts data from receipts and bills and publishes to Xero, QuickBooks, Sage, FreeAgent and Zoho Books." },
    ],
    faqs: [
      { q: "What is the best expense management software for a small business?", a: "If you already bank with Revolut Business, Airwallex or Mercury, start with their built-in cards. For UK and EU teams that want prepaid cards with strict rules, Soldo fits; for teams that travel, Navan." },
      { q: "Is there free expense management software?", a: "Navan is free for companies up to 300 employees, with expense free for the first 5 users and then $15 per expense user a month. Airwallex's free Explore plan includes multi-currency corporate cards (checked December 2026)." },
      { q: "How do I stop chasing receipts?", a: "Use a tool with receipt capture in a mobile app, such as Soldo, Navan or Dext, and sync it to your accounting software so receipts are matched to transactions." },
    ],
    categories: ["business-banking", "accounting-tax", "business-travel"],
    keyword: "expense management software",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "landing-page-builders",
    title: "Best Landing Page Builders",
    h1: "Best landing page builders for small businesses",
    description: "Landing page builders compared: Leadpages, Replo, Framer, Wix and MailerLite. A/B testing, AI page creation, free plans and verified prices.",
    need: "website",
    useCases: ["landing-pages"],
    tools: ["leadpages", "replo", "framer", "wix", "mailerlite"],
    intro: "A landing page builder lets you publish a single page for an ad, offer or launch without a developer. Leadpages starts at $29 a month with unlimited traffic and adds A/B testing on its Grow plan; Replo builds store pages from a Figma file, screenshot or live URL; MailerLite's free plan includes a landing page alongside email.",
    query: "Landing page builder for my ad campaigns",
    howToChoose: [
      { title: "Do you need A/B testing?", text: "Leadpages adds A/B testing from its Grow plan; its Pro and Business plans are publishing-only. Framer Pro offers A/B testing as an optional add-on." },
      { title: "Selling on Shopify?", text: "Replo is built for store pages and works with 30+ store platforms including Shopify and WooCommerce, but paid plans start at $99 a month billed annually." },
      { title: "On a small budget", text: "MailerLite's free plan includes a landing page, signup forms and email automations. Framer and Wix have free plans too, but Framer's is for non-commercial use." },
      { title: "Where do the leads go?", text: "Leadpages sends leads to HubSpot, Salesforce, Mailchimp and 200+ other tools. Check your CRM or email tool is supported before you build." },
    ],
    faqs: [
      { q: "What is the best landing page builder?", a: "For campaign pages with A/B testing and many integrations, Leadpages. For Shopify and DTC store pages, Replo. For design-led startup pages, Framer. If you also need email marketing, MailerLite's builder comes free." },
      { q: "Is there a free landing page builder?", a: "MailerLite's free plan includes a landing page, Wix and Framer have free plans (Framer's is non-commercial only), and Replo's free plan is one-time usage to try it." },
      { q: "How much does a landing page builder cost?", a: "Leadpages starts at $29 a month, Framer at $10 a month and Replo at $99 a month billed annually; Wix starts at about $17 a month depending on location (checked December 2026)." },
    ],
    categories: ["website-no-code", "marketing-automation"],
    keyword: "landing page builder",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "invoicing-software",
    title: "Best Invoicing Software for Small Businesses",
    h1: "Best invoicing software for small businesses",
    description: "Send invoices and get paid faster: Zoho Books, Xero, QuickBooks, Square, BILL and Sage compared. Free plans, country fit and verified prices.",
    need: "accounting",
    useCases: ["invoicing"],
    tools: ["zoho-books", "xero", "quickbooks", "square", "bill", "sage", "billingnow"],
    intro: "Invoicing software creates and sends invoices, chases late payments and records them in your books. Zoho Books has a free plan that covers invoices, expenses and bank reconciliation; Square lets you start free and pay only processing fees when customers pay; Xero and QuickBooks combine invoicing with full accounting.",
    query: "Invoicing software for my small business",
    howToChoose: [
      { title: "Just invoices, or full accounting?", text: "If you need tax returns and reports too, choose an accounting platform with invoicing built in, such as Xero, QuickBooks, Zoho Books or Sage." },
      { title: "Check your country", text: "BILL is only for US organisations and Sage is built for UK tax. Square's card processing works only in supported countries; companies in Türkiye, Germany or the UAE can't use it." },
      { title: "How do customers pay?", text: "Square takes card payments on invoices; BILL handles payments to and from vendors by ACH, card or international wire." },
      { title: "Plan for late payers", text: "BILL includes recurring invoices and payment reminders, and Sage Copilot drafts payment reminders on every plan." },
    ],
    faqs: [
      { q: "What is the best free invoicing software?", a: "Zoho Books' free plan covers invoices, expenses and bank reconciliation for 1 user plus your accountant. Square has no monthly fee on its free plan; you pay processing fees when customers pay by card." },
      { q: "Which invoicing software is best for UK businesses?", a: "Xero and Sage are both built for UK businesses, with Making Tax Digital-ready VAT returns. Xero starts at £18 a month + VAT and Sage at £20 a month excluding VAT (checked December 2026)." },
      { q: "Which invoicing software is best for US businesses?", a: "QuickBooks is the default for many US businesses, with Simple Start from $38 a month. BILL suits US companies with many vendor payments, from $49 per user a month." },
    ],
    categories: ["accounting-tax", "international-payments"],
    keyword: "invoicing software",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "appointment-scheduling-software",
    title: "Best Appointment Scheduling Software",
    h1: "Best appointment scheduling software for small businesses",
    description: "Online booking tools compared: Cal.com, Square, Wix, Fillout and Durable. Free plans, payments at booking, time zones and verified prices.",
    need: "productivity",
    useCases: ["scheduling"],
    tools: ["cal-com", "simplybook", "calendly", "square", "wix", "fillout", "durable"],
    intro: "Scheduling software gives clients a booking link, checks your calendar and sends reminders. Cal.com is free for individuals with unlimited links and calendars and detects time zones automatically; Square and Wix add bookings to a store or website; Fillout's free plan includes scheduling and payments inside forms.",
    query: "Online appointment booking for my business",
    howToChoose: [
      { title: "Just a booking link, or a whole site?", text: "Cal.com gives you booking links to share anywhere. Wix, Square and Durable put bookings inside a website with payments, which suits service businesses." },
      { title: "Take payment when they book", text: "Cal.com accepts Stripe and PayPal payments; Fillout includes payments on its free plan; Square takes card payments in its supported countries." },
      { title: "Clients in other time zones", text: "Cal.com detects each visitor's time zone automatically, a good fit for cross-border clients." },
      { title: "Booking for a team", text: "Round-robin and routing forms on Cal.com need the Teams plan, from $12 per user a month billed yearly." },
    ],
    faqs: [
      { q: "What is the best free scheduling software?", a: "Cal.com is free forever for one user with unlimited links, calendars and meetings. Fillout's free plan also includes scheduling, with 1,000 form responses a month (checked December 2026)." },
      { q: "Can clients pay when they book?", a: "Yes. Cal.com accepts Stripe and PayPal, Fillout includes payments on every plan, and Square and Wix (Core plan and up) take payments with bookings." },
      { q: "Which booking tool is best for a service business website?", a: "Wix and Durable both build a site with bookings included; Durable adds a CRM and review requests and is aimed at local service businesses." },
    ],
    categories: ["productivity", "website-no-code"],
    keyword: "appointment scheduling software",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "sms-marketing-tools",
    title: "Best SMS Marketing Tools for Small Business",
    h1: "Best SMS marketing tools for small businesses",
    description: "SMS marketing compared: Omnisend, Brevo, Privy and ManyChat. Which countries you can text, how SMS is priced and which plans include it.",
    need: "marketing",
    useCases: ["sms"],
    tools: ["omnisend", "brevo", "privy", "manychat"],
    intro: "SMS marketing tools send promotions, cart reminders and order updates by text message, usually alongside email. Brevo includes email and SMS on every plan with SMS credits bought separately; Omnisend prices SMS per message by country; Privy includes 250 SMS credits a month but texts only the US and Canada for now.",
    query: "SMS marketing for my store",
    howToChoose: [
      { title: "Check the countries you can text", text: "SMS rules and prices depend on the recipient's country. Privy's SMS works only in the US and Canada for now; Omnisend and Brevo price SMS by country." },
      { title: "Email and SMS in one tool", text: "Omnisend, Brevo and Privy run email and SMS from the same contacts and automations, so a cart reminder can go by email first and SMS later." },
      { title: "Which plan includes SMS?", text: "Omnisend's free plan has no SMS, and on ManyChat SMS needs the Pro plan." },
    ],
    faqs: [
      { q: "What is the best SMS marketing tool for e-commerce?", a: "Omnisend is built for online stores and combines email and SMS automations. Privy suits US and Canadian stores that want pop-ups, email and SMS together." },
      { q: "How much does SMS marketing cost?", a: "Most tools charge per message, and the price depends on the country. Omnisend charges from $0.007 per SMS on its Pro plan; Brevo sells SMS credits separately; Privy includes 250 SMS credits a month, and unused credits roll over (checked December 2026)." },
      { q: "Do I need consent to send marketing texts?", a: "Yes, in most countries you need the recipient's opt-in before sending marketing SMS and must offer an easy way to stop. Check the rules where your customers live." },
    ],
    categories: ["marketing-automation", "ecommerce"],
    keyword: "sms marketing",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "b2b-lead-generation-tools",
    title: "Best B2B Lead Generation Tools",
    h1: "Best B2B lead generation tools",
    description: "Find and reach B2B buyers: Apollo, Snitcher, Hunter, Snov.io, Buzz.ai and N.Rich compared. Contact data, website visitor ID, ABM and prices.",
    need: "leads",
    useCases: ["find-buyers", "contact-data", "visitor-id"],
    tools: ["apollo", "snitcher", "hunter", "snov-io", "buzz-ai", "n-rich", "salestarget"],
    intro: "B2B lead generation tools find companies likely to buy from you and the people to contact there. Apollo searches decision-makers by industry, country and job title; Snitcher shows which companies visit your website, from $49 a month billed annually; N.Rich runs account-based ads to target accounts and starts at $2,960 a month.",
    query: "Find B2B leads for my company",
    howToChoose: [
      { title: "Outbound or inbound?", text: "Apollo, Hunter and Snov.io help you find and contact new prospects. Snitcher turns your existing website traffic into named companies, which works best when you already have visitors." },
      { title: "Match the tool to your deal size", text: "N.Rich is an annual-licence ABM platform for mid-market and enterprise sales teams. Smaller teams usually start with Apollo, Hunter or Snov.io." },
      { title: "Multichannel outreach", text: "Buzz.ai combines LinkedIn, email, phone calls and voicemail drops from one seat." },
      { title: "Keep your CRM in sync", text: "Snitcher, Apollo and Snov.io sync with HubSpot and Pipedrive; check which plan includes the sync." },
    ],
    faqs: [
      { q: "What is the best B2B lead generation tool for a small business?", a: "Apollo is a strong start: it has a free plan with no time limit and lets you search decision-makers by industry, country and job title. Add Snitcher if your website already gets B2B traffic." },
      { q: "How do I see which companies visit my website?", a: "A visitor identification tool such as Snitcher identifies companies visiting your site and can reveal contacts at those accounts. It has a 14-day free trial and no free plan." },
      { q: "What is account-based marketing (ABM)?", a: "ABM targets a defined list of companies with ads and outreach instead of a broad audience. N.Rich tracks which target accounts research your category and runs ads to them." },
    ],
    categories: ["crm-sales", "trade-intelligence"],
    keyword: "b2b lead generation tools",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "ecommerce-shipping-software",
    title: "Best Shipping Software for E-commerce Stores",
    h1: "Best shipping software for e-commerce stores",
    description: "Print labels, compare carriers and handle returns: Shippo, Sendcloud and GoFlow compared, plus when to outsource to ShipBob. Free plans and verified prices.",
    need: "logistics",
    useCases: ["shipping-labels"],
    tools: ["shippo", "sendcloud", "goflow"],
    intro: "Shipping software connects your store to carriers so you can compare rates, print labels and send tracking in a few clicks. Shippo's free plan covers 30 labels a month with discounted US carrier rates; Sendcloud connects 170+ carriers across the UK and Europe and fills in customs documents automatically. If you'd rather not pack orders yourself, a fulfilment service such as ShipBob stores and ships for you.",
    query: "Shipping labels software for my online store",
    howToChoose: [
      { title: "Where are you shipping from?", text: "Shippo's discounted rates are mainly for US shipments. Sendcloud is built for UK and European stores, with customs documents filled in for cross-border parcels." },
      { title: "Selling on several marketplaces?", text: "GoFlow syncs orders and inventory across Amazon, Walmart, eBay, Shopify and TikTok and buys labels from major carriers. Its free Core plan covers 500 orders a month." },
      { title: "Ship it yourself or outsource?", text: "Shippo, Sendcloud and GoFlow are software: you still pack and store goods. ShipBob stores and ships for you from 60+ fulfilment centres." },
    ],
    faqs: [
      { q: "What is the best shipping software for a small online store?", a: "In the US, Shippo: its free plan covers up to 30 labels a month with discounted carrier rates. In the UK and EU, Sendcloud: it has a free plan and connects 170+ carriers." },
      { q: "How much does shipping software cost?", a: "Shippo Pro starts at $17 a month billed annually and Sendcloud Lite at €28 a month billed yearly plus €0.10 per label; postage is extra. ShipBob is priced by quote (checked December 2026)." },
      { q: "Can shipping software handle returns?", a: "Yes. Shippo creates return labels you pay for only when used (US carriers), and Sendcloud adds a branded returns portal on its Growth plan." },
    ],
    categories: ["logistics-fulfilment", "ecommerce"],
    keyword: "ecommerce shipping software",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "website-translation-tools",
    title: "Best Website Translation Tools",
    h1: "Best website translation and localization tools",
    description: "Translate and localise your site for new markets: Clonable, Geo Targetly, Framer and Durable compared. Languages, international SEO and prices.",
    need: "website",
    useCases: ["localization"],
    tools: ["clonable", "geo-targetly", "framer", "durable", "weglot", "wpml", "localize"],
    intro: "Selling in a new country starts with a site in the local language and the right local version for each visitor. Clonable translates your site into 142+ languages and handles hreflang and translated URLs for international SEO; Geo Targetly sends each visitor to the right country site and can change prices and language by location; Framer and Durable translate sites built on their own platforms. Weglot works on 70+ platforms from €15 a month, and WPML translates WordPress and WooCommerce sites from €39 a year.",
    query: "Translate my website for new countries",
    howToChoose: [
      { title: "Is your site built on Framer or Durable?", text: "Then use their built-in translation: Framer's localization add-on covers up to 20 locales and Durable's Grow plan translates the whole site and SEO metadata." },
      { title: "Any other platform", text: "Clonable works on top of your existing site and keeps every language version in sync with the original. E-commerce installs on WooCommerce, Magento or Shopware can take 2-8 weeks." },
      { title: "Translation vs routing", text: "Geo Targetly does not translate text for you; it redirects visitors to the right country site or swaps content by location. Many stores use it with a translated site." },
      { title: "Don't forget international SEO", text: "Search engines need hreflang tags and translated URLs to show the right version in each country. Clonable sets these up." },
    ],
    faqs: [
      { q: "What is the best way to translate a website?", a: "Use your website builder's own translation if it has one (Framer, Durable). Otherwise, Clonable translates any site into 142+ languages, keeps translations in sync and handles international SEO." },
      { q: "How much does website translation software cost?", a: "Clonable has a free plan for 20 translated pages and paid plans from €49 a month; Framer charges $20 per locale; Geo Targetly starts at $9 a month billed yearly (checked December 2026)." },
      { q: "Do I need a separate site for each country?", a: "Not always. You can serve translated versions on one domain, or send visitors to country sites with Geo Targetly. Either way, add hreflang tags so search engines show the right version." },
    ],
    categories: ["website-translation", "website-no-code"],
    keyword: "website translation tool",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "ai-meeting-note-takers",
    title: "Best AI Meeting Note Takers",
    h1: "Best AI meeting note takers",
    description: "AI meeting notes compared: Granola, Fyxer and Lindy. Bot-free recording, CRM sync, free plans, privacy and verified prices.",
    need: "ai",
    useCases: ["meeting-notes"],
    tools: ["granola", "fyxer", "lindy"],
    intro: "An AI note taker records your calls, writes a summary and lists the actions agreed. Granola records device audio with no meeting bot, so it works with any meeting app and in person; Fyxer joins Zoom and Teams meetings and also sorts your inbox; Lindy takes notes and handles scheduling, prep and follow-up from Slack.",
    query: "AI meeting note taker",
    howToChoose: [
      { title: "Bot or no bot?", text: "Granola records from your device, so no bot joins the call. Fyxer joins Zoom and Teams meetings to record them." },
      { title: "Notes only, or an assistant?", text: "Fyxer also sorts email and drafts replies; Lindy also runs routines and follow-ups inside Slack." },
      { title: "Send notes to your CRM", text: "Granola's Business plan pushes notes to HubSpot, Salesforce, Attio, Notion and Zapier." },
      { title: "Check the privacy terms", text: "Granola deletes audio after transcription and lets you opt out of model training; Fyxer stores data in the EU and is SOC 2 Type II and ISO 27001 certified." },
    ],
    faqs: [
      { q: "What is the best AI meeting note taker?", a: "Granola for bot-free notes that work in any meeting app; Fyxer if you also want inbox help; Lindy if your team lives in Slack and wants follow-ups automated." },
      { q: "Is there a free AI note taker?", a: "Granola's free Basic plan keeps 30 days of meeting history, and Fyxer's free plan includes 400 credits a month. Lindy gives $50 of free credits for 7 days (checked December 2026)." },
      { q: "Do I need to tell people I'm recording?", a: "Recording rules differ by country and some require everyone's consent. Tell participants when a call is recorded or transcribed." },
    ],
    categories: ["ai-tools", "productivity"],
    keyword: "ai note taker",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "ai-email-assistants",
    title: "Best AI Email Assistants for Your Inbox",
    h1: "Best AI email assistants for your inbox",
    description: "AI that sorts your inbox and drafts replies: Fyxer, Superhuman, Lindy and Marblism compared. What each one does, privacy and verified prices.",
    need: "ai",
    useCases: ["ai-agents", "ai-general"],
    queryPattern: /inbox|e-?mail/i,
    tools: ["fyxer", "superhuman", "lindy", "marblism"],
    intro: "An AI email assistant sorts incoming mail, drafts replies in your tone and reminds you to follow up. Fyxer labels email as To respond, FYI or Marketing and never sends anything on its own; Superhuman Mail adds Split Inbox and auto-drafts on top of Gmail or Outlook; Lindy and Marblism bundle email help with other AI assistants.",
    query: "AI assistant for my inbox",
    howToChoose: [
      { title: "Gmail or Outlook?", text: "Superhuman works with Gmail and Outlook only. Check your mail provider is supported before you sign up." },
      { title: "Drafts only, or sending too?", text: "Fyxer never sends email on its own and Marblism's Eva only drafts emails, so you review every message. Lindy asks for approval before anything with outside impact is sent." },
      { title: "Inbox only, or a wider assistant?", text: "Fyxer also takes meeting notes; Lindy runs routines in Slack; Marblism includes AI employees for calls, leads, social posts and SEO articles." },
      { title: "Price per person", text: "Most assistants charge per user. Superhuman Mail itself needs the Business plan at $33 per member a month billed annually." },
    ],
    faqs: [
      { q: "What is the best AI email assistant?", a: "Fyxer for sorting and reply drafts that sound like you; Superhuman for the fastest email app on Gmail or Outlook; Lindy if you want one assistant across email, meetings and Slack." },
      { q: "Is there a free AI email assistant?", a: "Fyxer has a free plan with 400 credits a month, but inbox sorting and reply drafts need a paid plan. Superhuman's free plan includes Grammarly, not Superhuman Mail." },
      { q: "Will an AI assistant send emails without asking me?", a: "Not these. Fyxer never sends email on its own, Marblism's Eva only drafts, and Lindy asks for approval before anything with outside impact is sent." },
    ],
    categories: ["ai-tools", "productivity"],
    keyword: "ai email assistant",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "e-signature-software",
    title: "Best E-signature Software for Small Business",
    h1: "Best e-signature software for small businesses",
    description: "Sign contracts online: SignNow, Signeasy and Oneflow compared. Legal compliance, EU eIDs, user limits and verified prices.",
    need: "productivity",
    useCases: ["e-signature"],
    tools: ["signnow", "signeasy", "oneflow"],
    intro: "E-signature software sends documents for signing online with an audit trail. SignNow starts at $8 a month billed annually with unlimited users; Signeasy lets you sign inside Gmail, Google Docs and Microsoft apps; Oneflow is full contract management for European teams, with EU eIDs such as BankID and MitID.",
    query: "E-signature for contracts",
    howToChoose: [
      { title: "How many contracts a year?", text: "SignNow plans include 100 signature invites a year and Signeasy's Personal plan allows 5 envelopes a month. Count your volume before choosing." },
      { title: "Is it legally valid where you sign?", text: "SignNow and Signeasy comply with eIDAS, UETA and ESIGN. Oneflow supports EU eIDs such as BankID, MitID, itsme and German Yes.com." },
      { title: "Signing or full contract management?", text: "Oneflow adds live editing, comments, approvals and AI contract review, but starts at €250 a month billed annually." },
    ],
    faqs: [
      { q: "What is the cheapest e-signature software?", a: "Signeasy's Personal plan starts at $7 a month and SignNow's Business plan at $8 a month, both billed annually. SignNow includes unlimited users (checked December 2026)." },
      { q: "Are e-signatures legally binding?", a: "In most countries, yes. SignNow and Signeasy state compliance with eIDAS in the EU and ESIGN and UETA in the US. Some documents still need a qualified or wet signature, so check local rules." },
      { q: "Which e-signature tool is best for European companies?", a: "Oneflow is run from Sweden, is ISO 27001 certified and supports EU eIDs. For simpler signing, SignNow and Signeasy are eIDAS-compliant." },
    ],
    categories: ["productivity", "security-compliance"],
    keyword: "e-signature software",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "time-tracking-software",
    title: "Best Time Tracking Software for Remote Teams",
    h1: "Best time tracking software for remote teams",
    description: "Compare Hubstaff, Time Doctor, DeskTime, Insightful, Mera Work and ActivTrak: automatic time tracking, timesheets and activity reports. Verified prices.",
    need: "productivity",
    useCases: ["time-tracking"],
    queryPattern: /time ?track|timesheet|employee monitor|zaman takib|mesai takib|zeiterfassung/i,
    tools: ["hubstaff", "time-doctor", "desktime", "insightful", "mera-work", "activtrak"],
    intro: "Time tracking software records who worked on what and for how long, so you can bill clients, run payroll and spot overload in a remote team. Mera Work starts at $3 per user a month billed yearly, Hubstaff at $4.99 per seat billed annually and DeskTime at $6.42 per user billed annually. Time Doctor puts every feature in one plan at $12 per user billed annually, and ActivTrak is free for up to 3 workers.",
    query: "Time tracking software for my remote team",
    howToChoose: [
      { title: "Billing hours or understanding workload?", text: "Hubstaff, DeskTime and Time Doctor focus on hours, timesheets and payroll. ActivTrak and Insightful focus on team-wide analytics such as workload and capacity." },
      { title: "Check what counts as a paid seat", text: "Hubstaff and Time Doctor bill owners, managers and admins as users. Insightful only counts the people whose work is tracked." },
      { title: "Be open with your team", text: "Screenshots, app and URL tracking need clear employee notice or consent and a check of local law. Start with the features you really need." },
    ],
    faqs: [
      { q: "What is the cheapest time tracking software for a team?", a: "Mera Work starts at $3 per user a month billed yearly and Hubstaff at $4.99 per seat billed annually (minimum 2 paid seats). ActivTrak is free for up to 3 workers (official sites, December 2026)." },
      { q: "Which time tracker pays contractors too?", a: "Hubstaff has built-in team payments through PayPal, Payoneer, Wise and Bitwage, so you can pay contractors for tracked hours." },
      { q: "Is there a free trial?", a: "Hubstaff, Time Doctor and DeskTime offer a 14-day free trial with no card, and Insightful offers a free trial without a card on its Analytics plan." },
    ],
    categories: ["employee-monitoring", "productivity"],
    keyword: "time tracking software",
    reviewedAt: "2026-12-19",
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);

/** Guide that best fits a parsed search: same need and the most shared use-cases. */
export function guideFor(need: NeedId | undefined, useCases: UseCase[], businessType?: BusinessType, query = ""): Guide | undefined {
  if (!need) return undefined;
  return guides
    .filter((g) => g.need === need && (!g.businessType || g.businessType === businessType) && (!g.queryPattern || g.queryPattern.test(query)))
    .map((g) => ({ g, hits: g.useCases.filter((u) => useCases.includes(u)).length }))
    .filter((x) => x.hits > 0)
    .sort((a, b) => b.hits - a.hits)[0]?.g;
}
