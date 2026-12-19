/**
 * Per-transaction fee tables for tools people search "fees" for.
 * Every row is copied from the official pricing page in `source` on `checkedAt`.
 * Never add a fee from memory or a third-party site.
 */
export interface FeeRow { item: string; fee: string }
export interface FeeTable {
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
};

export const feeTableFor = (slug: string): FeeTable | undefined => feeTables[slug];
