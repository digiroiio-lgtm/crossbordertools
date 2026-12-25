import { describe, expect, it } from "vitest";
import { formationCosts, founderEligibility } from "@/data/formation-costs";
import { applyAnswers, parseIntent } from "@/lib/match/intent";
import { findMatches } from "@/lib/match/match";
import { questionsFor } from "@/lib/match/questions";

describe("US LLC formation costs and founder eligibility", () => {
  it("adds provider and state fees over 3 years", () => {
    const doola = formationCosts("DE").rows.find((r) => r.slug === "doola")!;
    expect(doola.threeYear).toBe(297 + 110 + 2 * (297 + 400));
    const atlas = formationCosts("DE").rows.find((r) => r.slug === "stripe-atlas")!;
    expect(atlas.firstYear).toBe(500); // includes the Delaware filing fee
    expect(formationCosts("DE").rows.at(-1)!.name).toBe("Do it yourself");
  });
  it("never turns an unconfirmed state fee into $0", () => {
    for (const r of formationCosts("NM").rows) { expect(r.perYearAfter).toBeNull(); expect(r.threeYear).toBeNull(); }
  });
  it("only lists providers that file in the chosen state", () => {
    const fl = formationCosts("FL").rows.map((r) => r.slug);
    expect(fl).not.toContain("firstbase");
    expect(fl).not.toContain("stripe-atlas");
    const r = findMatches(applyAnswers(parseIntent("form a US company"), { usState: "WY" }));
    expect(r.results.map((m) => m.tool.slug)).not.toContain("stripe-atlas");
  });
  it("uses the bank's own residence rules; unknown stays unknown", () => {
    expect(founderEligibility("revolut-business", "TR").status).toBe("blocked");
    expect(founderEligibility("mercury", "TR").status).toBe("accepts");
    expect(founderEligibility("mercury", "NG").status).toBe("blocked");
    expect(founderEligibility("wise-business", "TR").status).toBe("limited");
    expect(founderEligibility("airwallex", "TR").status).toBe("unknown");
  });
  it("asks residence, state and business model for a US LLC", () => {
    expect(questionsFor(parseIntent("form a US company")).map((q) => q.id)).toEqual(["residence", "usState", "businessType"]);
  });
});
