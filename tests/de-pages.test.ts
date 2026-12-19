import { describe, expect, it } from "vitest";
import { questions } from "@/data/questions";
import { questionsDe } from "@/data/de/questions";
import { calculators } from "@/lib/calculators";
import { calculatorsDe } from "@/lib/calculators-de";

/** Digit groups in a text, with thousands/decimal separators removed so "1,000" (EN) equals "1.000" (DE). */
const digits = (s: string) => (s.match(/\d+(?:[.,]\d+)*/g) ?? []).map((d) => d.replace(/[.,]/g, "")).sort();
const SUFFIX = " | YourGrowthTools";

describe("German Q&A pages", () => {
  it("translate every English question once, with unique slugs", () => {
    expect(questionsDe.map((q) => q.en).sort()).toEqual(questions.map((q) => q.slug).sort());
    expect(new Set(questionsDe.map((q) => q.slug)).size).toBe(questionsDe.length);
  });
  it("keep every number, section and FAQ of the English page", () => {
    for (const de of questionsDe) {
      const en = questions.find((q) => q.slug === de.en)!;
      expect(de.sections.length, de.slug).toBe(en.sections.length);
      expect(de.faqs.length, de.slug).toBe(en.faqs.length);
      const text = (q: { answer: string; sections: { h: string; p: string }[]; faqs: { q: string; a: string }[] }) => [q.answer, ...q.sections.flatMap((s) => [s.h, s.p]), ...q.faqs.flatMap((f) => [f.q, f.a])].join(" ");
      expect(digits(text(de)), de.slug).toEqual(digits(text(en)));
      expect(text(de), de.slug).not.toMatch(/[$€£]\d/);
    }
  });
  it("fit search results", () => {
    for (const q of questionsDe) {
      expect((q.title + SUFFIX).length, q.slug).toBeLessThanOrEqual(70);
      expect(q.description.length, q.slug).toBeLessThanOrEqual(160);
      expect(q.slug, q.slug).toMatch(/^[a-z0-9-]+$/);
    }
  });
});

describe("German calculators", () => {
  it("label every field and line of every calculator", () => {
    expect(calculatorsDe.map((c) => c.en).sort()).toEqual(calculators.map((c) => c.slug).sort());
    for (const de of calculatorsDe) {
      const def = calculators.find((c) => c.slug === de.en)!;
      for (const f of def.fields) {
        expect(de.fields[f.key]?.label, `${de.slug}/${f.key}`).toBeTruthy();
        expect(Boolean(de.fields[f.key]?.suffix), `${de.slug}/${f.key} suffix`).toBe(Boolean(f.suffix));
      }
      const out = def.compute(Object.fromEntries(def.fields.map((f) => [f.key, f.default])));
      for (const l of [...out.lines, out.total]) expect(de.lines[l.label], `${de.slug}/${l.label}`).toBeTruthy();
      expect((de.seoTitle + SUFFIX).length, de.slug).toBeLessThanOrEqual(70);
      expect(de.seoDescription.length, de.slug).toBeLessThanOrEqual(160);
    }
  });
});
