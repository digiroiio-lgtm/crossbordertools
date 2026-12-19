import { describe, expect, it } from "vitest";
import { ADDED_COUNTRIES, COUNTRY_CHECKS } from "@/data/country-checks";
import { getTool, tools } from "@/data/tools";
import { companyCountry, isIneligible } from "@/lib/match/score";
import { parseIntent } from "@/lib/match/intent";
import { findMatches } from "@/lib/match/match";
import { eligibilityFor } from "@/lib/eligibility";

const t = (s: string) => getTool(s)!;

describe("added countries", () => {
  it("only list real tools, and never both accept and reject a country", () => {
    for (const [slug, c] of Object.entries(COUNTRY_CHECKS)) {
      expect(getTool(slug), slug).toBeTruthy();
      for (const r of c.accepts) expect(c.rejects, `${slug} ${r}`).not.toContain(r);
    }
  });

  it("apply the verified per-country checks", () => {
    expect(companyCountry(t("airwallex"), "PK").status).toBe("blocked");
    expect(companyCountry(t("airwallex"), "IN").status).toBe("accepts");
    expect(companyCountry(t("revolut-business"), "SG").status).toBe("accepts");
    expect(companyCountry(t("revolut-business"), "BR").status).toBe("blocked");
    expect(companyCountry(t("square"), "ES").status).toBe("accepts");
    expect(companyCountry(t("square"), "NL").status).toBe("blocked");
    expect(companyCountry(t("payoneer"), "NG").status).toBe("accepts");
    expect(isIneligible(t("wise-business"), { ...parseIntent(""), origin: "MX" })).toBe(true);
  });

  it("inherit a verified EU rule for EU members and never assume the rest", () => {
    expect(companyCountry(t("mercury"), "FR").status).toBe("blocked");
    // Wise and India: the official page doesn't confirm business accounts, so it stays unknown.
    expect(companyCountry(t("wise-business"), "IN").status).toBe("unknown");
    for (const tool of tools) for (const r of ADDED_COUNTRIES) {
      const c = companyCountry(tool, r);
      if (c.status === "accepts" && !COUNTRY_CHECKS[tool.slug]?.accepts.includes(r)) {
        expect(["ES", "FR", "NL", "PL"], `${tool.slug} ${r}`).toContain(r);
      }
    }
  });

  it("read the company country from a search", () => {
    expect(parseIntent("business account for my company in Pakistan").origin).toBe("PK");
    expect(parseIntent("Nigerian company needs to receive payments").origin).toBe("NG");
    expect(parseIntent("we are based in Brazil and sell to the US").origin).toBe("BR");
  });

  it("never recommend an account that turns the company down", () => {
    for (const q of ["business bank account for a company in Pakistan", "multi-currency account for a company registered in Nigeria", "business account for a company in Mexico"]) {
      const i = parseIntent(q);
      expect(i.origin, q).toBeTruthy();
      for (const m of findMatches(i).results) expect(isIneligible(m.tool, i), `${q}: ${m.tool.slug}`).toBe(false);
    }
  });

  it("show every added country in the account checker", () => {
    for (const r of ADDED_COUNTRIES) expect(eligibilityFor(r).some((x) => x.status === "accepts"), r).toBe(true);
  });
});
