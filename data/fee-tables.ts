/**
 * Per-transaction fee tables for tools people search "fees" for.
 * Every row is copied from the official pricing page in `source` on `checkedAt`.
 * Never add a fee from memory or a third-party site.
 */
export interface FeeRow { item: string; fee: string }
export interface FeeTable {
  /** "fees": per-transaction fees (title says "Fees"); "plans": plan prices. */
  kind?: "fees" | "plans";
  /** Market the prices apply to, e.g. "US". */
  region: string;
  checkedAt: string;
  source: string;
  rows: FeeRow[];
  /** Extra FAQs answered only from the rows above. */
  faqs: { q: string; a: string }[];
}

export const feeTables: Record<string, FeeTable> = {
  airwallex: {
    kind: "fees",
    region: "US",
    checkedAt: "2026-12-19",
    source: "https://www.airwallex.com/us/pricing",
    rows: [
      { item: "Explore plan", fee: "$0 a month, up to 10 free Spend users" },
      { item: "Grow plan", fee: "$12 per active Spend user a month, plus a platform fee based on team size" },
      { item: "Currency conversion (FX)", fee: "0.5% above interbank rates for major currencies, 1% for all others" },
      { item: "Domestic transfers in USD and CAD", fee: "Free" },
      { item: "SWIFT transfers to 200+ countries", fee: "$15–$25 per transfer (SHA and OUR)" },
      { item: "Corporate cards", fee: "Unlimited multi-currency cards with zero international fees" },
      { item: "Accepting domestic cards", fee: "2.8% + $0.30" },
      { item: "Accepting international cards", fee: "4.3% + $0.30" },
      { item: "Local payment methods (WeChat Pay, GrabPay and 160+ more)", fee: "$0.30 plus the payment method fee" },
      { item: "Invoicing", fee: "Free" },
      { item: "Subscriptions and usage-based billing", fee: "0.5% per successful transaction" },
      { item: "Automatic tax calculation", fee: "0.4% per transaction" },
    ],
    faqs: [
      { q: "What are Airwallex's fees?", a: "The Explore plan has no monthly fee. You pay per transaction: currency conversion costs 0.5% above interbank rates for major currencies (1% for others), SWIFT transfers cost $15–$25 each, and domestic USD and CAD transfers are free (airwallex.com US pricing, December 2026)." },
      { q: "Does Airwallex charge card fees?", a: "Airwallex's corporate cards have zero international fees. If you accept card payments, Airwallex charges 2.8% + $0.30 for domestic cards and 4.3% + $0.30 for international cards (US pricing, December 2026)." },
      { q: "What are Airwallex's payment gateway fees?", a: "In the US, 2.8% + $0.30 for domestic cards (Visa, Mastercard, American Express, Apple Pay, Google Pay), 4.3% + $0.30 for international cards, and $0.30 plus the method's own fee for local payment methods such as WeChat Pay (December 2026)." },
    ],
  },
  xero: {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-19",
    source: "https://www.xero.com/us/pricing-plans/",
    rows: [
      { item: "Early", fee: "$27 a month: quotes, 20 invoices and 5 bills a month, bank reconciliation, sales tax" },
      { item: "Growing", fee: "$59 a month: no invoice or bill limits, auto bank reconciliation, 60-day cash flow forecast" },
      { item: "Established", fee: "$97 a month: adds multiple currencies, projects, expense claims and a 180-day forecast" },
      { item: "AI Automate add-on (Early only)", fee: "$5 a month" },
      { item: "Xero Payroll, powered by Gusto", fee: "$36 a month + $6 per employee or contractor" },
      { item: "Users", fee: "No per-user license fees" },
    ],
    faqs: [
      { q: "How much is Xero accounting software in the US?", a: "Xero has three US plans: Early at $27 a month, Growing at $59 and Established at $97, with no per-user license fees. Payroll through Gusto costs $36 a month plus $6 per person (xero.com, December 2026). Prices exclude tax." },
      { q: "Which Xero plan supports multiple currencies?", a: "Only Established ($97 a month in the US) includes multiple currencies, along with project tracking and expense claims (xero.com, December 2026)." },
    ],
  },
  dext: {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-19",
    source: "https://dext.com/en/business/pricing",
    rows: [
      { item: "Business plan (5 users, 250 documents a month)", fee: "$302.50 a year billed annually ($25.21 a month), excl. VAT; annual billing is up to 20% cheaper than monthly" },
      { item: "Each user above 5", fee: "Adds 50 documents a month to your allowance" },
      { item: "Bank Statement Extraction", fee: "From $13 a month, or $0.32 per document pay-as-you-go" },
      { item: "Line Item Extraction", fee: "From $20.50 a month, or $0.50 per document pay-as-you-go" },
      { item: "Supplier Statement Extraction", fee: "From $20.50 a month, or $0.50 per document pay-as-you-go" },
      { item: "Commerce Lite", fee: "From $7.50 a month" },
      { item: "Accounting practices (partner plans)", fee: "Priced per client, 10 clients minimum; quote on Dext's partner pricing page" },
    ],
    faqs: [
      { q: "How much does Dext cost?", a: "Dext Business costs $302.50 a year billed annually ($25.21 a month) for 5 users and 250 documents a month, excluding VAT. Annual billing is up to 20% cheaper than monthly, and each extra user adds 50 documents a month (dext.com, December 2026)." },
      { q: "How much does Dext cost for accountants?", a: "Accounting practices pay per client, with a 10-client minimum, and the rate falls as the client list grows. Dext gives a quote on its partner pricing page (December 2026)." },
    ],
  },
  manychat: {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-19",
    source: "https://manychat.com/pricing",
    rows: [
      { item: "Free", fee: "$0: 25 active contacts a month, 2 channels, 1 user" },
      { item: "Essential", fee: "$17 a month, or $14 a month billed annually: 250 active contacts" },
      { item: "Pro", fee: "$39 a month, or $29 a month billed annually: 2,500 active contacts, 3 channels, Manychat AI" },
      { item: "Business", fee: "$99 a month, or $69 a month billed annually: 7,500 active contacts, all channels" },
      { item: "Advanced", fee: "$199 a month, or $139 a month billed annually: 25,000 active contacts" },
      { item: "Extra active contacts (monthly billing)", fee: "$0.10 each on Essential, $0.05 on Pro, $0.025 on Business, $0.004 on Advanced" },
    ],
    faqs: [
      { q: "How much does Manychat cost?", a: "Manychat is free for 25 active contacts a month. Paid plans are Essential ($17 a month, or $14 billed annually), Pro ($39, or $29), Business ($99, or $69) and Advanced ($199, or $139). Prices exclude tax and depend on your billing country (manychat.com, December 2026)." },
      { q: "What is an active contact in Manychat?", a: "A person you interact with through Manychat in a monthly billing period. Each plan includes a monthly limit; above it, you pay a small fee per extra contact, for example $0.10 each on Essential with monthly billing." },
    ],
  },
  pipedrive: {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-19",
    source: "https://www.pipedrive.com/en/pricing",
    rows: [
      { item: "Lite", fee: "$14 per seat a month billed annually ($168 a year): pipeline, calendar and lead management" },
      { item: "Growth", fee: "$39 per seat a month billed annually: full email sync, automations and sequences" },
      { item: "Premium", fee: "$59 per seat a month billed annually: LeadBooster, lead routing, contracts and e-signatures" },
      { item: "Ultimate", fee: "$79 per seat a month billed annually: data enrichment, sandbox, extended phone support" },
      { item: "Free trial", fee: "14 days, no credit card required" },
    ],
    faqs: [
      { q: "What Pipedrive packages are there?", a: "Four plans, priced per seat a month billed annually: Lite $14, Growth $39, Premium $59 and Ultimate $79. Monthly billing costs more; annual billing saves up to 42%. Every plan has a 14-day free trial (pipedrive.com, December 2026)." },
    ],
  },
  mercury: {
    kind: "fees",
    region: "US",
    checkedAt: "2026-12-19",
    source: "https://mercury.com/pricing",
    rows: [
      { item: "Mercury (standard account)", fee: "$0 a month: no minimum balance or overdraft fees" },
      { item: "Mercury Plus", fee: "$29.90 a month (annual pricing): recurring invoices, priority support" },
      { item: "Mercury Pro", fee: "$299 a month (annual pricing): relationship manager" },
      { item: "ACH, domestic wires, real-time payments and checks in USD", fee: "$0" },
      { item: "USD international wires", fee: "$0" },
      { item: "Non-USD international wires", fee: "1% currency exchange fee" },
      { item: "Non-USD card transactions", fee: "3% currency exchange fee" },
      { item: "Mercury Books add-on", fee: "$35 a month" },
      { item: "Mercury Payroll add-on", fee: "$100 a month + $50 per person paid a month" },
    ],
    faqs: [
      { q: "What are Mercury's bank fees?", a: "Mercury's standard account has no monthly fee. ACH, domestic wires and USD international wires are free; sending money in another currency costs a 1% exchange fee, and non-USD card payments cost 3% (mercury.com, December 2026)." },
    ],
  },
};

export const feeTableFor = (slug: string): FeeTable | undefined => feeTables[slug];
