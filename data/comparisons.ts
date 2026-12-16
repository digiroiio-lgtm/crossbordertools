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
}

export const comparisons: Comparison[] = [
  { slug: "xero-vs-quickbooks", a: "xero", b: "quickbooks", keyword: { phrase: "xero vs quickbooks", volume: 2400, kd: 56 } },
  { slug: "airwallex-vs-wise", a: "airwallex", b: "wise-business", keyword: { phrase: "airwallex vs wise", volume: 90, kd: 21 } },
  { slug: "wise-vs-payoneer", a: "wise-business", b: "payoneer" },
  { slug: "airwallex-vs-payoneer", a: "airwallex", b: "payoneer" },
  { slug: "volza-vs-apollo", a: "volza", b: "apollo" },
  { slug: "brevo-vs-activecampaign", a: "brevo", b: "activecampaign" },
  { slug: "shipbob-vs-londradepo", a: "shipbob", b: "londradepo" },
];

export const getComparison = (slug: string) => comparisons.find((c) => c.slug === slug);
export const comparisonsFor = (toolSlug: string) => comparisons.filter((c) => c.a === toolSlug || c.b === toolSlug);
