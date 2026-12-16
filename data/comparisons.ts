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
];

export const getComparison = (slug: string) => comparisons.find((c) => c.slug === slug);
export const comparisonsFor = (toolSlug: string) => comparisons.filter((c) => c.a === toolSlug || c.b === toolSlug);
