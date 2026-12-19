import { EU_MEMBERS } from "@/data/country-checks";
import { getTool } from "@/data/tools";
import type { Region, Tool } from "@/data/types";
import type { Intent } from "./intent";
import { isBlockedFor, profileOf, type ScoreResult } from "./score";
import { REGION_LABELS, USECASE_LABELS } from "./vocab";

const BT_TEXT: Record<string, string> = {
  manufacturing: "manufacturers", "import-export": "exporters and importers", ecommerce: "online stores", saas: "SaaS companies", agency: "agencies",
  consulting: "consultancies", freelancing: "freelancers", wholesale: "wholesalers", dropshipping: "dropshippers", "digital-products": "digital product sellers",
};

const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

/** "Why we recommend this" — built only from data we hold, so it never invents features. */
export function whyFor(tool: Tool, intent: Intent, score: ScoreResult): string[] {
  const lines = score.covered.map((u) => `${USECASE_LABELS[u]} — exactly what you asked for`);
  const markets = intent.targets.filter((t) => tool.regions.includes(t) || (EU_MEMBERS.includes(t) && tool.regions.includes("EU")));
  if (markets.length) lines.push(`Works for selling into ${list(markets.map((t: Region) => REGION_LABELS[t]))}`);
  else if (intent.targets.length && tool.regions.includes("GLOBAL")) lines.push("Works internationally, including your target markets");
  const bt = intent.businessType;
  if (bt && Array.isArray(tool.businessTypes) && tool.businessTypes.includes(bt)) lines.push(`Built for ${BT_TEXT[bt]}`);
  const ints = intent.integrations.filter((i) => profileOf(tool).integrations.includes(i));
  if (ints.length) lines.push(`Connects with ${list(ints.map((i) => i[0].toUpperCase() + i.slice(1)))}`);
  return lines.slice(0, 4);
}

/** "Things to consider" — honest limits plus gaps against this user's request. */
export function considerationsFor(tool: Tool, intent: Intent, score: ScoreResult): string[] {
  const p = profileOf(tool);
  const out: string[] = [];
  if (isBlockedFor(tool, intent)) out.push(`Not available to companies registered in ${REGION_LABELS[intent.origin!]} — you'd need a company in a supported country (e.g. a UK Ltd).`);
  if (score.missing.length) {
    const partner = p.complements.map(getTool).find((t) => t && profileOf(t).useCases.some((u) => score.missing.includes(u)));
    out.push(`Doesn't cover ${list(score.missing.map((u) => USECASE_LABELS[u].toLowerCase()))}${partner ? ` — pair it with ${partner.name}` : ""}.`);
  }
  const budget = score.breakdown.find((c) => c.key === "budget");
  if (budget && budget.status === "check" && intent.budgetUsd) out.push(`${budget.note} (your budget: $${intent.budgetUsd}/month).`);
  out.push(...p.limitations);
  return out.slice(0, 3);
}
