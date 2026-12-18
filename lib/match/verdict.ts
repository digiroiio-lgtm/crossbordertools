/**
 * "Your plan, in one look": a plain-language diagnosis and one clear recommendation on top
 * of the finder results. Built only from the ranking and data we hold — it never adds a fact.
 */
import type { BusinessType, Region, UseCase, NeedId } from "@/data/types";
import type { Intent } from "./intent";
import type { Match, MatchResult } from "./match";
import { NEED_LABELS, REGION_LABELS, USECASE_LABELS } from "./vocab";

export interface Verdict {
  diagnosis: string;
  pick: { slug: string; name: string; reason: string };
  next?: { slug: string; name: string; reason: string };
  avoid?: { names: string[]; reason: string };
}

export interface VerdictText {
  who: (bt?: BusinessType, origin?: Region, targets?: Region[]) => string;
  job: (label: string) => string;
  needLabel: (n: NeedId) => string;
  ucLabel: (u: UseCase) => string;
  reason: (m: Match) => string;
  nextStack: (label: string) => string;
  nextComplement: (label: string) => string;
  avoid: (origin: Region) => string;
}

const BT_EN: Record<BusinessType, string> = {
  ecommerce: "an online store", saas: "a SaaS company", manufacturing: "a manufacturer", "import-export": "an import/export business", agency: "an agency",
  consulting: "a consultancy", freelancing: "a freelancer", wholesale: "a wholesaler", dropshipping: "a dropshipping store", "digital-products": "a digital product seller",
};
const place = (r: Region) => REGION_LABELS[r];
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export const VERDICT_EN: VerdictText = {
  who: (bt, origin, targets = []) => {
    const subj = bt ? `You're ${BT_EN[bt]}` : origin ? "Your company is" : targets.length ? "You're" : "";
    if (!subj) return "";
    const bits = [origin ? `registered in ${place(origin)}` : "", targets.length ? `selling into ${targets.map(place).join(" and ")}` : ""].filter(Boolean);
    return `${subj}${bits.length ? " " + bits.join(bt ? ", " : " and ") : ""}.`;
  },
  job: (label) => `What you really need: ${lower(label)}.`,
  needLabel: (n) => NEED_LABELS[n],
  ucLabel: (u) => USECASE_LABELS[u],
  reason: (m) => m.benefits[0] ?? m.tool.tagline,
  nextStack: (label) => `Then add it for ${lower(label)}.`,
  nextComplement: (label) => `Works well alongside it for ${lower(label)}.`,
  avoid: (origin) => `They don't accept companies registered in ${place(origin)}, so they would turn you down.`,
};

export function buildVerdict(intent: Intent, r: MatchResult, t: VerdictText = VERDICT_EN): Verdict | undefined {
  const top = r.results[0];
  if (!top) return undefined;
  const jobUc = top.score.covered[0] ?? intent.useCases.find((u) => top.score.missing.includes(u));
  const who = t.who(intent.businessType, intent.origin, intent.targets.filter((x) => x !== "GLOBAL"));
  const diagnosis = [who, t.job(jobUc ? t.ucLabel(jobUc) : t.needLabel(top.need))].filter(Boolean).join(" ");

  const second = r.stack.find((s) => s.match.tool.slug !== top.tool.slug);
  const next = second
    ? { slug: second.match.tool.slug, name: second.match.tool.name, reason: t.nextStack(t.needLabel(second.needs[0])) }
    : r.complements[0]
      ? { slug: r.complements[0].tool.slug, name: r.complements[0].tool.name, reason: t.nextComplement(t.needLabel(r.complements[0].need)) }
      : undefined;

  return {
    diagnosis,
    pick: { slug: top.tool.slug, name: top.tool.name, reason: t.reason(top) },
    next,
    avoid: r.unavailable.length && intent.origin ? { names: r.unavailable.map((u) => u.name), reason: t.avoid(intent.origin) } : undefined,
  };
}
