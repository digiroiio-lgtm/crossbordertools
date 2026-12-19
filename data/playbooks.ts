import type { BusinessType, NeedId, Region, UseCase } from "@/data/types";
import type { Faq } from "@/data/seo";

/**
 * Situation playbooks: one real-world situation, the jobs it needs done in order,
 * and the tool our score picks for each job. Copy never quotes a price: prices on
 * the page come from each tool's verified data. The order of tools inside a step
 * is decided by the Tool Match Score, never by commission.
 */
export interface PlaybookStep {
  title: string;
  /** Why this step matters, in plain words. */
  why: string;
  need: NeedId;
  useCases: UseCase[];
  /** Candidates; the score picks the order. Empty = advice-only step. */
  tools: string[];
  /** Where the company signing up is registered at this step (eligibility). */
  origin?: Region;
  optional?: boolean;
}

export interface Playbook {
  slug: string;
  /** title + " | YourGrowthTools" ≤ 70 characters. */
  title: string;
  h1: string;
  /** ≤ 160 characters. */
  description: string;
  /** Who it's for, one line. */
  who: string;
  /** Answer-first summary. */
  intro: string;
  targets: Region[];
  /** Where the reader is based, when the situation only applies to them (gates the finder's goal plan). */
  from?: Region;
  businessType?: BusinessType;
  /** Typical team size for this situation; feeds the size criterion of the score. */
  teamSize?: number;
  /** Typical monthly budget per tool (USD) for this situation; feeds the budget criterion. Shown on the page. */
  budgetUsd?: number;
  steps: PlaybookStep[];
  faqs: Faq[];
  /** Pre-filled into /find. */
  query: string;
  /** false = never offered as the finder's "next steps" plan (single-need stacks). */
  goalPlan?: boolean;
  keyword: string;
  reviewedAt: string;
}

