import type { Region } from "@/data/types";
import type { Intent } from "./intent";
import { NEED_LABELS, REGION_LABELS, USECASE_LABELS } from "./vocab";

const BT_LABELS: Record<string, string> = {
  ecommerce: "E-commerce", saas: "SaaS", manufacturing: "Manufacturer", "import-export": "Import & export", agency: "Agency",
  consulting: "Consulting", freelancing: "Freelancer", wholesale: "Wholesale", dropshipping: "Dropshipping", "digital-products": "Digital products",
};
const place = (r: Region) => REGION_LABELS[r].replace(/^the /, "").replace(/^global markets$/, "Global");

/** Plain-language "Here's what we understood" chips. */
export function summarize(i: Intent): string[] {
  const out: string[] = [];
  if (i.businessType) out.push(BT_LABELS[i.businessType]);
  if (i.origin || i.targets.length) {
    const from = i.origin ? place(i.origin) : "";
    const to = i.targets.map(place).join(", ");
    out.push(from && to ? `${from} → ${to}` : from ? `Based in ${from}` : `Selling into ${to}`);
  }
  const ucs = i.useCases.slice(0, 4).map((u) => USECASE_LABELS[u]);
  out.push(...(ucs.length ? ucs : i.needs.map((n) => NEED_LABELS[n])));
  if (i.budgetUsd === 0) out.push("Free tools only");
  else if (typeof i.budgetUsd === "number") out.push(`Budget $${i.budgetUsd}/month`);
  if (i.teamSize) out.push(i.teamSize === 1 ? "Just you" : `${i.teamSize} people`);
  return out;
}
