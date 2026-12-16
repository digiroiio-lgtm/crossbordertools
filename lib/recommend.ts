import { categoryForNeed } from "@/data/categories";
import { tools as allTools } from "@/data/tools";
import type { BusinessType, NeedId, Region, Tool } from "@/data/types";

export interface StackInput {
  origin: Region;
  target: Region;
  businessType: BusinessType;
  needs: NeedId[];
}

export interface StackGroup {
  need: NeedId;
  categoryName: string;
  tools: Tool[];
}

/** Score a tool's fit for the user's target market and business type. */
export function scoreTool(tool: Tool, input: StackInput): number {
  let score = 0;
  if (tool.regions.includes(input.target)) score += 3;
  else if (input.target === "EU" && tool.regions.includes("DE")) score += 2;
  else if (tool.regions.includes("GLOBAL")) score += 1;
  else return -1; // does not serve the target market

  if (tool.businessTypes === "all") score += 1;
  else if (tool.businessTypes.includes(input.businessType)) score += 3;
  else return -1; // not built for this business type

  if (tool.featured) score += 1;
  if (tool.regions.includes(input.origin)) score += 0.5;
  return score;
}

/**
 * Build a personalised stack: for every requested need, the best-fitting tools
 * from that need's category (max `perNeed`), highest score first.
 */
export function recommendStack(input: StackInput, perNeed = 3, tools: Tool[] = allTools): StackGroup[] {
  return input.needs.flatMap((need) => {
    const category = categoryForNeed(need);
    if (!category) return [];
    const ranked = tools
      .filter((t) => t.category === category.slug)
      .map((t) => ({ t, s: scoreTool(t, input) }))
      .filter((x) => x.s >= 0)
      .sort((a, b) => b.s - a.s || a.t.name.localeCompare(b.t.name))
      .slice(0, perNeed)
      .map((x) => x.t);
    return ranked.length ? [{ need, categoryName: category.name, tools: ranked }] : [];
  });
}
