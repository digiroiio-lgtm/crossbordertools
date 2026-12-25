import { describe, expect, it } from "vitest";
import { applyAnswers, parseIntent } from "@/lib/match/intent";
import { findMatches } from "@/lib/match/match";
import { goalPlan } from "@/lib/match/goal";
import { playbooks } from "@/data/playbooks";
import { PLAYBOOKS_DE } from "@/data/de/playbooks";

const plan = (q: string, a = {}) => { const i = applyAnswers(parseIntent(q), a); const r = findMatches(i); return { r, g: goalPlan(i, r) }; };

describe("goal plan (next steps for the user's goal)", () => {
  it("turns 'start a company in the UK' into the UK plan's next jobs, one pick each", () => {
    const { r, g } = plan("I want to start a company in the UK");
    expect(g?.playbook.slug).toBe("run-a-uk-company-from-abroad");
    const shown = r.results.map((m) => m.tool.slug);
    for (const row of g!.rows) expect(shown).not.toContain(row.match.tool.slug);
    expect(new Set(g!.rows.map((x) => x.label)).size).toBe(g!.rows.length); // no two alternatives for one job
    expect(g!.rows.length).toBeLessThanOrEqual(4);
  });

  it("stays quiet when the goal isn't clear", () => {
    expect(plan("I need a CRM").g).toBeUndefined();
    expect(plan("UK company needs a business bank account").g).toBeUndefined();
  });

  it("only uses the Türkiye→US plan for someone in Türkiye", () => {
    expect(plan("Turkish company wants to sell on Amazon US, need an LLC").g?.playbook.slug).toBe("sell-to-the-us-from-turkiye");
    expect(plan("German founder needs a US LLC").g?.playbook.slug).toBe("start-a-us-llc-from-anywhere");
    expect(plan("I want to form a US LLC from abroad").g?.playbook.slug).toBe("start-a-us-llc-from-anywhere");
  });

  it("has German labels for every guide and step", () => {
    for (const pb of playbooks) {
      const d = PLAYBOOKS_DE[pb.slug];
      expect(d?.steps.length, pb.slug).toBe(pb.steps.length);
      expect(`${d.title} | YourGrowthTools`.length, d.slug).toBeLessThanOrEqual(70);
      expect(d.description.length, d.slug).toBeLessThanOrEqual(160);
    }
  });

  it("recognises the goal from a German search", () => {
    expect(plan("Ich möchte eine Firma in England gründen").g?.playbook.slug).toBe("run-a-uk-company-from-abroad");
  });
});
