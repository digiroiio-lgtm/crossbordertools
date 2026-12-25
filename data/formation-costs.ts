import type { Region } from "./types";

/**
 * US LLC formation costs and founder-residence bank eligibility, read on official pages on 2026-12-25
 * (state government sites, irs.gov, each provider's pricing page, each bank's help centre).
 * Never add a figure from memory or a third-party site. A value that couldn't be confirmed is `null`
 * and is shown as "check", never as $0.
 */
export const FORMATION_CHECKED = "2026-12-25";

export type UsState = "DE" | "WY" | "NM" | "FL";
export interface StateFees { name: string; filing: number; annual: number | null; annualNote: string; source: string }

export const STATE_FEES: Record<UsState, StateFees> = {
  DE: { name: "Delaware", filing: 110, annual: 400, annualNote: "$400 LLC annual tax, due 1 June (no annual report)",
    source: "https://corp.delaware.gov/alt-entitytaxinstructions/" },
  WY: { name: "Wyoming", filing: 100, annual: 60, annualNote: "Annual report licence tax, $60 minimum, due on the first day of the formation month",
    source: "https://sos.wyo.gov/Business/Docs/BusinessFees.pdf" },
  NM: { name: "New Mexico", filing: 50, annual: null, annualNote: "Annual filing not confirmed on an official page — check with the Secretary of State",
    source: "https://enterprise.sos.nm.gov/" },
  FL: { name: "Florida", filing: 125, annual: 138.75, annualNote: "$138.75 annual report, due by 1 May ($400 late fee)",
    source: "https://dos.fl.gov/sunbiz/forms/fees/llc-fees/" },
};

export interface ProviderCost {
  slug: string; name: string;
  /** Provider charge in year 1, excluding state fees unless `includesFiling`. */
  firstYear: number;
  /** Provider charge each later year (registered agent / renewal). */
  perYearAfter: number;
  includesFiling?: boolean;
  states: UsState[] | "all";
  note: string; source: string;
}

export const PROVIDER_COSTS: ProviderCost[] = [
  { slug: "doola", name: "doola (Starter)", firstYear: 297, perYearAfter: 297, states: "all",
    note: "Billed yearly; registered agent, EIN and US mailing address included", source: "https://www.doola.com/pricing" },
  { slug: "firstbase", name: "Firstbase (Start)", firstYear: 99 + 299, perYearAfter: 299, states: ["DE", "WY"],
    note: "$99 one-time formation (offer) plus registered agent $299/year; US address extra", source: "https://www.firstbase.io/pricing" },
  { slug: "stripe-atlas", name: "Stripe Atlas", firstYear: 500, perYearAfter: 100, includesFiling: true, states: ["DE"],
    note: "Includes the Delaware filing fee, EIN filing and year-1 registered agent; $100/year after", source: "https://stripe.com/atlas" },
  { slug: "northwest-registered-agent", name: "Northwest Registered Agent", firstYear: 39, perYearAfter: 125, states: "all",
    note: "Registered agent free in year 1, then $125/year; EIN not included ($200 without an SSN)", source: "https://www.northwestregisteredagent.com/llc" },
];

/** Do it yourself: file with the state, pay a registered agent, get the EIN free from the IRS. */
export const DIY = {
  registeredAgent: 125,
  registeredAgentSource: "https://www.northwestregisteredagent.com/the-llc-university-formation-service",
  einSource: "https://www.irs.gov/instructions/iss4",
  note: "File the articles yourself, hire a registered agent (from $125/year) and get the EIN free from the IRS — by fax or mail if you have no SSN or ITIN.",
};

export interface CostRow { slug?: string; name: string; firstYear: number | null; perYearAfter: number | null; threeYear: number | null; note: string; source: string }

/** Year-1, later-year and 3-year totals (provider + state fees) for one state. Unknown state fees give null. */
export function formationCosts(state: UsState): { state: StateFees; rows: CostRow[] } {
  const s = STATE_FEES[state];
  const total = (y1: number, after: number | null) => (after === null ? null : y1 + 2 * after);
  const rows: CostRow[] = PROVIDER_COSTS.filter((p) => p.states === "all" || p.states.includes(state)).map((p) => {
    const y1 = p.firstYear + (p.includesFiling ? 0 : s.filing);
    const after = s.annual === null ? null : p.perYearAfter + s.annual;
    return { slug: p.slug, name: p.name, firstYear: y1, perYearAfter: after, threeYear: total(y1, after), note: p.note, source: p.source };
  });
  const diyY1 = s.filing + DIY.registeredAgent;
  const diyAfter = s.annual === null ? null : DIY.registeredAgent + s.annual;
  rows.push({ name: "Do it yourself", firstYear: diyY1, perYearAfter: diyAfter, threeYear: total(diyY1, diyAfter), note: DIY.note, source: s.source });
  return { state: s, rows };
}

// Founder-residence rules live in data/banking-eligibility.ts.
export { FOUNDER_CHECKS, founderEligibility, type FounderStatus } from "./banking-eligibility";
