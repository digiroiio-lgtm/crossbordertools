import { describe, expect, it } from "vitest";
import { playbooks } from "@/data/playbooks";
import { getTool } from "@/data/tools";
import { profileOf, isIneligible } from "@/lib/match/score";
import { rankPlaybook } from "@/lib/playbooks";
import { parseIntent } from "@/lib/match/intent";

describe("playbooks", () => {
  it("have unique slugs and SEO-safe lengths", () => {
    expect(new Set(playbooks.map((p) => p.slug)).size).toBe(playbooks.length);
    for (const p of playbooks) {
      expect(`${p.title} | YourGrowthTools`.length, p.slug).toBeLessThanOrEqual(70);
      expect(p.description.length, p.slug).toBeLessThanOrEqual(160);
    }
  });

  it("only list real tools and give every tool step a pick", () => {
    for (const p of playbooks) for (const r of rankPlaybook(p)) {
      for (const s of r.step.tools) expect(getTool(s), `${p.slug}: ${s}`).toBeTruthy();
      if (r.step.tools.length) expect(r.ranked.length, `${p.slug}: ${r.step.title}`).toBeGreaterThan(0);
    }
  });

  it("never pick a tool that turns the company down", () => {
    for (const p of playbooks) for (const r of rankPlaybook(p)) for (const m of r.ranked) {
      expect(isIneligible(m.tool, { ...parseIntent(""), origin: r.step.origin }), `${p.slug}: ${m.tool.slug}`).toBe(false);
    }
    const uk = rankPlaybook(playbooks.find((p) => p.slug === "run-a-uk-company-from-abroad")!)[1];
    expect(uk.ranked.map((m) => m.tool.slug)).not.toContain("mercury");
    expect(uk.turnedDown.map((t) => t.slug)).toContain("mercury");
  });

  it("only quote prices and percentages found in the listed tools' verified data", () => {
    for (const p of playbooks) {
      const facts = p.steps.flatMap((s) => s.tools).map((s) => { const x = profileOf(getTool(s)!); return [x.pricing.note ?? "", ...x.benefits, ...x.limitations].join(" "); }).join(" ").replace(/,/g, "");
      const copy = [p.intro, p.who, ...p.steps.map((s) => s.why), ...p.faqs.map((f) => f.a)].join(" ");
      for (const m of copy.matchAll(/[$€£]\s?[\d,.]+|[\d.]+%/g)) {
        expect(facts.includes(m[0].replace(/,/g, "").replace(/\.$/, "")), `${p.slug}: "${m[0]}"`).toBe(true);
      }
    }
  });
});
