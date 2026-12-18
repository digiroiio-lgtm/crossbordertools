import { describe, expect, it } from "vitest";
import { questions } from "@/data/questions";
import { getTool } from "@/data/tools";
import { getGuide } from "@/data/guides";
import { comparisons } from "@/data/comparisons";
import { profileOf } from "@/lib/match/score";
import { alternativePages, alternativesFor, altDescription, altFaqs, MIN_ALTERNATIVES, ALTERNATIVE_BASES } from "@/lib/alternatives";

const priceFacts = (slugs: string[]) => slugs.map((s) => { const p = profileOf(getTool(s)!); return [p.pricing.note ?? "", ...p.benefits, ...p.limitations].join(" "); }).join(" ").replace(/,/g, "");
const prices = (copy: string) => [...copy.matchAll(/[$€£]\s?[\d,.]+|[\d.]+%/g)].map((m) => m[0].replace(/,/g, "").replace(/\.$/, ""));

describe("questions", () => {
  it("have unique slugs and fit title, description and answer limits", () => {
    expect(new Set(questions.map((q) => q.slug)).size).toBe(questions.length);
    for (const q of questions) {
      expect(`${q.title} | YourGrowthTools`.length, q.slug).toBeLessThanOrEqual(70);
      expect(q.description.length, q.slug).toBeLessThanOrEqual(160);
      const words = q.answer.split(/\s+/).length;
      expect(words, q.slug).toBeGreaterThanOrEqual(25);
      expect(words, q.slug).toBeLessThanOrEqual(70);
    }
  });

  it("link only to tools and pages that exist", () => {
    const alts = alternativePages().map((a) => a.base.slug);
    for (const q of questions) {
      for (const s of q.tools) expect(getTool(s), `${q.slug}: ${s}`).toBeTruthy();
      for (const s of q.best ?? []) expect(getGuide(s), `${q.slug}: ${s}`).toBeTruthy();
      for (const s of q.compare ?? []) expect(comparisons.some((c) => c.slug === s), `${q.slug}: ${s}`).toBe(true);
      for (const s of q.alternatives ?? []) expect(alts, `${q.slug}: ${s}`).toContain(s);
    }
  });

  it("only quote prices and percentages found in the listed tools' verified data", () => {
    for (const q of questions) {
      const facts = priceFacts(q.tools);
      const copy = [q.description, q.answer, ...q.sections.map((s) => s.p), ...q.faqs.map((f) => f.a)].join(" ");
      for (const v of prices(copy)) expect(facts.includes(v), `${q.slug}: "${v}" not in verified data`).toBe(true);
    }
  });
});

describe("alternatives", () => {
  it("open a page only with at least 3 alternatives", () => {
    for (const a of alternativePages()) expect(a.alts.length).toBeGreaterThanOrEqual(MIN_ALTERNATIVES);
    expect(alternativePages().length).toBeGreaterThanOrEqual(10);
  });

  it("never list the base tool or score-blocked tools", () => {
    for (const b of ALTERNATIVE_BASES) {
      const a = alternativesFor(b.slug);
      if (!a) continue;
      expect(a.alts.map((m) => m.tool.slug)).not.toContain(b.slug);
      for (const s of b.exclude ?? []) expect(a.alts.map((m) => m.tool.slug)).not.toContain(s);
    }
  });

  it("keep descriptions short and FAQ prices verified", () => {
    for (const a of alternativePages()) {
      expect(altDescription(a).length, a.base.slug).toBeLessThanOrEqual(160);
      const facts = priceFacts([a.base.slug, ...a.alts.map((m) => m.tool.slug)]);
      for (const v of prices(altFaqs(a).map((f) => f.a).join(" "))) expect(facts.includes(v), `${a.base.slug}: ${v}`).toBe(true);
    }
  });
});

import { eligibilityFor } from "@/lib/eligibility";
describe("eligibility checker", () => {
  it("uses verified country rules only", () => {
    const tr = eligibilityFor("TR");
    expect(tr.find((r) => r.slug === "payoneer")?.status).toBe("accepts");
    for (const s of ["wise-business", "airwallex", "revolut-business", "mercury"]) expect(tr.find((r) => r.slug === s)?.status).toBe("not-accepted");
    expect(eligibilityFor("US").find((r) => r.slug === "mercury")?.status).toBe("accepts");
  });
});
