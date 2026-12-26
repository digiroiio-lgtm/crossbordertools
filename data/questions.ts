/**
 * Q&A pages (/questions/[slug]): one long-tail question per page, answered briefly
 * and then in detail. Every fact about a tool comes from its verified profile
 * (data/profiles.ts, data/partner-tools.ts); tests/questions.test.ts checks every
 * price and percentage against the listed tools' data. Sources shown on the page
 * are the official pages recorded when each tool was verified.
 */
import type { Faq } from "./seo";

export interface Question {
  slug: string;
  /** The question, used as the H1. */
  question: string;
  /** Page title without the " | YourGrowthTools" suffix. */
  title: string;
  description: string;
  /** Direct answer, roughly 30–70 words. */
  answer: string;
  sections: { h: string; p: string }[];
  /** Tools the answer mentions, in the order they're mentioned. */
  tools: string[];
  best?: string[];
  compare?: string[];
  alternatives?: string[];
  /** Search sent to /find from the CTA. */
  query: string;
  faqs: Faq[];
  reviewedAt: string;
  /** Extra official pages used for this answer, shown first under Sources. */
  sources?: string[];
}

const R = "2026-12-18";

export const questions: Question[] = [
  {
    slug: "can-a-non-us-resident-form-a-us-llc",
    question: "Can a non-US resident form a US LLC?",
    title: "Can a Non-US Resident Form a US LLC?",
    description: "Yes. Non-US founders can form a US LLC online without visiting the US. See what doola, Firstbase and Stripe Atlas include and what they cost.",
    answer: "Yes. You don't need to be a US citizen or resident to form a US LLC, and you don't need to travel. Formation services such as doola, Firstbase and Stripe Atlas file the company, get your EIN and act as your registered agent, all online.",
    sections: [
      { h: "What a formation service does for you", p: "doola's Starter plan includes the EIN, a registered agent and a US address, and is built for non-US founders. Firstbase forms an LLC or C-Corp in Delaware or Wyoming with an expedited EIN and serves founders from 190+ countries. Stripe Atlas forms a Delaware C-Corp or LLC, usually in one business day, and sets up a Stripe account ready to accept payments." },
      { h: "What it costs", p: "doola formation starts from $297/year plus state fees, and annual state reports and tax filings need its Tax & Compliance plan ($1,999/year). Firstbase starts from $99 one-time, with a registered agent at $299/year per state. Stripe Atlas charges a $500 one-time setup fee, then $100/year for the registered agent." },
      { h: "Who can't use these services", p: "Firstbase won't serve founders who live in or operate from sanctioned countries such as Russia, Iran or Belarus. Stripe Atlas isn't available for businesses in or with customers or staff in Cuba, Iran, North Korea, Syria or Crimea. Forming the company is only the first step: you still have yearly state and federal filings." },
    ],
    tools: ["doola", "firstbase", "stripe-atlas"],
    compare: ["doola-vs-firstbase", "doola-vs-stripe-atlas", "firstbase-vs-stripe-atlas"],
    best: ["business-bank-account-non-residents"],
    query: "form a US LLC as a non-US founder",
    faqs: [
      { q: "Do I need to visit the US to form an LLC?", a: "No. doola, Firstbase and Stripe Atlas handle formation online, including the EIN, so you can set up the company from abroad." },
      { q: "Which state should a non-US founder choose?", a: "Stripe Atlas forms companies in Delaware only. Firstbase offers Delaware or Wyoming. The right state depends on your plans: investors often expect a Delaware company." },
    ],
    reviewedAt: R,
  },
  {
    slug: "do-i-need-an-employer-of-record",
    question: "Do I need an employer of record to hire abroad?",
    title: "Do I Need an Employer of Record to Hire Abroad?",
    description: "When you need an employer of record (EOR) to hire staff abroad, when contractors are enough, and which EOR providers to compare.",
    answer: "You need an employer of record (EOR) if you want to hire someone as a full employee in a country where your company has no local entity. If the person works as an independent contractor, a contractor platform is usually enough and costs far less.",
    sections: [
      { h: "What an EOR does", p: "An EOR legally employs your team member in their country, runs local payroll and benefits, and handles employment compliance, while you manage the day-to-day work. Deel employs staff in 130+ countries without a local entity, Remote in 90+ countries, Oyster in 120+ and Papaya Global in 180+." },
      { h: "When contractors are enough", p: "If the person works independently on their own schedule, you can usually pay them as a contractor. Remote's Contractor Management pays contractors in 190+ countries and you only pay for contractors active that month; Oyster's contractor product is free for the first 30 days. Misclassifying an employee as a contractor is a legal risk, so check local rules." },
      { h: "How to choose a provider", p: "Compare the countries you need, the contract terms and support. Deel is month-to-month; Remote and Oyster quote EOR on annual contracts; RemotePeople gives you a dedicated account manager and confirms the final price in a proposal." },
    ],
    tools: ["deel", "remote", "oyster", "papaya-global", "remotepeople"],
    compare: ["remote-vs-deel", "deel-vs-oyster", "remote-vs-oyster", "deel-vs-papaya-global"],
    alternatives: ["deel"],
    best: ["pay-international-contractors"],
    query: "employer of record to hire employees abroad",
    faqs: [
      { q: "Is an EOR the same as a PEO?", a: "No. An EOR becomes the legal employer in the worker's country. A PEO shares employer duties with your own company, which must already be set up in that country." },
      { q: "Can I hire through an EOR without a company abroad?", a: "Yes. That's the main reason to use one: Deel, Remote, Oyster and Papaya Global let you employ staff in countries where you have no local entity." },
    ],
    reviewedAt: R,
  },
  {
    slug: "how-much-does-an-employer-of-record-cost",
    question: "How much does an employer of record cost?",
    title: "How Much Does an EOR Cost per Employee per Month?",
    description: "EOR prices compared: Deel, Remote and Oyster from $599, Papaya Global from $499 and RemotePeople from $199 per employee a month.",
    answer: "Most employer of record services start at $499–$599 per employee per month. Deel, Remote and Oyster start at $599, Papaya Global at $499 and RemotePeople at $199 (EOR Select, conditions apply). The final price depends on the country and benefits.",
    sections: [
      { h: "Published starting prices", p: "Deel: EOR employees from $599/month each, month-to-month. Remote: EOR from $599 per employee/month on an annual contract, with no setup or platform fees. Oyster: EOR from $599/employee/month on an annual contract. Papaya Global: EOR from $499/employee/month. RemotePeople: from $199 (EOR Select, conditions apply) or $499 (EOR Global)." },
      { h: "Costs on top of the fee", p: "The EOR fee doesn't include the employee's salary, employer taxes or benefits. Oyster requires a refundable deposit for EOR hires, Remote may ask for a refundable reserve payment, and RemotePeople may add deposits and extra charges in its proposal." },
      { h: "When it's cheaper to use contractors", p: "If the person can legally work as a contractor, contractor platforms cost much less: Deel from $49/month per contractor, Remote and Oyster from $29/month each, and Papaya Global's contractor management has no monthly fee ($0 per contractor)." },
    ],
    tools: ["deel", "remote", "oyster", "papaya-global", "remotepeople"],
    compare: ["remote-vs-deel", "deel-vs-oyster", "papaya-global-vs-oyster"],
    alternatives: ["deel"],
    best: ["pay-international-contractors"],
    query: "cheapest employer of record",
    faqs: [
      { q: "Which EOR is the cheapest?", a: "Of the published prices we checked, RemotePeople's EOR Select starts lowest at $199 per employee a month, but its conditions are not published. Papaya Global starts at $499 and Deel, Remote and Oyster at $599." },
      { q: "Is there a free trial for EOR services?", a: "Deel and Papaya Global offer demos rather than free trials. Oyster lets you open a free account to explore before you hire." },
    ],
    reviewedAt: R,
  },
  {
    slug: "is-wise-business-a-bank",
    question: "Is Wise Business a bank?",
    title: "Is Wise Business a Bank? What It Can and Can't Do",
    description: "Wise Business isn't a full bank: no credit products. What it does well (40+ currencies, mid-market rates) and when to pick Revolut or Airwallex.",
    answer: "No. Wise Business is a multi-currency account, not a full bank: it doesn't offer credit products such as loans or overdrafts. It's built for holding and converting money in 40+ currencies at the mid-market exchange rate, with local account details in 22 currencies.",
    sections: [
      { h: "What Wise Business does well", p: "You can hold and convert 40+ currencies at the mid-market rate, with the fee shown separately, and get local account details in 22 currencies to receive payments like a local. There's no monthly fee; you pay a one-time set-up fee ($31 in the US, £50 in the UK) for account details, and conversion starts from 0.23%." },
      { h: "Who can't open one", p: "Wise Business isn't available to businesses based in Türkiye or the UAE. Payoneer is open to companies in both countries." },
      { h: "Alternatives with more banking features", p: "Revolut Business adds corporate cards that spend in 150+ currencies and accepts online and in-person payments. Airwallex offers multi-currency corporate cards even on its free plan. Neither is open to companies registered in Türkiye or the UAE." },
    ],
    tools: ["wise-business", "payoneer", "revolut-business", "airwallex"],
    compare: ["revolut-business-vs-wise", "airwallex-vs-wise", "wise-vs-payoneer"],
    alternatives: ["wise-business"],
    best: ["business-bank-account-non-residents"],
    query: "multi-currency business account",
    faqs: [
      { q: "Does Wise Business have a monthly fee?", a: "No. There's no monthly fee, only a one-time set-up fee ($31 in the US, £50 in the UK) to get account details, plus conversion fees from 0.23%." },
      { q: "Can I get a loan from Wise Business?", a: "No. Wise Business is not a full bank and offers no credit products." },
    ],
    reviewedAt: R,
  },
  {
    slug: "business-account-for-turkish-company",
    question: "Which international business accounts accept companies registered in Türkiye?",
    title: "Business Accounts for Türkiye-Registered Companies",
    description: "Wise, Airwallex and Revolut Business don't accept Türkiye-registered companies. Payoneer does. Here's what each option offers.",
    answer: "Payoneer is open to companies registered in Türkiye and lets you receive marketplace payouts and pay suppliers abroad. Wise Business, Airwallex and Revolut Business don't accept Türkiye-registered companies, and Mercury needs a US company.",
    sections: [
      { h: "Payoneer: open to Turkish companies", p: "Payoneer is open to companies in Türkiye, the UK, EU, US and UAE. You can receive payouts from Amazon, Walmart, eBay, Upwork and more, and pay suppliers and freelancers abroad. There's no monthly subscription; you pay transaction fees, plus a $29.95 annual account fee if you receive under $6,000 in 12 months." },
      { h: "Accounts that don't accept Turkish companies", p: "Wise Business isn't available to businesses based in Türkiye. Airwallex isn't open to companies registered in Türkiye. Revolut Business only serves companies registered with a physical presence in its supported countries, and Turkish companies can't open an account." },
      { h: "Option: a US company", p: "Some founders set up a US LLC and open a US account for it. Formation services such as Firstbase or doola form the LLC online, including the EIN. Mercury requires a company formed and registered in the US with existing or planned US operations, and it isn't available to founders living in some countries, so check its list first." },
    ],
    tools: ["payoneer", "wise-business", "airwallex", "revolut-business", "mercury", "firstbase", "doola"],
    compare: ["wise-vs-payoneer", "airwallex-vs-payoneer", "doola-vs-firstbase"],
    alternatives: ["payoneer"],
    best: ["business-bank-account-non-residents"],
    query: "business account for a company registered in Turkey",
    faqs: [
      { q: "Can a Turkish company open a Wise Business account?", a: "No. Wise Business isn't available to businesses based in Türkiye." },
      { q: "Can a Turkish company receive Amazon payouts?", a: "Payoneer lists Amazon among the marketplaces it receives payouts from and is open to companies in Türkiye." },
    ],
    reviewedAt: R,
  },
  {
    slug: "business-account-for-uae-company",
    question: "Which international business accounts accept companies registered in the UAE?",
    title: "International Business Accounts for UAE Companies",
    description: "Wise, Airwallex and Revolut Business don't accept UAE-registered companies. Payoneer does. What each option offers and costs.",
    answer: "Payoneer is open to companies registered in the UAE, for receiving marketplace and client payments and paying suppliers abroad. Wise Business, Airwallex and Revolut Business don't accept UAE-registered companies.",
    sections: [
      { h: "Payoneer: open to UAE companies", p: "Payoneer is open to companies in the UAE, Türkiye, the UK, EU and US. It receives payouts from Amazon, Walmart, eBay, Upwork and more. There's no monthly subscription: you pay transaction fees, plus a $29.95 annual account fee if you receive less than $6,000 a year." },
      { h: "Accounts that don't accept UAE companies", p: "Wise Business isn't available to businesses based in the UAE. Airwallex isn't open to companies registered in the UAE. Revolut Business is limited to companies registered with a physical presence in its supported countries, and UAE companies can't open an account." },
      { h: "What to check before you apply", p: "Fees on Payoneer vary by transaction type and currency, so compare the fees for the payments you'll actually receive. Etsy payouts through Payoneer are only available in selected markets." },
    ],
    tools: ["payoneer", "wise-business", "airwallex", "revolut-business"],
    compare: ["wise-vs-payoneer", "airwallex-vs-payoneer"],
    alternatives: ["payoneer"],
    best: ["business-bank-account-non-residents"],
    query: "business account for a company registered in the UAE",
    faqs: [
      { q: "Can a UAE company open an Airwallex account?", a: "No. Airwallex isn't open to companies registered in the UAE." },
      { q: "Does Payoneer charge a monthly fee?", a: "No monthly subscription. Payoneer charges transaction fees and a $29.95 annual account fee if you receive less than $6,000 a year." },
    ],
    reviewedAt: R,
  },
  {
    slug: "can-a-uae-company-use-airwallex",
    question: "Can a UAE company open an Airwallex account?",
    title: "Airwallex in the UAE: Can UAE Companies Sign Up?",
    description: "No. As of December 2026 the UAE isn't on Airwallex's list of eligible countries. What UAE-registered companies can use instead, and what it costs.",
    answer: "No. As of December 2026, the UAE isn't on Airwallex's list of countries where a business must be registered to apply. A UAE-registered company can use Payoneer instead. A company registered in a supported country, such as the UK, the US or Singapore, can apply to Airwallex.",
    sections: [
      { h: "What Airwallex requires", p: "To apply for an Airwallex business account, your business must be registered in a supported country or territory. Airwallex's list has more than 70 locations, including the UK, the US, EU countries, Singapore, Hong Kong, Australia and India, but not the UAE. Being registered in a supported country doesn't guarantee approval: other checks still apply." },
      { h: "What a UAE-registered company can use", p: "Payoneer is open to companies in the UAE, Türkiye, the UK, EU and US. It receives payouts from Amazon, Walmart, eBay, Upwork and more, and pays suppliers abroad. There's no monthly subscription: you pay transaction fees, plus a $29.95 annual account fee if you receive less than $6,000 a year." },
      { h: "If you also have a company in a supported country", p: "A company registered in a supported country, for example a UK Ltd or a US LLC, can apply to Airwallex with that company, subject to the usual checks. Airwallex has a free Explore plan; Grow costs from $12 per user a month plus a platform fee, with FX and transfer fees extra." },
    ],
    tools: ["airwallex", "payoneer"],
    compare: ["airwallex-vs-payoneer"],
    best: ["business-bank-account-non-residents"],
    query: "business account for a company registered in the UAE",
    faqs: [
      { q: "Which countries can open an Airwallex business account?", a: "Businesses registered in Airwallex's supported countries and territories, such as the UK, the US, EU countries, Singapore, Hong Kong and Australia. The UAE and Türkiye aren't on the list (checked December 2026)." },
      { q: "Can a UAE company use Payoneer?", a: "Yes. Payoneer is open to companies registered in the UAE. It has no monthly subscription; it charges transaction fees and a $29.95 annual account fee if you receive less than $6,000 a year." },
    ],
    reviewedAt: "2026-12-19",
  },
  {
    slug: "can-i-open-a-mercury-account-without-a-us-company",
    question: "Can I open a Mercury account without a US company?",
    title: "Can I Open a Mercury Account Without a US Company?",
    description: "No. Mercury needs a company formed in the US with US operations, but you don't need to be a US resident. How non-US founders get there.",
    answer: "No. Mercury only opens accounts for companies formed and registered in the US with existing or planned US operations. You don't have to be a US citizen or resident, so many non-US founders first form a US LLC, then apply.",
    sections: [
      { h: "What Mercury requires", p: "Your company must be formed and registered in the US and have existing or planned US operations. Mercury isn't available to founders living in a long list of countries, including EU members Croatia and Latvia, so check its list before you form a company." },
      { h: "Forming the US company first", p: "Formation services handle this online: doola includes the EIN, a registered agent and a US address in its Starter plan; Firstbase serves founders from 190+ countries; Stripe Atlas forms a Delaware C-Corp or LLC, usually in one business day." },
      { h: "What Mercury costs", p: "Mercury has a free plan with $0/month US business checking and savings, free ACH and domestic and USD international wires. Paid plans start from $29.90/month (Mercury Plus, billed annually). Accounts are in USD, with a 1% fee on non-USD wires and 3% on non-USD card transactions." },
    ],
    tools: ["mercury", "doola", "firstbase", "stripe-atlas"],
    compare: ["mercury-vs-wise", "airwallex-vs-mercury", "doola-vs-firstbase"],
    alternatives: [],
    best: ["business-bank-account-non-residents"],
    query: "US business bank account for a non-US founder",
    faqs: [
      { q: "Do I need to be a US resident to use Mercury?", a: "No. You can open an account online without being a US citizen or resident, as long as the company is formed in the US and has US operations." },
      { q: "Does Mercury hold euros or pounds?", a: "No. Mercury accounts are in USD; non-USD wires cost 1% and non-USD card transactions 3%." },
    ],
    reviewedAt: R,
  },
  {
    slug: "how-to-receive-amazon-payouts-as-a-non-us-seller",
    question: "How can a non-US seller receive Amazon payouts?",
    title: "How Non-US Sellers Can Receive Amazon Payouts",
    description: "Receiving Amazon payouts outside the US: Payoneer lists Amazon as a payout source and is open to Türkiye and UAE companies. Fees and limits.",
    answer: "Payoneer lists Amazon among the marketplaces it receives payouts from, alongside Walmart and eBay, and it's open to companies in Türkiye, the UK, EU, US and UAE. Multi-currency accounts such as Airwallex and Wise Business also give you local account details; check Amazon's supported payout options for your marketplace first.",
    sections: [
      { h: "Payoneer", p: "Payoneer receives payouts from Amazon, Walmart, eBay, Upwork and more, and you can pay suppliers abroad from the same account. There's no monthly subscription; you pay transaction fees and a $29.95 annual account fee if you receive less than $6,000 a year." },
      { h: "Airwallex and Wise Business", p: "Airwallex lets you collect money in 20+ currencies with local account details, and Wise Business gives local account details in 22 currencies. Neither is available to companies registered in Türkiye or the UAE." },
      { h: "Before you connect an account", p: "Fees differ by transaction type and currency, so compare what you'd pay on your real monthly payout volume. Keep your marketplace, bank and accounting records in the same currency where you can." },
    ],
    tools: ["payoneer", "airwallex", "wise-business"],
    compare: ["airwallex-vs-payoneer", "wise-vs-payoneer", "airwallex-vs-wise"],
    alternatives: ["payoneer"],
    best: ["ecommerce-accounting-software"],
    query: "receive Amazon payouts as a non-US seller",
    faqs: [
      { q: "Can a Turkish Amazon seller use Payoneer?", a: "Yes. Payoneer is open to companies in Türkiye and lists Amazon among its payout sources." },
      { q: "Is there a fee for receiving Amazon payouts with Payoneer?", a: "Payoneer charges transaction fees that vary by type and currency, plus a $29.95 annual account fee if you receive less than $6,000 a year." },
    ],
    reviewedAt: R,
  },
  {
    slug: "how-to-pay-a-freelancer-abroad",
    question: "How do I pay a freelancer in another country?",
    title: "How to Pay a Freelancer in Another Country",
    description: "Three ways to pay overseas freelancers: contractor platforms (Deel, Remote, Oyster), marketplaces (Upwork) or a multi-currency account (Wise).",
    answer: "You have three main options: a contractor platform such as Deel, Remote or Oyster, which also handles contracts and invoices; a marketplace like Upwork, if you hired there; or a direct transfer from a multi-currency account such as Wise Business. The right one depends on how many people you pay and how much paperwork you want handled.",
    sections: [
      { h: "Contractor platforms", p: "Deel pays contractors in 120+ currencies from $49/month each. Remote pays contractors in 190+ countries from $29/month, and you only pay for contractors active that month. Oyster covers contractors in 180+ countries, free for the first 30 days, then $29/month each." },
      { h: "Freelance marketplaces", p: "If you found the freelancer on Upwork, you pay through it: Basic charges a 5% client fee per payment plus a contract initiation fee, with escrow-protected payments." },
      { h: "Direct transfers", p: "For occasional payments, a multi-currency account is cheapest to run. Wise Business has no monthly fee, converts at the mid-market rate with conversion from 0.23%, and Payoneer can pay suppliers and freelancers abroad." },
    ],
    tools: ["deel", "remote", "oyster", "upwork", "wise-business", "payoneer"],
    compare: ["remote-vs-deel", "deel-vs-oyster", "wise-vs-payoneer"],
    alternatives: ["deel", "wise-business"],
    best: ["pay-international-contractors"],
    query: "pay freelancers abroad",
    faqs: [
      { q: "What's the cheapest way to pay one freelancer abroad?", a: "For an occasional payment, a direct transfer from a multi-currency account such as Wise Business usually costs least, since there's no monthly fee and conversion starts from 0.23%." },
      { q: "Do I need a contract with an overseas freelancer?", a: "It's strongly advised. Contractor platforms such as Deel, Remote and Oyster create the contract and collect invoices for you." },
    ],
    reviewedAt: R,
  },
  {
    slug: "how-to-send-whatsapp-broadcasts-to-customers",
    question: "How do I send WhatsApp broadcast messages to customers?",
    title: "How to Send WhatsApp Broadcasts to Customers",
    description: "Sending WhatsApp broadcasts at scale needs the WhatsApp Business Platform (API). Compare Wati and Manychat, prices and message fees.",
    answer: "To message many customers at once, use a tool built on the official WhatsApp Business Platform (API), such as Wati or Manychat. They add broadcasts, chatbots and a team inbox. Expect a monthly plan plus WhatsApp's own per-message fees, which vary by the recipient's country.",
    sections: [
      { h: "Wati", p: "Wati runs on the official WhatsApp Business Platform and combines broadcasts, chatbots and a shared team inbox. It starts from $59/month (Growth, billed annually) with a 7-day free trial; WhatsApp message fees are charged on top." },
      { h: "Manychat", p: "Manychat works across Instagram, TikTok, Messenger, WhatsApp, Telegram, SMS and email. It has a free plan, but WhatsApp, SMS and email need Pro or higher." },
      { h: "Before you broadcast", p: "Customers need to have agreed to receive your messages. Plan the cost: your tool's monthly fee plus WhatsApp's per-message fees for the countries you send to." },
    ],
    tools: ["wati", "manychat"],
    best: ["whatsapp-business-tools"],
    query: "WhatsApp broadcast messages to customers",
    faqs: [
      { q: "Is WhatsApp broadcasting free?", a: "No. Tools such as Wati charge a monthly plan, and WhatsApp message fees are charged on top and vary by the recipient's country." },
      { q: "Can I use Manychat for WhatsApp on the free plan?", a: "No. On Manychat, WhatsApp, SMS and email need Pro or higher." },
    ],
    reviewedAt: R,
  },
  {
    slug: "can-i-build-a-business-website-for-free-with-ai",
    question: "Can I build a business website for free with AI?",
    title: "Can I Build a Business Website for Free With AI?",
    description: "You can build a site with AI for free on Durable, Wix or Framer, but free plans have limits: no custom domain or a private preview only.",
    answer: "You can build one for free, but you'll usually need a paid plan to publish it properly. Durable's free plan is a private preview, Wix's free plan uses a Wix URL, and Framer's free plan is for non-commercial use without a custom domain.",
    sections: [
      { h: "Durable", p: "Durable creates an SEO-ready website in seconds and adds a CRM and bookings. The free plan is a private preview with 300 AI credits; paid plans start from $22/month (Launch, billed yearly)." },
      { h: "Wix", p: "Wix creates a site from an AI prompt that you fine-tune in the drag-and-drop editor. The free plan uses a Wix URL; a custom domain needs a Premium plan, and taking payments starts on the Core plan." },
      { h: "Framer", p: "Framer is a design-first builder with AI agents and hosting in 300+ locations. The free plan is for non-commercial use and can't connect a custom domain; paid plans start from $10/month (Basic)." },
    ],
    tools: ["durable", "wix", "framer"],
    compare: ["wix-vs-squarespace", "framer-vs-webflow", "shopify-vs-wix"],
    alternatives: ["wix"],
    best: ["ai-website-builders"],
    query: "free AI website builder for my business",
    faqs: [
      { q: "Can I use my own domain on a free plan?", a: "Not on these three: Wix needs a Premium plan for a custom domain, Framer's free plan can't connect one, and Durable's free site is a private preview only." },
      { q: "Which AI website builder is cheapest?", a: "Of these, Framer's paid plans start lowest at $10/month (Basic), Wix from about $17/month and Durable from $22/month." },
    ],
    reviewedAt: R,
  },
  {
    slug: "how-to-find-a-business-email-address",
    question: "How do I find someone's business email address?",
    title: "How to Find Someone's Business Email Address",
    description: "Find and verify business email addresses with an email finder such as Hunter or Snov.io. What the free plans include and what to check.",
    answer: "Use an email finder such as Hunter or Snov.io: enter the person's name and company domain, and the tool returns a likely address and verifies it. Both have free plans with 50 credits a month, enough to test them.",
    sections: [
      { h: "Hunter", p: "Hunter finds and auto-verifies professional emails, and its AI Assistant builds lead lists from a plain-English description. The free plan has 50 credits a month; paid plans start from $34/month (Starter, billed annually). Monthly credits don't roll over." },
      { h: "Snov.io", p: "Snov.io uses one credit pool for prospect search, email finding and 7-tier verification, and adds cold outreach with unlimited team seats. The free trial plan includes 50 credits and 100 recipients a month; paid plans start from $36.75/month." },
      { h: "Use the data responsibly", p: "Only contact people with a genuine business reason, follow the privacy and anti-spam rules where they are, and always include a way to opt out." },
    ],
    tools: ["hunter", "snov-io"],
    compare: ["snov-io-vs-hunter", "hunter-vs-apollo", "snov-io-vs-apollo"],
    alternatives: ["apollo"],
    best: ["email-finder-tools", "cold-email-software"],
    query: "find business email addresses",
    faqs: [
      { q: "Is there a free email finder?", a: "Yes. Hunter has a free plan with 50 credits a month, and Snov.io's free trial plan includes 50 credits and 100 recipients a month." },
      { q: "Do unused credits carry over?", a: "Not on Hunter: monthly credits don't roll over." },
    ],
    reviewedAt: R,
  },
  {
    slug: "are-electronic-signatures-legal-in-the-eu",
    question: "Are electronic signatures legally binding in the EU?",
    title: "Are Electronic Signatures Legally Binding in the EU?",
    description: "Yes: under eIDAS, e-signatures can't be rejected in court just for being electronic. Which tools comply and when you need a qualified signature.",
    answer: "Yes. Under the EU's eIDAS regulation, an electronic signature can't be denied legal effect just because it's electronic, and a qualified electronic signature has the same effect as a handwritten one. Most business contracts can be signed with e-signature tools such as signNow, Signeasy or Oneflow.",
    sections: [
      { h: "Three levels of e-signature", p: "eIDAS recognises simple, advanced and qualified electronic signatures. Simple signatures cover most everyday business contracts. Some documents, depending on national law, need a qualified signature or a specific form, so check if you're signing property, family or employment documents." },
      { h: "Tools that support eIDAS", p: "signNow signatures comply with eIDAS, UETA and ESIGN, with an audit trail and signing order, from $8/month. Signeasy is compliant with ESIGN, UETA and eIDAS, from $7/month. Oneflow supports EU eIDs such as BankID, MitID, itsme and German Yes.com, from €250/month." },
      { h: "Keep proof of signing", p: "Use a tool that records an audit trail (who signed, when and how) and stores the final signed copy, so you can show the signature is valid if it's challenged." },
    ],
    tools: ["signnow", "signeasy", "oneflow"],
    compare: ["oneflow-vs-signnow"],
    best: ["e-signature-software"],
    query: "e-signature for contracts in the EU",
    faqs: [
      { q: "What is eIDAS?", a: "eIDAS is the EU regulation on electronic identification and trust services. It sets the rules for electronic signatures across EU member states." },
      { q: "Which e-signature tool supports EU eIDs?", a: "Oneflow supports EU eIDs such as BankID, MitID, itsme and German Yes.com." },
    ],
    reviewedAt: R,
  },
  {
    slug: "accounting-software-for-amazon-and-shopify-sellers",
    question: "What accounting software works for Amazon and Shopify sellers?",
    title: "Accounting Software for Amazon and Shopify Sellers",
    description: "Accounting for online sellers: Zoho Books syncs Amazon, Etsy, eBay and Shopify inventory; Xero and QuickBooks connect through apps.",
    answer: "Zoho Books, Xero and QuickBooks all work for online sellers. Zoho Books' Elite plan syncs inventory with Amazon, Etsy, eBay and Shopify directly. Xero and QuickBooks connect to sales channels through their app marketplaces, which suits sellers whose accountant already uses them.",
    sections: [
      { h: "Zoho Books", p: "Zoho Books has a free plan for 1 user plus an accountant; paid plans start from $15/org/month (Standard, billed annually). The Elite plan syncs inventory with Amazon, Etsy, eBay and Shopify, and multi-currency needs Professional or higher." },
      { h: "Xero", p: "Xero covers invoicing, bank reconciliation and MTD-compliant VAT returns, with 1,000+ app integrations. It starts from $27/month in the US and £18/month + VAT in the UK." },
      { h: "QuickBooks", p: "QuickBooks is the default accounting tool for many US businesses, with a limited free plan in the US and Simple Start from $38/month, plus a 30-day free trial. Features differ by country edition." },
    ],
    tools: ["zoho-books", "xero", "quickbooks"],
    compare: ["zoho-books-vs-xero", "zoho-books-vs-quickbooks", "xero-vs-quickbooks"],
    alternatives: ["quickbooks", "xero"],
    best: ["ecommerce-accounting-software"],
    query: "accounting software for Amazon and Shopify sellers",
    faqs: [
      { q: "Is there free accounting software for online sellers?", a: "Zoho Books has a free plan (1 user plus your accountant), and QuickBooks has a limited free plan in the US. Marketplace syncing on Zoho Books needs the Elite plan." },
      { q: "Which is better for a UK seller, Xero or QuickBooks?", a: "Both are sold in the UK. Xero is popular with UK accountants and handles MTD-compliant VAT returns; QuickBooks doesn't publish its UK prices." },
    ],
    reviewedAt: R,
  },
  {
    slug: "cheapest-way-to-send-business-payments-abroad",
    question: "What's the cheapest way to send business payments abroad?",
    title: "Cheapest Way to Send Business Payments Abroad",
    description: "Compare the cost of business transfers abroad: Wise's mid-market rate from 0.23%, Revolut Business's FX allowance, Airwallex and Payoneer.",
    answer: "For most small businesses, a multi-currency account is cheaper than a traditional bank transfer. Wise Business converts at the mid-market rate with fees from 0.23% and no monthly fee; Revolut Business includes an interbank-rate allowance on every plan. The cheapest option depends on your currencies and volume.",
    sections: [
      { h: "Wise Business", p: "Wise uses the mid-market exchange rate and shows the fee separately; conversion starts from 0.23%. There's no monthly fee, only a one-time set-up fee for account details." },
      { h: "Revolut Business", p: "Revolut Business includes an interbank-rate exchange allowance each month on every plan. Above the allowance, FX costs 0.6%, and 1% outside market hours. UK plans start from £10/month." },
      { h: "Airwallex and Payoneer", p: "Airwallex has a free Explore plan and sends transfers to 200+ countries; FX and transfer fees are extra. Payoneer has no monthly subscription and charges transaction fees that vary by type and currency." },
    ],
    tools: ["wise-business", "revolut-business", "airwallex", "payoneer"],
    compare: ["revolut-business-vs-wise", "airwallex-vs-wise", "wise-vs-payoneer"],
    alternatives: ["wise-business", "revolut-business"],
    best: ["pay-international-contractors"],
    query: "cheapest way to send business payments abroad",
    faqs: [
      { q: "Is Wise cheaper than Revolut Business?", a: "It depends on volume. Wise has no monthly fee and conversion from 0.23%. Revolut Business charges a monthly plan but includes an FX allowance at the interbank rate; above it, FX costs 0.6%." },
      { q: "Can Turkish or UAE companies use these accounts?", a: "Payoneer is open to companies in Türkiye and the UAE. Wise Business, Revolut Business and Airwallex are not." },
    ],
    reviewedAt: R,
  },
  {
    slug: "how-much-does-firstbase-cost",
    question: "How much does Firstbase cost?",
    title: "How Much Does Firstbase Cost? Plans and Yearly Fees",
    description: "Firstbase forms a Delaware or Wyoming company from $99 one-time. See the yearly agent fee, tax filing and how it compares with doola and Stripe Atlas.",
    answer: "Firstbase Start costs $99 one-time to form an LLC or C-Corp in Delaware or Wyoming, plus state fees. Every company also needs a registered agent, which Firstbase charges at $299/year per state. Tax filing, a US mailroom address and the Firstbase One bundle are optional extras.",
    sections: [
      { h: "What the Start plan includes", p: "The Start plan forms your company in Delaware or Wyoming online and sets up your EIN on an expedited basis. You don't need to be a US resident or citizen, and Firstbase serves founders from 190+ countries. The registered agent isn't part of Start: it's billed separately each year." },
      { h: "Yearly costs to budget for", p: "The registered agent is $299/year per state and also covers annual report and franchise tax filings. If you own a single-member LLC from outside the US, Firstbase's tax filing package is $899/year and includes Form 5472. State fees and taxes are paid on top. A US mailroom address starts from $35/month, and the Firstbase One bundle is $199/month." },
      { h: "How it compares on price", p: "Firstbase has the lowest upfront price of the three big formation services. doola starts from $297/year plus state fees, with the EIN, registered agent and a US address in its Starter plan. Stripe Atlas charges a $500 one-time setup fee that covers the first year of registered agent, then $100/year." },
      { h: "When Firstbase is the right pick", p: "Firstbase suits founders who want a low formation price, a choice between Delaware and Wyoming, and the option to add bookkeeping and tax filing later from the same provider. If you'd rather pay one yearly price that already includes the registered agent, compare it with doola first." },
    ],
    tools: ["firstbase", "doola", "stripe-atlas"],
    compare: ["doola-vs-firstbase", "firstbase-vs-stripe-atlas"],
    alternatives: [],
    best: ["business-bank-account-non-residents"],
    query: "form a US company with Firstbase",
    faqs: [
      { q: "Is the registered agent included in the $99 Firstbase price?", a: "No. The registered agent is billed separately at $299/year per state. Every US company needs one, so budget for it from the first year." },
      { q: "Does Firstbase charge a monthly fee?", a: "Only if you choose a monthly product. The Firstbase One bundle is $199/month and a US mailroom address starts from $35/month. Forming the company itself is a one-time fee." },
    ],
    reviewedAt: "2026-12-24",
    sources: ["https://www.firstbase.io/pricing"],
  },
  {
    slug: "is-firstbase-good-for-non-us-founders",
    question: "Is Firstbase a good choice for non-US founders?",
    title: "Is Firstbase Good for Non-US Founders? Pros and Cons",
    description: "Firstbase forms US companies for founders in 190+ countries from $99. Who it suits, what to watch for and how it compares with doola and Stripe Atlas.",
    answer: "Yes, for most founders outside the US. Firstbase forms a Delaware or Wyoming LLC or C-Corp online from $99 one-time, gets your EIN and serves founders from 190+ countries. Plan for the yearly registered agent fee, and note that it won't serve founders in sanctioned countries such as Russia, Iran or Belarus.",
    sections: [
      { h: "Who Firstbase suits", p: "Firstbase is built for founders who want a US company without moving to the US: SaaS founders, agencies, consultants and online sellers who need a US entity for US customers, payment providers or investors. You can form an LLC or a C-Corp and choose Delaware or Wyoming." },
      { h: "What to watch for", p: "The $99 price covers formation only. The registered agent is $299/year per state, and a non-US-owned single-member LLC needs a yearly tax return; Firstbase's package for that is $899/year. Firstbase forms US entities only, so it won't help if you need a UK or EU company." },
      { h: "Firstbase vs doola vs Stripe Atlas", p: "doola bundles the EIN, registered agent and a US address into one yearly price, from $297/year. Stripe Atlas forms Delaware companies only and charges $500 one-time, with a Stripe account ready to take payments. Firstbase is the cheapest to start and the only one of the three that also offers Wyoming." },
      { h: "After you form the company", p: "Most founders open a US business account next. Mercury opens accounts for US-formed companies with US operations and doesn't require you to live in the US, but it isn't available to founders in every country, so check its list before you form." },
    ],
    tools: ["firstbase", "doola", "stripe-atlas", "mercury"],
    compare: ["doola-vs-firstbase", "firstbase-vs-stripe-atlas"],
    alternatives: [],
    best: ["business-bank-account-non-residents"],
    query: "form a US company as a non-US founder",
    faqs: [
      { q: "Do I need to travel to the US to use Firstbase?", a: "No. Firstbase forms the company and sets up the EIN online, so you can do everything from your home country." },
      { q: "Can Firstbase form a company in Wyoming?", a: "Yes. Firstbase offers Delaware or Wyoming. Stripe Atlas forms companies in Delaware only." },
    ],
    reviewedAt: "2026-12-24",
    sources: ["https://www.firstbase.io/pricing", "https://help.firstbase.io/hc/en-us/articles/360056959292-Can-a-non-US-resident-or-non-US-citizen-incorporate-in-the-US"],
  },
  {
    slug: "how-to-form-a-us-llc-from-germany",
    question: "How do I form a US LLC from Germany?",
    title: "How to Form a US LLC From Germany: Step by Step",
    description: "Form a US LLC from Germany online, no travel needed. The steps, costs with Firstbase, doola and Stripe Atlas, and the German tax question to settle first.",
    answer: "You can form a US LLC from Germany online, without travelling. Pick a state such as Delaware or Wyoming, use a formation service like Firstbase, doola or Stripe Atlas to file the company and get your EIN, then open a US business account. Settle the German tax side with a tax adviser before you start.",
    sections: [
      { h: "Step 1: Settle the tax question first", p: "If you live in Germany and run the LLC from there, you need to know where its profits will be taxed and what you report in Germany. That depends on your setup, so speak to a German tax adviser before you form the company, not after." },
      { h: "Step 2: Choose the state and the formation service", p: "Firstbase forms an LLC or C-Corp in Delaware or Wyoming from $99 one-time, with the registered agent at $299/year per state. doola starts from $297/year plus state fees and includes the EIN, registered agent and a US address. Stripe Atlas forms Delaware companies only, for a $500 one-time fee." },
      { h: "Step 3: Get the EIN and a US business account", p: "The EIN is the US tax number that banks and payment providers ask for, and all three services handle it for you. With the EIN you can apply for a US business account. Mercury opens accounts for US-formed companies with US operations; check its country list before you apply." },
      { h: "Step 4: Keep up with yearly filings", p: "A US LLC has yearly state filings, and a single-member LLC owned from abroad also files Form 5472 with the IRS. Firstbase's tax package for non-US-owned single-member LLCs is $899/year and includes Form 5472; doola covers state reports and tax filings in its Tax & Compliance plan at $1,999/year." },
    ],
    tools: ["firstbase", "doola", "stripe-atlas", "mercury"],
    compare: ["doola-vs-firstbase", "firstbase-vs-stripe-atlas", "doola-vs-stripe-atlas"],
    alternatives: [],
    best: ["business-bank-account-non-residents"],
    query: "form a US LLC from Germany",
    faqs: [
      { q: "Do I need a US address to form an LLC from Germany?", a: "No. Your registered agent provides the address the state needs. doola's Starter plan also includes a US address, and Firstbase offers a mailroom address as an add-on." },
      { q: "Which formation service is cheapest to start?", a: "Firstbase, at $99 one-time plus state fees. Remember the registered agent at $299/year per state on top." },
    ],
    reviewedAt: "2026-12-24",
    sources: ["https://www.firstbase.io/pricing", "https://www.doola.com/pricing/", "https://stripe.com/atlas"],
  },
  {
    slug: "how-to-turn-mermaid-code-into-a-miro-diagram",
    question: "How do I turn Mermaid code into an editable Miro diagram?",
    title: "How to Turn Mermaid Code into a Miro Diagram",
    description: "Paste Mermaid code onto a Miro board and it becomes editable Miro shapes. How it works, how AI agents use it through Miro MCP, and what it can't do yet.",
    answer: "Paste the Mermaid code onto a Miro board, drop in a .mmd file, or ask an AI agent connected to Miro MCP to draw it. Miro renders it as editable Miro shapes, not an image, and keeps the code and the diagram in sync. It is free on every plan, Free included.",
    sections: [
      { h: "Why founders end up with Mermaid in the first place", p: "If you ask Claude, ChatGPT or Cursor to explain how your onboarding, payment or approval flow works, the answer often comes back as a Mermaid diagram: a few lines of text that describe boxes and arrows. It is quick to write and easy to keep in a repo or a doc, but it is hard to discuss with a co-founder, an accountant or a client who doesn't read code. Miro's Mermaid support closes that gap: the same text becomes a diagram your whole team can look at, comment on and change on a shared board." },
      { h: "Three ways to get the diagram onto a board", p: "The quickest is to copy the Mermaid code from your editor, docs or an AI chat and paste it straight onto a Miro board. You can also drag a .mmd or .mermaid file from your computer onto the board. Or start from the Diagram format: open the Creation bar, choose Formats, then Diagram, click Build with code and paste your code or pick a Mermaid template. If the code has a syntax error, Miro flags it on the canvas, and the diagram renders as soon as you fix it in the code panel. You don't have to trim your syntax for Miro: it supports the shapes from Mermaid versions 10 and 11, so diagrams from Mermaid Live, Mermaid AI or other tools render with the shape types you intended." },
      { h: "Let your AI agent draw it for you", p: "If you use an MCP-compatible tool such as Claude Code or Cursor, connect it to Miro's MCP server and ask it to create a Mermaid diagram on a board, adding the board link when you want it on an existing one. The agent can also read the diagram back and update it in place, so you can keep the version in your codebase and the version your team edits in Miro in step. When an agent changes a diagram it can add a legend showing what was added, removed or changed. On Enterprise plans an admin has to switch Miro MCP on first." },
      { h: "Edit it like a whiteboard, keep it as code", p: "Open the diagram in focus mode and you can change shapes, text and colours directly; the Mermaid code updates to match. Edit the code instead and the diagram re-renders. Selecting a shape highlights its line of code and the other way round, which makes it easy to see what a change does. You can also grow a flowchart without touching code: add a shape from the shapes panel, or click the + on a shape to add a connected step. The layout panel sets the direction, the spacing and how shapes are sized." },
      { h: "For engineering and product teams", p: "Mermaid is text, so the diagram can live in the repo next to the code it describes and change in the same pull request. The usual loop: an agent drafts an architecture, sequence or ER diagram from the codebase, the team reviews it on a Miro board next to the requirements, research and roadmap, and comments or edits it together in real time. When the design settles, an agent reads the Mermaid back from the board and updates the docs, so the diagram in the repo and the one on the board don't drift apart. Because the shapes are native Miro content, product managers and analysts can join the review without learning Mermaid." },
      { h: "A practical example for a small team", p: "Say you are setting up a company abroad and want everyone to see the order of steps: form the company, get the tax number, open the business account, connect payments, then hire. Ask your AI assistant to write that as a Mermaid flowchart, paste it into Miro, and walk through it on a call. Your accountant can leave a comment on the bank step; your co-founder can add a branch for the case where the first bank says no. The code still matches the board, so you can paste it back into your internal docs when the plan is settled. We wrote that exact flow as Mermaid while putting this page together, and it fits on one line: flowchart LR; A[Form the company] --> B[Get the tax number] --> C[Open the business account] --> D[Connect payments] --> E[Hire]. Paste it onto any Miro board to try it, then add a branch from the bank step such as C --> F[Try a second bank] to see the code and the diagram change together. What struck us is how little Mermaid you need: five boxes and four arrows already give a co-founder something concrete to argue about." },
      { h: "What it can't do yet", p: "Visual editing works for flowcharts only for now. State, sequence, class and ER diagrams already render as native Miro shapes, but you edit them in code until visual editing arrives; other Mermaid diagram types render as an image you can't edit on the board. Visual editing and the code panel are only available in focus mode, and Miro lays the diagram out automatically, so you can't drag shapes freely. If you need that, you can switch a diagram to free-form, but it then stops syncing with the Mermaid code and agents can no longer edit it through MCP." },
    ],
    tools: ["miro"],
    compare: ["miro-vs-clickup"],
    sources: ["https://miro.com/mermaid/", "https://help.miro.com/hc/en-us/articles/7004628130962-Create-Mermaid-diagrams"],
    query: "Online whiteboard for diagrams and planning with my team",
    faqs: [
      { q: "Is Mermaid in Miro free?", a: "Yes. Mermaid diagrams are available on Miro's Free, Starter, Business, Enterprise and Education plans, in the browser and the desktop app, and Miro says it stays free on every plan after the beta." },
      { q: "Which Mermaid diagrams can I edit visually in Miro?", a: "Flowcharts. State, sequence, class and ER diagrams render as Miro shapes but are edited in code for now; other Mermaid types render as an image." },
      { q: "Can I export the diagram?", a: "Yes. From the diagram's More menu you can export it as a PDF or an image, or copy a link that opens the diagram in focus mode. A connected agent can also read the Mermaid code back for your docs." },
    ],
    reviewedAt: "2026-12-24",
  },
];

export const getQuestion = (slug: string) => questions.find((q) => q.slug === slug);
