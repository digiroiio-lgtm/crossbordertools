import { describe, expect, it } from "vitest";
import { categories } from "@/data/categories";
import { tools, getTool } from "@/data/tools";
import { profileOf } from "@/lib/match/score";
import { categorySeo, MIN_TOOLS_TO_INDEX } from "@/data/seo";
import { parseIntent } from "@/lib/match/intent";
import { findMatches } from "@/lib/match/match";

/** Categories split out of CRM, Productivity, SEO and Website on 2026-12-19. */
const SPLIT: Record<string, string[]> = {
  "cold-email-deliverability": ["woodpecker", "scaledmail", "warmupinbox", "emaillistverify", "salestarget", "lemlist", "instantly", "smartlead"],
  "employee-monitoring": ["insightful", "mera-work", "team-pulse", "hubstaff", "time-doctor", "activtrak", "desktime"],
  "linkedin-automation": ["expandi", "salesflow", "buzz-ai", "taplio", "authoredup"],
  "ai-search-visibility": ["alli-ai", "babylovegrowth", "seospace"],
  "website-translation": ["clonable", "geo-targetly", "weglot", "wpml", "localize"],
  "lead-data": ["apollo", "hunter", "snov-io", "snitcher", "grape-leads"],
  // 2026-12-19, second batch
  "spend-management": ["soldo", "ramp", "brex", "pleo", "payhawk", "spendesk"],
  "sales-tax-vat": ["paddle", "avalara", "quaderno", "anrok", "fonoa"],
  "payroll-hr": ["gusto", "rippling", "bamboohr", "personio", "hibob"],
};

describe("category split", () => {
  it("puts each tool in its new category, with its own SEO copy", () => {
    for (const [cat, slugs] of Object.entries(SPLIT)) {
      expect(categories.some((c) => c.slug === cat), cat).toBe(true);
      expect(categorySeo[cat], cat).toBeDefined();
      for (const s of slugs) expect(getTool(s)?.category, s).toBe(cat);
      expect(tools.filter((t) => t.category === cat).length, cat).toBeGreaterThanOrEqual(MIN_TOOLS_TO_INDEX);
    }
  });

  it("every tool sits in a real category, and no category is left thin", () => {
    const slugs = new Set(categories.map((c) => c.slug));
    for (const t of tools) expect(slugs.has(t.category), t.slug).toBe(true);
    for (const c of categories) expect(tools.filter((t) => t.category === c.slug).length, c.slug).toBeGreaterThanOrEqual(1);
  });

  it("new tools carry sourced, verified pricing", () => {
    for (const s of ["lemlist", "instantly", "smartlead", "hubstaff", "time-doctor", "activtrak", "desktime", "weglot", "wpml", "localize", "ramp", "brex", "pleo", "payhawk", "avalara", "quaderno", "anrok", "rippling", "bamboohr"]) {
      const p = profileOf(getTool(s)!);
      expect(p.verification.pricing, s).toBe("verified");
      expect(p.verification.sources?.length, s).toBeGreaterThan(0);
      expect(p.pricing.note, s).toBeTruthy();
    }
  });

  it("US-only spend tools are never offered to companies registered elsewhere", () => {
    for (const s of ["ramp", "brex"]) {
      const p = profileOf(getTool(s)!);
      expect(p.verification.countries, s).toBe("verified");
      for (const r of ["TR", "UK", "EU", "DE", "AE"]) expect(p.notForCompaniesIn, s).toContain(r);
    }
    const tr = findMatches(parseIntent("corporate cards for my team, company registered in Turkey")).results.map((m) => m.tool.slug);
    expect(tr).not.toContain("ramp");
    expect(tr).not.toContain("brex");
  });

  it("finder sends category searches to the right tools", () => {
    const top = (q: string) => findMatches(parseIntent(q)).results.map((m) => m.tool.category);
    expect(top("cold email warmup tool")).toContain("cold-email-deliverability");
    expect(top("employee monitoring software")[0]).toBe("employee-monitoring");
    expect(top("translate my website into German")[0]).toBe("website-translation");
    expect(top("LinkedIn automation tool")).toContain("linkedin-automation");
    expect(top("spend management software with corporate cards")).toContain("spend-management");
    expect(top("sales tax compliance software")).toContain("sales-tax-vat");
    expect(top("merchant of record for my SaaS")).toContain("sales-tax-vat");
    expect(top("HR software with payroll")).toContain("payroll-hr");
  });
});
