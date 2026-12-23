import { describe, expect, it } from "vitest";
import { guidesEs } from "@/data/es/guides";
import { toolTextEs } from "@/data/es/tool-text";
import { toolsEs } from "@/data/es/tools";
import { feeTablesEs } from "@/data/es/fee-tables";
import { getGuide } from "@/data/guides";
import { getTool } from "@/data/tools";
import { feeTables } from "@/data/fee-tables";
import { getComparison } from "@/data/comparisons";
import { profileOf } from "@/lib/match/score";
import { ES_COMPARISONS, ES_GUIDES, ES_TOOLS, esPagePairs } from "@/lib/es-pages";
import { yearTitleEs } from "@/lib/es";
import { listYear } from "@/lib/guides";

/** Money/percent amounts in Spanish text ("29,95 $", "6.000 $", "0,5 %"), as plain numbers. */
const esAmounts = (s: string) =>
  [...s.matchAll(/(\d{1,3}(?:\.\d{3})*(?:,\d+)?|\d+(?:,\d+)?)\s?(?:\$|£|€|%|¢)/g)].map((m) => Number(m[1].replace(/\./g, "").replace(",", ".")));
const enNumbers = (s: string) => new Set([...s.matchAll(/\d[\d,]*(?:\.\d+)?/g)].map((m) => Number(m[0].replace(/,/g, ""))));
const toolText = (slug: string) => { const t = getTool(slug); return t ? JSON.stringify([t, profileOf(t)]) : ""; };

describe("Spanish pilot", () => {
  it("is exactly 30 pages, each with a unique Spanish path", () => {
    const pairs = esPagePairs();
    expect(pairs.length).toBe(30);
    expect(new Set(pairs.map(([, es]) => es)).size).toBe(30);
  });

  it("every Spanish guide translates a listed English guide with the same FAQs and steps", () => {
    expect(guidesEs.map((g) => g.en).sort()).toEqual(Object.keys(ES_GUIDES).sort());
    for (const g of guidesEs) {
      const en = getGuide(g.en)!;
      expect(g.slug, g.en).toBe(ES_GUIDES[g.en]);
      expect(g.faqs.length, g.slug).toBe(en.faqs.length);
      expect(g.howToChoose.length, g.slug).toBe(en.howToChoose.length);
      expect(g.description.length, g.slug).toBeLessThanOrEqual(160);
      expect(`${yearTitleEs(g.title, listYear(en.reviewedAt))} | YourGrowthTools`.length, g.slug).toBeLessThanOrEqual(70);
      const corpus = enNumbers(JSON.stringify(en) + en.tools.map(toolText).join(""));
      for (const n of esAmounts(JSON.stringify(g))) expect(corpus.has(n), `${g.slug}: ${n}`).toBe(true);
    }
  });

  it("tool texts and prices keep the English amounts, and prices only when verified", () => {
    for (const s of ES_TOOLS) expect(toolTextEs[s], s).toBeTruthy();
    for (const [slug, d] of [...Object.entries(toolTextEs), ...Object.entries(toolsEs)]) {
      const t = getTool(slug)!;
      expect(t, slug).toBeTruthy();
      if (d.price) expect(profileOf(t).verification.pricing, slug).toBe("verified");
      const en = enNumbers(toolText(slug));
      for (const n of esAmounts(JSON.stringify(d))) expect(en.has(n), `${slug}: ${n}`).toBe(true);
    }
  });

  it("fee tables keep the English rows, FAQs and amounts", () => {
    for (const [slug, f] of Object.entries(feeTablesEs)) {
      const en = feeTables[slug];
      expect(en, slug).toBeTruthy();
      expect(f.rows.length, slug).toBe(en.rows.length);
      expect(f.faqs.length, slug).toBe(en.faqs.length);
      const nums = enNumbers(JSON.stringify([en.rows, en.faqs]));
      for (const n of esAmounts(JSON.stringify(f))) expect(nums.has(n), `${slug}: ${n}`).toBe(true);
    }
  });

  it("comparisons exist and both sides have verified countries", () => {
    for (const s of ES_COMPARISONS) {
      const c = getComparison(s)!;
      expect(c, s).toBeTruthy();
      for (const x of [c.a, c.b]) expect(profileOf(getTool(x)!).verification.countries, `${s}:${x}`).toBe("verified");
    }
  });
});
