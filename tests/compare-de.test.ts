import { describe, expect, it } from "vitest";
import { comparisons } from "@/data/comparisons";
import { comparisonReasonsDe } from "@/data/de/comparisons";
import { buildComparisonDe } from "@/lib/compare-de";
import { alternativePages } from "@/lib/alternatives";
import { altFaqsDe } from "@/lib/alternatives-de";
import { toolTextDe } from "@/data/de/tool-text";

const nums = (s: string) => (s.match(/\d+(?:[.,]\d+)?/g) ?? []).map((n) => n.replace(/[.,]/g, ""));
const digits = (s: string) => s.replace(/(\d)[.,](?=\d)/g, "$1");

describe("German comparisons", () => {
  it("translates every hand-written reason with the same numbers", () => {
    for (const c of comparisons.filter((x) => x.reasons)) {
      const de = comparisonReasonsDe[c.slug];
      expect(de, c.slug).toBeDefined();
      for (const side of ["a", "b"] as const) {
        const en = c.reasons![side] ?? [];
        expect(de[side] ?? [], `${c.slug}.${side}`).toHaveLength(en.length);
        en.forEach((s, i) => { for (const n of nums(s)) expect(digits(de[side]![i]), `${c.slug}.${side}[${i}]`).toContain(n); });
      }
    }
  });
  it("writes prices the German way (49 $, not $49)", () => {
    for (const v of Object.values(comparisonReasonsDe)) for (const s of [...(v.a ?? []), ...(v.b ?? [])]) expect(s).not.toMatch(/[$€£]\d/);
  });
  it("builds every comparison page", () => {
    for (const c of comparisons) {
      const v = buildComparisonDe(c)!;
      expect(v, c.slug).toBeTruthy();
      expect(v.title.length).toBeLessThanOrEqual(60);
      expect(v.description.length).toBeLessThanOrEqual(170);
      expect(v.verdict).toMatch(/Wählen Sie/);
    }
  });
  it("has German text for every tool on alternatives pages", () => {
    for (const a of alternativePages()) {
      expect(toolTextDe[a.base.slug], a.base.slug).toBeDefined();
      for (const m of a.alts) expect(toolTextDe[m.tool.slug], m.tool.slug).toBeDefined();
      expect(altFaqsDe(a).length).toBeGreaterThan(0);
    }
  });
});
