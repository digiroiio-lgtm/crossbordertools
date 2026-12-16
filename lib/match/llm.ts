import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import type { NeedId, UseCase } from "@/data/types";
import type { Intent } from "./intent";
import { FEATURE_USECASES, NEED_USECASES, USECASE_LABELS } from "./vocab";

/**
 * Optional AI layer. Only runs when ANTHROPIC_API_KEY is set. Claude reads the
 * user's free text (any language) and returns a structured intent; the rule-based
 * scorer still decides the ranking. Any error or timeout falls back silently.
 */
const NEEDS = Object.keys(NEED_USECASES) as [NeedId, ...NeedId[]];
const USECASES = Object.keys(USECASE_LABELS) as [UseCase, ...UseCase[]];
const REGIONS = ["TR", "UK", "US", "DE", "EU", "AE", "GLOBAL"] as const;
const BTS = ["ecommerce", "saas", "manufacturing", "import-export", "agency", "consulting", "freelancing", "wholesale", "dropshipping", "digital-products"] as const;

const IntentSchema = z.object({
  needs: z.array(z.enum(NEEDS)),
  useCases: z.array(z.enum(USECASES)),
  targets: z.array(z.enum(REGIONS)),
  origin: z.enum(REGIONS).nullable(),
  businessType: z.enum(BTS).nullable(),
  budgetUsdPerMonth: z.number().nullable(),
  teamSize: z.number().nullable(),
});

const SYSTEM = `You turn a business owner's description of what they need into structured fields for a software-matching engine.
- needs: the jobs they need help with, most important first. Only include needs they actually expressed.
- useCases: the concrete jobs behind those needs. If they only named a category (for example "a CRM") without saying what for, return no use-case for it.
- targets: markets they sell into or expand to. origin: where their business is based. Use null when not stated.
- budgetUsdPerMonth: convert to USD per month if they gave a budget, else null. teamSize: number of people who will use the tool, else null.
Never guess values that were not stated.`;

const MODEL = process.env.MATCH_AI_MODEL || "claude-opus-5-5";

export const aiEnabled = () => !!process.env.ANTHROPIC_API_KEY;

export async function refineIntent(base: Intent, timeoutMs = 4000): Promise<Intent> {
  if (!aiEnabled()) return base;
  try {
    const client = new Anthropic({ timeout: timeoutMs, maxRetries: 0 });
    const res = await client.messages.parse({
      model: MODEL,
      max_tokens: 1024,
      output_config: { effort: "low", format: zodOutputFormat(IntentSchema) },
      system: SYSTEM,
      messages: [{ role: "user", content: base.query }],
    });
    const ai = res.parsed_output;
    if (res.stop_reason === "refusal" || !ai || !ai.needs.length) return base;
    const useCases = [...new Set([...ai.useCases, ...base.useCases])];
    const aiSpecific = ai.needs.filter((n) => ai.useCases.some((u) => NEED_USECASES[n].all.includes(u)));
    return {
      ...base,
      needs: [...new Set([...ai.needs, ...base.needs])],
      useCases,
      mustHaves: useCases.filter((u) => FEATURE_USECASES.includes(u)),
      targets: ai.targets.length ? ai.targets : base.targets,
      origin: ai.origin ?? base.origin,
      businessType: ai.businessType ?? base.businessType,
      budgetUsd: ai.budgetUsdPerMonth ?? base.budgetUsd,
      teamSize: ai.teamSize ?? base.teamSize,
      specificNeeds: [...new Set([...base.specificNeeds, ...aiSpecific])],
    };
  } catch (err) {
    console.log(JSON.stringify({ event: "ai_fallback", reason: err instanceof Error ? err.name : "unknown" }));
    return base;
  }
}
