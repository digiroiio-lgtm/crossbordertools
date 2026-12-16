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
  { slug: "xero-vs-quickbooks", a: "xero", b: "quickbooks", keyword: { phrase: "xero vs quickbooks", volume: 2400, kd: 56 } },
  { slug: "airwallex-vs-wise", a: "airwallex", b: "wise-business", keyword: { phrase: "airwallex vs wise", volume: 90, kd: 21 } },
  { slug: "wise-vs-payoneer", a: "wise-business", b: "payoneer" },
  { slug: "airwallex-vs-payoneer", a: "airwallex", b: "payoneer" },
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
];

export const getComparison = (slug: string) => comparisons.find((c) => c.slug === slug);
export const comparisonsFor = (toolSlug: string) => comparisons.filter((c) => c.a === toolSlug || c.b === toolSlug);
