import { describe, expect, it } from "vitest";
import { BANKING_WEIGHTS } from "@/lib/match/banking-score";
import { WEIGHTS } from "@/lib/match/score";
import { applyAnswers, parseIntent } from "@/lib/match/intent";
import { findMatches, rankForNeed } from "@/lib/match/match";
import { addressFit } from "@/data/banking-eligibility";

const werrise = () => applyAnswers(parseIntent("US LLC needs a business bank account and a way to get paid"), { residence: "TR", usAddress: "abroad", businessType: "affiliate" });

describe("accounts & payments: eligibility-first score", () => {
  it("weights add up to 100", () => {
    expect(Object.values(BANKING_WEIGHTS).reduce((a, b) => a + b, 0)).toBe(100);
    expect(Object.values(WEIGHTS).reduce((a, b) => a + b, 0)).toBe(100);
  });
  it("removes a provider that verifiably fails a mandatory rule, and says why", () => {
    const i = werrise();
    const r = findMatches(i);
    expect(rankForNeed(i, "banking").map((m) => m.tool.slug)).not.toContain("revolut-business"); // TR residents not eligible
    expect(r.unavailable.find((u) => u.slug === "revolut-business")?.reason).toBe("residence");
  });
  it("never removes a provider for something we couldn't confirm", () => {
    const i = werrise();
    // Airwallex has no published owner-residence list: it stays, marked "check".
    const a = rankForNeed(i, "banking").find((m) => m.tool.slug === "airwallex")!;
    expect(a).toBeTruthy();
    expect(a.score.breakdown.find((c) => c.key === "residence")!.status).toBe("check");
  });
  it("accepts a registered-agent address at Airwallex only for new companies or e-commerce", () => {
    const base = parseIntent("US LLC needs a business bank account");
    expect(addressFit("airwallex", applyAnswers(base, { usAddress: "agent" })).status).toBe("fails");
    expect(addressFit("airwallex", applyAnswers(parseIntent("form a US company and open a bank account"), { usAddress: "agent" })).status).toBe("fits");
    expect(addressFit("mercury", applyAnswers(base, { usAddress: "agent" })).status).toBe("fails");
    expect(addressFit("mercury", applyAnswers(base, { usAddress: "abroad" })).status).toBe("fits");
  });
  it("leaves non-account needs on the general score", () => {
    const r = findMatches(parseIntent("I need a CRM for my sales team"));
    expect(r.results[0].score.breakdown.some((c) => c.key === "core")).toBe(true);
    const cards = findMatches(parseIntent("corporate cards for my team"));
    expect(cards.results[0].score.breakdown.some((c) => c.key === "core")).toBe(true);
  });
});
