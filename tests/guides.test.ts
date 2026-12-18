import { describe, expect, it } from "vitest";
import { guides, guideFor } from "@/data/guides";
import { getTool } from "@/data/tools";
import { getCategory } from "@/data/categories";
import { categorySeo } from "@/data/seo";
import { profileOf } from "@/lib/match/score";
import { parseIntent } from "@/lib/match/intent";
import { rankGuide } from "@/lib/guides";

describe("buyer's guides", () => {
  it("have unique slugs and SEO-safe lengths", () => {
    expect(new Set(guides.map((g) => g.slug)).size).toBe(guides.length);
    for (const g of guides) {
      expect(`${g.title} | YourGrowthTools`.length, g.slug).toBeLessThanOrEqual(70);
      expect(g.description.length, g.slug).toBeLessThanOrEqual(160);
    }
  });

  it("don't target the same H1 as a category page", () => {
    const catH1 = new Set(Object.values(categorySeo).map((c) => c.h1.toLowerCase()));
    for (const g of guides) expect(catH1.has(g.h1.toLowerCase()), g.slug).toBe(false);
  });

  it("rank every listed tool and link to real categories", () => {
    for (const g of guides) {
      for (const s of g.tools) expect(getTool(s), `${g.slug}: ${s}`).toBeTruthy();
      for (const c of g.categories) expect(getCategory(c), `${g.slug}: ${c}`).toBeTruthy();
      const ranked = rankGuide(g);
      expect(ranked.map((m) => m.tool.slug).sort(), g.slug).toEqual([...g.tools].sort());
      expect(ranked.length, g.slug).toBeGreaterThanOrEqual(3);
    }
  });

  it("only quote prices and percentages found in the listed tools' verified data", () => {
    for (const g of guides) {
      const facts = g.tools.map((s) => { const p = profileOf(getTool(s)!); return [p.pricing.note ?? "", ...p.benefits, ...p.limitations].join(" "); }).join(" ").replace(/,/g, "");
      const copy = [g.intro, ...g.howToChoose.map((h) => h.text), ...g.faqs.map((f) => f.a)].join(" ");
      for (const m of copy.matchAll(/[$€£]\s?[\d,.]+|[\d.]+%/g)) {
        const v = m[0].replace(/,/g, "").replace(/\.$/, "");
        expect(facts.includes(v), `${g.slug}: "${m[0]}" not in verified data`).toBe(true);
      }
    }
  });

  it("are suggested for matching searches", () => {
    const q = (s: string) => { const i = parseIntent(s); return guideFor(i.needs[0], i.useCases, i.businessType, s)?.slug; };
    expect(q("cold email software for outreach")).toBe("cold-email-software");
    expect(q("schedule social media posts")).toBe("social-media-scheduling-tools");
    expect(q("pay international contractors")).toBe("pay-international-contractors");
    expect(q("accounting software for my small business")).toBeUndefined();
    expect(q("accounting software for my online store")).toBe("ecommerce-accounting-software");
    expect(q("email marketing for my online store")).toBe("ecommerce-email-marketing");
    expect(q("AI assistant for my inbox")).toBe("ai-email-assistants");
    expect(q("AI meeting note taker")).toBe("ai-meeting-note-takers");
    expect(q("e-signature for contracts")).toBe("e-signature-software");
    expect(q("AI voice generator")).toBeUndefined();
  });
});
