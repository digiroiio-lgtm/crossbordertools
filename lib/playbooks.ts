import type { Playbook, PlaybookStep } from "@/data/playbooks";
import type { Tool } from "@/data/types";
import { getTool } from "@/data/tools";
import { parseIntent } from "@/lib/match/intent";
import { rankForNeed, type Match } from "@/lib/match/match";
import { isIneligible } from "@/lib/match/score";
import { REGION_LABELS } from "@/lib/match/vocab";

export interface RankedStep { step: PlaybookStep; ranked: Match[]; turnedDown: Tool[]; whereRegistered?: string; }

/** Scores a step's candidates with the matcher (no commission input) and lists the ones that won't accept the company. */
export function rankStep(pb: Playbook, step: PlaybookStep): RankedStep {
  const pool = step.tools.map(getTool).filter((t): t is Tool => Boolean(t));
  const intent = {
    ...parseIntent(""), query: pb.query, needs: [step.need], specificNeeds: [step.need], useCases: step.useCases,
    businessType: pb.businessType, teamSize: pb.teamSize, budgetUsd: pb.budgetUsd, origin: step.origin, targets: pb.targets.filter((r) => r !== "GLOBAL"),
  };
  const ranked = rankForNeed(intent, step.need, pool);
  return {
    step,
    ranked,
    turnedDown: pool.filter((t) => isIneligible(t, intent)),
    whereRegistered: step.origin ? REGION_LABELS[step.origin] : undefined,
  };
}

export const rankPlaybook = (pb: Playbook) => pb.steps.map((s) => rankStep(pb, s));
