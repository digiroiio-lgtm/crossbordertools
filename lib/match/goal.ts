import { EU_MEMBERS } from "@/data/country-checks";
import { playbooks, type Playbook, type PlaybookStep } from "@/data/playbooks";
import { getTool } from "@/data/tools";
import type { NeedId, Region, Tool } from "@/data/types";
import type { Intent } from "./intent";
import { rankForNeed, type Match, type MatchResult } from "./match";
import { NEED_USECASES } from "./vocab";

export interface GoalRow { label: string; step: number; optional: boolean; match: Match }
export interface GoalPlan { playbook: Playbook; rows: GoalRow[] }

const FREELANCE = ["freelancing", "consulting", "agency"];
const EUROPE: Region[] = ["EU", ...EU_MEMBERS];

/** The concrete jobs the user named for a need (empty = they only named the need). */
const askedJobs = (intent: Intent, need: NeedId) => intent.useCases.filter((u) => NEED_USECASES[need].all.includes(u));

/** Is this step already answered by the main results or the multi-need plan? */
function covered(step: PlaybookStep, intent: Intent): boolean {
  if (step.need !== intent.needs[0]) return intent.needs.includes(step.need);
  const asked = askedJobs(intent, step.need);
  return !asked.length || step.useCases.some((u) => asked.includes(u));
}

/** Does this situation guide describe what the user is trying to do? Conservative: no guess on region or audience. */
function fits(pb: Playbook, intent: Intent): number {
  if (pb.goalPlan === false) return 0;
  const primary = intent.needs[0];
  // The search must be about where the situation starts (its first step), unless the user named that business type.
  const first = pb.steps[0];
  const startsHere = first.need === primary && (first.useCases.some((u) => intent.useCases.includes(u)) || !askedJobs(intent, primary).length);
  const sameType = !!pb.businessType && pb.businessType === intent.businessType && pb.steps.some((s) => s.need === primary);
  if (!startsHere && !sameType) return 0;
  const regions: Region[] = pb.targets.filter((r) => r !== "GLOBAL");
  if (regions.length) {
    const europe = regions.every((r) => EUROPE.includes(r));
    const company = [...(intent.useCases.includes("uk-ltd") ? ["UK"] : []), ...(intent.useCases.includes("us-llc") ? ["US"] : [])] as Region[];
    const hit = [...intent.targets, ...company].some((r) => (regions as Region[]).includes(r) || (europe && EUROPE.includes(r)));
    if (!hit && !(europe && !intent.targets.length)) return 0;
  }
  if (pb.from && (intent.origin ?? intent.residence) !== pb.from) return 0;
  if (pb.businessType === "freelancing" && !FREELANCE.includes(intent.businessType ?? "")) return 0;
  if (pb.businessType && intent.businessType && pb.businessType !== intent.businessType && pb.businessType !== "freelancing") return 0;
  return 1 + pb.steps.reduce((n, s) => n + s.useCases.filter((u) => intent.useCases.includes(u)).length, 0);
}

/**
 * The next jobs someone with this goal usually needs, one pick each. Picks come from the
 * Tool Match Score with the user's own budget, size and country — never from commission —
 * and a tool already shown, or a close alternative to it, is not repeated.
 */
export function goalPlan(intent: Intent, r: MatchResult, max = 4): GoalPlan | undefined {
  if (!r.results.length) return undefined;
  const best = playbooks.map((pb) => ({ pb, n: fits(pb, intent) })).filter((x) => x.n > 0).sort((a, b) => b.n - a.n)[0];
  if (!best) return undefined;
  const pb = best.pb;
  const shown = new Set([...r.results, ...r.stack.map((s) => s.match)].map((m) => m.tool.slug));
  const rows: GoalRow[] = [];
  const steps = [...pb.steps.filter((s) => !s.optional), ...pb.steps.filter((s) => s.optional)];
  for (const step of steps) {
    if (covered(step, intent) || !step.tools.length) continue;
    const pool = step.tools.map(getTool).filter((t): t is Tool => Boolean(t));
    const stepIntent: Intent = {
      ...intent, needs: [step.need], specificNeeds: [step.need], useCases: step.useCases, mustHaves: [],
      origin: step.origin ?? intent.origin,
      budgetUsd: intent.budgetUsd !== undefined ? intent.budgetUsd : pb.budgetUsd,
      teamSize: intent.teamSize ?? pb.teamSize,
      businessType: intent.businessType ?? pb.businessType,
      targets: intent.targets.length ? intent.targets : pb.targets.filter((t) => t !== "GLOBAL"),
    };
    const pick = rankForNeed(stepIntent, step.need, pool).find((m) => !shown.has(m.tool.slug));
    if (!pick) continue;
    shown.add(pick.tool.slug);
    rows.push({ label: step.title, step: pb.steps.indexOf(step), optional: !!step.optional, match: pick });
    if (rows.length === max) break;
  }
  return rows.length ? { playbook: pb, rows } : undefined;
}
