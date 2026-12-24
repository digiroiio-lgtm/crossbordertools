import { describe, expect, it } from "vitest";
import { prerequisites } from "@/data/prerequisites";
import { getTool } from "@/data/tools";
import { profileOf } from "@/lib/match/score";
import { questions } from "@/data/questions";
import { questionsDe } from "@/data/de/questions";

const nums = (s: string) => (s.match(/\d+(?:[.,]\d+)*/g) ?? []).map((d) => d.replace(/[.,]/g, "")).sort();

describe("prerequisite callouts", () => {
  it("point to an existing partner with a live affiliate link and verified prices", () => {
    for (const [slug, pre] of Object.entries(prerequisites)) {
      expect(getTool(slug), slug).toBeTruthy();
      const partner = getTool(pre.tool)!;
      expect(partner.affiliateUrl, pre.tool).toBeTruthy();
      const p = profileOf(partner);
      const facts = [p.pricing.note ?? "", ...p.benefits, ...p.limitations].join(" ");
      for (const v of pre.en.offer.match(/\$\d+/g) ?? []) expect(facts.includes(v), `${slug}: ${v}`).toBe(true);
      expect(nums(pre.de.offer), slug).toEqual(nums(pre.en.offer));
      expect(questions.some((q) => `/questions/${q.slug}` === pre.en.question), pre.en.question).toBe(true);
      expect(questionsDe.some((q) => `/de/fragen/${q.slug}` === pre.de.question), pre.de.question).toBe(true);
    }
  });
});
