import { describe, expect, it } from "vitest";
import { tools, getTool } from "@/data/tools";
import { toolFit } from "@/lib/tool-fit";
import { parseIntent } from "@/lib/match/intent";
import { profileOf } from "@/lib/match/score";

describe("tool fit", () => {
  it("names verified country limits and never invents them", () => {
    const wise = toolFit(getTool("wise-business")!);
    expect(wise.skipIf[0]).toMatch(/Türkiye/);
    for (const t of tools) {
      const p = profileOf(t);
      const claims = toolFit(t).skipIf.some((s) => s.startsWith("Your company is registered"));
      expect(claims).toBe(Boolean(p.notForCompaniesIn?.length && p.verification.countries === "verified"));
    }
  });
  it("only links real tools and only shows verified integrations", () => {
    for (const t of tools) {
      const f = toolFit(t);
      for (const x of f.pairs) expect(getTool(x.tool.slug)).toBeTruthy();
      if (profileOf(t).verification.integrations !== "verified") expect(f.integrations).toEqual([]);
      if (f.finderQuery) expect(parseIntent(f.finderQuery).useCases.length).toBeGreaterThan(0);
    }
  });
});
