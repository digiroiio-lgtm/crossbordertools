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
    tools: ["apollo", "woodpecker", "snov-io", "hunter", "salesflow", "buzz-ai"],
    intro: "Cold email software finds prospects, sends personalised sequences and stops when someone replies. Apollo and Hunter have free plans to start; Woodpecker starts at $39 a month for 5,000 emails; Snov.io includes unlimited team seats and email warm-ups on every plan. If you also want LinkedIn steps, Salesflow and Buzz.ai combine both channels.",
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
    categories: ["crm-sales", "trade-intelligence"],
    keyword: "cold email software",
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
  },
  {
    slug: "ai-website-builders",
    title: "Best AI Website Builders for Small Businesses",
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
  },
  {
    slug: "business-bank-account-non-residents",
    title: "Best Business Bank Accounts for Non-Residents",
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
    categories: ["trade-intelligence", "crm-sales"],
    keyword: "email finder",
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
  },
  {
    slug: "social-media-scheduling-tools",
    title: "Best Social Media Scheduling Tools",
    h1: "Best social media scheduling tools",
    description: "Schedule posts across social networks: Buffer, Hootsuite, Sintra and Marblism compared. Free plans, AI writing, per-channel pricing and limits.",
    need: "marketing",
    useCases: ["social-media"],
    tools: ["buffer", "hootsuite", "sintra", "marblism"],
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
  },
  {
    slug: "ecommerce-accounting-software",
    title: "Best Accounting Software for E-commerce Sellers",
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
  },
  {
    slug: "expense-management-software",
    title: "Best Expense Management Software and Company Cards",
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
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);

/** Guide that best fits a parsed search: same need and the most shared use-cases. */
export function guideFor(need: NeedId | undefined, useCases: UseCase[], businessType?: BusinessType): Guide | undefined {
  if (!need) return undefined;
  return guides
    .filter((g) => g.need === need && (!g.businessType || g.businessType === businessType))
    .map((g) => ({ g, hits: g.useCases.filter((u) => useCases.includes(u)).length }))
    .filter((x) => x.hits > 0)
    .sort((a, b) => b.hits - a.hits)[0]?.g;
}