export const playbooks: Playbook[] = [
  {
    slug: "run-a-uk-company-from-abroad",
    title: "Running a UK Ltd From Abroad: The Tools You Need",
    h1: "Running a UK Ltd from abroad: the tools you need",
    description: "The tool stack for running a UK limited company from another country: a business account that accepts you, accounting and VAT, receipts and contracts.",
    who: "Founders who live outside the UK and own, or are about to register, a UK limited company.",
    intro: "Running a UK Ltd from another country mostly comes down to four jobs: an account that will open for a UK company with a non-resident director, accounting that handles UK VAT, a way to keep receipts in order for your accountant, and signing contracts online. Here is what we would use for each, ranked by our Tool Match Score.",
    teamSize: 2,
    budgetUsd: 50,
    targets: ["UK"],
    steps: [
      { title: "Register the company", why: "UK companies are registered with Companies House, the UK government register. You can file directly, but from abroad a formation agent is easier: it checks your ID, gives you a UK registered address and files for you. Both agents below only accept founders who live in their list of countries, so check yours first.", need: "formation", useCases: ["uk-ltd", "registered-agent"], tools: ["1st-formations", "rapid-formations", "hoxton-mix"] },
      { title: "Open a business account", why: "High-street banks can be slow or hard to open from abroad, so online accounts are usually the practical choice. Sort this out before you invoice anyone.", need: "banking", useCases: ["business-account", "multi-currency"], tools: ["wise-business", "airwallex", "revolut-business", "mercury"], origin: "UK" },
      { title: "Set up accounting and VAT", why: "You need bookkeeping that files UK VAT and that your accountant already knows.", need: "accounting", useCases: ["bookkeeping", "vat-tax"], tools: ["xero", "quickbooks", "zoho-books", "sage"], origin: "UK" },
      { title: "Capture receipts and bills", why: "From abroad, paper gets lost. Snap every receipt so it lands in your accounts.", need: "accounting", useCases: ["receipts"], tools: ["dext", "xero", "quickbooks"], origin: "UK", optional: true },
      { title: "Sign contracts online", why: "You won't be there in person, so clients and suppliers sign online.", need: "productivity", useCases: ["e-signature"], tools: ["signnow", "signeasy", "oneflow"], optional: true },
    ],
    faqs: [
      { q: "Can I open a UK business account if I don't live in the UK?", a: "Often yes with online providers, but each one sets its own rules on where directors live and where the company is registered. The accounts in step 2 are the ones our data shows accept UK-registered companies; check each provider's eligibility page for your director's country before you apply." },
      { q: "Do I need an accountant as well as accounting software?", a: "Software keeps the books and files VAT, but most non-resident founders still use an accountant for the annual accounts and corporation tax return. Pick software your accountant already uses." },
      { q: "Is this tool order paid for?", a: "No. Each step is ranked by our Tool Match Score from verified prices, features and country rules. Affiliate commissions never change the order." },
    ],
    query: "UK Ltd run from abroad: business bank account, accounting and VAT",
    keyword: "run uk company from abroad",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "sell-to-the-us-from-turkiye",
    title: "Selling to the US From Türkiye: LLC, Bank, Payments",
    h1: "Selling to the US from Türkiye: company, bank and payments",
    description: "How Turkish businesses sell to US customers: forming a US LLC, a US business account, getting paid by marketplaces and keeping US-ready books.",
    who: "Turkish founders, exporters and online sellers who want US customers or US marketplaces.",
    intro: "Many US payment and banking providers don't accept companies registered in Türkiye. The common route is to form a US LLC, open a US business account for it, and receive marketplace payouts through a provider that works with both. Below is the order we'd do it in, with our top pick for each step.",
    teamSize: 2,
    budgetUsd: 50,
    targets: ["US"],
    from: "TR",
    steps: [
      { title: "Form a US company (LLC)", why: "A US company opens the door to US banks, Stripe and US marketplaces that turn down Turkish companies.", need: "formation", useCases: ["us-llc", "registered-agent"], tools: ["doola", "firstbase", "stripe-atlas"] },
      { title: "Open a US business account", why: "Once the LLC exists, it needs an account in its own name to get paid in dollars.", need: "banking", useCases: ["business-account"], tools: ["mercury", "wise-business", "airwallex", "revolut-business"], origin: "US" },
      { title: "Get paid by marketplaces and clients", why: "Amazon, Etsy and other platforms pay out to a provider; this is where your dollars arrive.", need: "payments", useCases: ["receive-payments", "marketplace-payouts"], tools: ["payoneer", "wise-business", "airwallex"], origin: "US" },
      { title: "Keep US-ready books", why: "A US LLC still files with the IRS every year, so keep clean books from day one.", need: "accounting", useCases: ["bookkeeping"], tools: ["quickbooks", "xero", "zoho-books"], origin: "US" },
    ],
    faqs: [
      { q: "Can a company registered in Türkiye open Wise Business or Mercury?", a: "Not as of our last check: Wise Business, Airwallex, Revolut Business and Mercury don't accept companies registered in Türkiye. A US LLC owned from Türkiye is a different case, because the company itself is registered in the US." },
      { q: "Do I need to live in the US to form an LLC?", a: "No. Formation services like the ones in step 1 work with non-US founders and provide the registered agent address the state requires." },
      { q: "Is this tool order paid for?", a: "No. Each step is ranked by our Tool Match Score from verified prices, features and country rules. Affiliate commissions never change the order." },
    ],
    query: "Turkish company selling to the US: US LLC, US bank account and marketplace payouts",
    keyword: "sell to us from turkey",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "launch-an-online-store-for-europe",
    title: "Launching an Online Store That Sells Across Europe",
    h1: "Launching an online store that sells across Europe",
    description: "The tool stack for an online store selling to European customers: store builder, email marketing, shipping labels, accounting sync and customer support.",
    who: "New and growing online stores that ship to customers in more than one European country.",
    intro: "Selling across Europe means more than a shop: you need email that respects GDPR, cheaper labels for many carriers, accounting that keeps up with every order, and a support inbox that doesn't drown. Here is the stack we'd build, one step at a time, ranked by our Tool Match Score for European stores.",
    teamSize: 3,
    budgetUsd: 100,
    targets: ["EU"],
    businessType: "ecommerce",
    steps: [
      { title: "Build the store", why: "Pick the platform first; every other tool plugs into it.", need: "website", useCases: ["website", "receive-payments"], tools: ["shopify", "wix", "squarespace"] },
      { title: "Email marketing", why: "Welcome and abandoned-cart emails bring shoppers back without paying for another ad.", need: "marketing", useCases: ["email-marketing", "ecommerce-sync"], tools: ["omnisend", "mailerlite", "rapidmail", "privy", "brevo"] },
      { title: "Shipping labels", why: "European orders go through many carriers; a label tool compares them in one place.", need: "logistics", useCases: ["shipping-labels", "returns"], tools: ["sendcloud", "shippo"] },
      { title: "Sync sales to accounting", why: "Hundreds of small orders, fees and refunds need to reach your books automatically.", need: "accounting", useCases: ["ecommerce-sync", "bookkeeping"], tools: ["synder", "xero", "quickbooks", "zoho-books"] },
      { title: "Customer support", why: "One inbox for email, chat and order questions keeps response times down.", need: "support", useCases: ["helpdesk", "live-chat"], tools: ["gorgias", "edesk", "tidio"], optional: true },
    ],
    faqs: [
      { q: "Which email marketing tool is best for GDPR?", a: "All the tools in step 2 support sign-up consent, but where data is stored differs. Check each tool's notes above: some host data only in the EU." },
      { q: "Do I need all five steps on day one?", a: "No. Store, email and shipping are the first three. Add accounting sync once orders pile up, and a helpdesk when support email gets hard to track." },
      { q: "Is this tool order paid for?", a: "No. Each step is ranked by our Tool Match Score from verified prices, features and country rules. Affiliate commissions never change the order." },
    ],
    query: "online store selling across Europe: email marketing, shipping labels and accounting",
    keyword: "start online store europe",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "hire-your-first-employee-abroad",
    title: "Hiring Your First Employee in Another Country",
    h1: "Hiring your first employee in another country",
    description: "How small companies hire abroad without opening a local entity: an employer of record, signed contracts and secure access for your new hire.",
    who: "Small companies hiring their first person in a country where they have no entity.",
    intro: "You don't need to open a company in another country to hire someone there. An employer of record (EOR) employs them legally for you, runs local payroll and handles the contract. Add e-signatures for the paperwork and a password manager so your new hire gets secure access on day one.",
    teamSize: 5,
    targets: ["GLOBAL"],
    steps: [
      { title: "Hire through an employer of record", why: "The EOR becomes the legal employer in that country, so you avoid setting up an entity for one person.", need: "hiring", useCases: ["eor", "payroll"], tools: ["deel", "remote", "oyster", "papaya-global", "remotepeople"] },
      { title: "Sign offer letters and contracts", why: "Your hire signs online, wherever they are.", need: "productivity", useCases: ["e-signature"], tools: ["signnow", "signeasy", "oneflow"], optional: true },
      { title: "Share logins securely", why: "Give access to your tools without sending passwords over chat or email.", need: "productivity", useCases: ["password-manager"], tools: ["1password"], optional: true },
    ],
    faqs: [
      { q: "What's the difference between an employee through an EOR and a contractor?", a: "An employee through an EOR gets a local employment contract, payroll and benefits. A contractor invoices you. Treating someone as a contractor when they work like an employee can break local rules, so use an EOR when the role is full-time and long-term." },
      { q: "Can I start with contractors and switch to an EOR later?", a: "Yes. Most EOR providers in step 1 also pay contractors, so you can move someone over without changing tools." },
      { q: "Is this tool order paid for?", a: "No. Each step is ranked by our Tool Match Score from verified prices, features and country rules. Affiliate commissions never change the order." },
    ],
    query: "hire my first employee abroad with an employer of record",
    keyword: "hire employee in another country",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "find-b2b-buyers-abroad",
    title: "Finding B2B Buyers Abroad: Data, Outreach and CRM",
    h1: "Finding B2B buyers abroad: data, outreach and CRM",
    description: "The tool stack exporters and B2B sellers use to find foreign buyers: trade data, decision-maker contacts, cold email that lands, and a CRM to close.",
    who: "Exporters, manufacturers and B2B companies looking for importers, distributors or business customers in other countries.",
    intro: "Finding buyers abroad works best as a pipeline: find who already imports what you sell, get the right person's email, send outreach that reaches the inbox, and track every conversation until it closes. Here is the tool we'd pick for each part.",
    teamSize: 5,
    budgetUsd: 150,
    targets: ["GLOBAL"],
    businessType: "import-export",
    steps: [
      { title: "Find companies that already buy what you sell", why: "Import records show who is buying your product today, and from whom.", need: "leads", useCases: ["trade-data", "find-buyers"], tools: ["volza", "apollo"] },
      { title: "Get decision-maker contacts", why: "A company name isn't enough; you need the buyer's or owner's email.", need: "leads", useCases: ["contact-data"], tools: ["apollo", "hunter", "snov-io"] },
      { title: "Make sure your emails land", why: "New domains and unverified lists end up in spam. Warm up and clean the list first.", need: "leads", useCases: ["email-deliverability"], tools: ["warmupinbox", "emaillistverify"], optional: true },
      { title: "Send cold email outreach", why: "Personalised sequences with follow-ups do the heavy lifting.", need: "leads", useCases: ["email-outreach"], tools: ["woodpecker", "apollo", "snov-io", "hunter"] },
      { title: "Track deals in a CRM", why: "Replies turn into quotes, samples and orders; keep them in one pipeline.", need: "crm", useCases: ["sales-crm", "pipeline-automation"], tools: ["pipedrive", "hubspot", "close"] },
    ],
    faqs: [
      { q: "Is cold email to foreign buyers legal?", a: "B2B cold email is allowed in many countries but the rules differ, especially in the EU and UK. Email business addresses, say who you are, and always include an easy way to opt out." },
      { q: "Can one tool do contacts, outreach and CRM?", a: "Some can. Apollo covers contacts, outreach and a basic CRM, which is why it appears in several steps. Separate tools usually go deeper on each job." },
      { q: "Is this tool order paid for?", a: "No. Each step is ranked by our Tool Match Score from verified prices, features and country rules. Affiliate commissions never change the order." },
    ],
    query: "find B2B buyers abroad: import data, contacts, cold email and CRM",
    keyword: "find buyers abroad",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "get-paid-by-international-clients",
    title: "How Freelancers Get Paid by International Clients",
    h1: "Getting paid by international clients as a freelancer or agency",
    description: "How freelancers and agencies invoice clients abroad and get paid with low fees: invoicing, multi-currency accounts and contracts clients sign online.",
    who: "Freelancers, consultants and small agencies with clients in other countries.",
    intro: "Getting paid from abroad is three jobs: send a professional invoice, receive the money in the client's currency without losing a chunk to bank fees, and have a signed agreement before you start. Here is what we'd use for each, checked against where your business is registered.",
    teamSize: 1,
    budgetUsd: 30,
    targets: ["GLOBAL"],
    businessType: "freelancing",
    steps: [
      { title: "Receive payments in other currencies", why: "Local account details in USD, EUR or GBP let clients pay you like a local supplier.", need: "payments", useCases: ["receive-payments", "multi-currency"], tools: ["payoneer", "wise-business", "airwallex", "revolut-business", "paysera"] },
      { title: "Send invoices and track who has paid", why: "Clear invoices with reminders get you paid faster.", need: "accounting", useCases: ["invoicing", "bookkeeping"], tools: ["zoho-books", "xero", "quickbooks"] },
      { title: "Sign the agreement first", why: "A signed scope and payment terms protect you when a client abroad pays late.", need: "productivity", useCases: ["e-signature"], tools: ["signeasy", "signnow", "oneflow"], optional: true },
    ],
    faqs: [
      { q: "What if my business is registered in Türkiye or the UAE?", a: "Wise Business, Airwallex and Revolut Business don't accept companies registered there as of our last check, so the first step shows what remains. Use the tool finder with your country for a personal ranking." },
      { q: "Do I need a business account or is a personal one fine?", a: "Many providers require a business account for business income, and it keeps your books clean. If you're a sole trader, check whether the provider accepts sole traders in your country." },
      { q: "Is this tool order paid for?", a: "No. Each step is ranked by our Tool Match Score from verified prices, features and country rules. Affiliate commissions never change the order." },
    ],
    query: "freelancer getting paid by international clients: multi-currency account and invoicing",
    keyword: "get paid by international clients",
    reviewedAt: "2026-12-18",
  },
  {
    slug: "start-a-us-llc-from-anywhere",
    title: "Start a US LLC From Anywhere: The Tool Stack",
    h1: "Starting a US LLC from anywhere: the tool stack",
    description: "The tools non-US founders use to start and run a US LLC: formation and registered agent, a US address, a business account, payments and bookkeeping.",
    who: "Founders who live outside the US and want a US LLC to sell to US customers, use US platforms or get paid in dollars.",
    intro: "Starting a US LLC from abroad is five jobs: form the company with a registered agent, get a US address for mail, open an account in the LLC's name, set up a way to get paid, and keep books for the yearly US filings. Forming the LLC does not guarantee that a bank or payment provider will accept you, so each step below only picks tools our data shows accept a US-registered company. Picks are ranked by our Tool Match Score.",
    teamSize: 1,
    budgetUsd: 50,
    targets: ["US"],
    steps: [
      { title: "Form the LLC with a registered agent", why: "Every US LLC needs a registered agent in its state. A formation service files the paperwork, acts as your agent and can get your EIN, the US tax number banks ask for.", need: "formation", useCases: ["us-llc", "registered-agent"], tools: ["doola", "firstbase", "stripe-atlas"] },
      { title: "Get a US business address", why: "Banks and platforms often ask for a US address that isn't the registered agent's. A virtual mailbox scans your post so you can read it from anywhere.", need: "formation", useCases: ["virtual-address"], tools: ["ipostal1", "anytime-mailbox", "northwest-registered-agent"], optional: true },
      { title: "Open a business account for the LLC", why: "The LLC needs an account in its own name. Online providers are usually the practical route for non-resident owners; approval is never automatic.", need: "banking", useCases: ["business-account"], tools: ["mercury", "wise-business", "airwallex", "revolut-business"], origin: "US" },
      { title: "Get paid by clients and marketplaces", why: "Card payments, marketplace payouts and client transfers each need a provider that accepts your LLC.", need: "payments", useCases: ["receive-payments", "marketplace-payouts"], tools: ["payoneer", "airwallex", "wise-business", "paddle"], origin: "US" },
      { title: "Keep books for the yearly US filings", why: "A US LLC owned by a non-resident still files with the IRS every year, so clean books from day one save money at tax time.", need: "accounting", useCases: ["bookkeeping"], tools: ["quickbooks", "xero", "zoho-books", "doola"], origin: "US" },
    ],
    faqs: [
      { q: "Do I need to live in the US to form an LLC?", a: "No. Formation services such as doola, Firstbase and Stripe Atlas form LLCs for founders who live outside the US. They do not serve founders in sanctioned countries, so check their country rules first." },
      { q: "Does forming an LLC guarantee a US bank account?", a: "No. Each bank and payment provider runs its own checks on the owners, where they live and what the business does. The account step shows the providers our data says accept a US-registered company; approval is still their decision." },
      { q: "Is this tool order paid for?", a: "No. Each step is ranked by our Tool Match Score from verified prices, features and country rules. Affiliate commissions never change the order." },
    ],
    query: "non-US founder starting a US LLC: formation, US address, business account, payments and bookkeeping",
    keyword: "start us llc from abroad",
    reviewedAt: "2026-12-19",
  },
  {
    slug: "open-a-global-business-account",
    title: "Open a Global Business Account: Multi-Currency Stack",
    h1: "Opening a global business account: the multi-currency stack",
    description: "The tools for holding, receiving and spending money in several currencies: a multi-currency business account, payouts, company cards and accounting sync.",
    who: "Companies that sell abroad, pay suppliers in other currencies or want local account details in USD, EUR and GBP.",
    intro: "A global business account setup is four jobs: a multi-currency account with local details, a way to receive client and marketplace payments, company cards for spending, and a link to your accounting so every currency lands in the books. Which providers will open depends on where your company is registered, so personalise this stack with your country before you apply.",
    teamSize: 3,
    budgetUsd: 50,
    targets: ["GLOBAL"],
    goalPlan: false,
    steps: [
      { title: "Open a multi-currency business account", why: "Local account details in several currencies let customers pay you like a local company and cut conversion fees.", need: "banking", useCases: ["business-account", "multi-currency"], tools: ["wise-business", "airwallex", "revolut-business", "paysera", "mercury"] },
      { title: "Receive client and marketplace payments", why: "Marketplaces and some clients pay out only to certain providers; make sure yours is one of them.", need: "payments", useCases: ["receive-payments", "marketplace-payouts"], tools: ["payoneer", "airwallex", "wise-business"] },
      { title: "Issue company cards", why: "Cards per employee or per supplier keep spending visible and separate.", need: "banking", useCases: ["corporate-cards"], tools: ["airwallex", "revolut-business", "soldo", "mercury"], optional: true },
      { title: "Sync every currency to your accounting", why: "Multi-currency transactions need accounting software that handles exchange rates, or your books drift.", need: "accounting", useCases: ["bookkeeping", "multi-currency"], tools: ["xero", "quickbooks", "zoho-books"] },
    ],
    faqs: [
      { q: "Can a company from any country open these accounts?", a: "No. Wise Business, Airwallex and Revolut Business don't accept companies registered in Türkiye or the UAE as of our last check, and Mercury only serves US companies. Use Personalise this stack to see only providers that accept your company." },
      { q: "Is a multi-currency account the same as a bank account?", a: "Not always. Several providers are licensed payment or e-money institutions rather than banks, so deposit protection rules differ. Check each provider's licence page for your country." },
      { q: "Is this tool order paid for?", a: "No. Each step is ranked by our Tool Match Score from verified prices, features and country rules. Affiliate commissions never change the order." },
    ],
    query: "global multi-currency business account: receive payments, company cards and accounting",
    keyword: "global business account",
    reviewedAt: "2026-12-19",
  },
];

export const getPlaybook = (slug: string) => playbooks.find((p) => p.slug === slug);
