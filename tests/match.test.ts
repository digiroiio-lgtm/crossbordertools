import { describe, expect, it } from "vitest";
import { tools } from "@/data/tools";
import { profiles } from "@/data/profiles";
import { categories } from "@/data/categories";
import { applyAnswers, applyPreset, parseIntent } from "@/lib/match/intent";
import { findMatches, rankForNeed } from "@/lib/match/match";
import { questionsFor } from "@/lib/match/questions";
import { matchScore, WEIGHTS } from "@/lib/match/score";
import type { Tool } from "@/data/types";

const slugs = (xs: { tool: Tool }[]) => xs.map((m) => m.tool.slug);

describe("intent parsing", () => {
  it("reads market, origin, business type and budget from natural language", () => {
    const i = parseIntent("I run a manufacturing company in Turkey. I want to find wholesale buyers in Germany and the UK. My monthly budget is $200.");
    expect(i.origin).toBe("TR");
    expect(i.targets.sort()).toEqual(["DE", "UK"]);
    expect(i.businessType).toBe("manufacturing");
    expect(i.budgetUsd).toBe(200);
    expect(i.needs[0]).toBe("leads");
  });

  it("understands Turkish", () => {
    const i = parseIntent("Türkiye'den Almanya'ya ihracat yapıyorum, yeni müşteri bulmak ve depo lazım");
    expect(i.origin).toBe("TR");
    expect(i.targets).toEqual(["DE"]);
    expect(i.needs).toEqual(expect.arrayContaining(["leads", "logistics"]));
  });

  it("does not mistake '150+ countries' for a budget", () => {
    expect(parseIntent("hire people in 150 countries").budgetUsd).toBeUndefined();
  });
});

describe("matching", () => {
  it("manufacturer looking for buyers → Apollo and Volza, with a CRM as the complement", () => {
    const r = findMatches(parseIntent("I run a manufacturing company in Turkey. I want to find wholesale buyers in Germany and the UK. My monthly budget is $200."));
    expect(slugs(r.results)).toEqual(expect.arrayContaining(["apollo", "volza"]));
    expect(r.results.length).toBeLessThanOrEqual(3);
    expect(r.complements.some((m) => profiles[m.tool.slug].useCases.includes("sales-crm"))).toBe(true);
  });

  it("Turkey → UK seller gets UK warehouse, payments and lead tools in one stack", () => {
    const r = findMatches(parseIntent("I want to start selling my products in the UK from Turkey. I need a warehouse, a payment solution and a way to find new customers."));
    expect(r.results[0].tool.slug).toBe("londradepo");
    const stack = r.stack.map((s) => s.match.tool.slug);
    // Airwallex and Wise don't accept Türkiye-registered companies (verified), Payoneer does.
    expect(stack).toContain("payoneer");
    expect(stack).not.toContain("airwallex");
    expect(stack.some((s) => profiles[s].useCases.includes("find-buyers"))).toBe(true);
  });

  it("warns and down-scores tools that don't accept the user's company country", () => {
    const tr = findMatches(parseIntent("Turkish company needs a multi-currency business account to get paid in GBP"));
    const aw = [...tr.results, ...tr.stack.map((s) => s.match)].find((m) => m.tool.slug === "airwallex");
    if (aw) expect(aw.considerations[0]).toMatch(/Not available to companies registered in Türkiye/);
    const uk = findMatches(parseIntent("UK company needs a multi-currency business account to get paid in EUR"));
    const ukAw = uk.results.find((m) => m.tool.slug === "airwallex");
    expect(ukAw?.considerations.join(" ") ?? "").not.toMatch(/Not available to companies/);
    expect(uk.results.map((m) => m.tool.slug)).toContain("airwallex");
  });

  it("routes 'start a company in the UK' to UK formation agents, not US ones", () => {
    const r = findMatches(parseIntent("I want to start a company in the UK"));
    expect(["1st-formations", "rapid-formations"]).toContain(r.results[0].tool.slug);
    const sw = findMatches(parseIntent("Turkish company wants to get paid in euros"));
    expect(sw.results[0].tool.slug).not.toBe("paddle"); // software-only tool shouldn't lead a generic query
  });

  it("removes tools that verifiably don't accept the user's company country, and lists them separately", () => {
    const tr = findMatches(parseIntent("Turkish company needs a business bank account"));
    const shown = [...tr.results, ...tr.stack.map((s) => s.match), ...tr.complements].map((m) => m.tool.slug);
    for (const s of ["wise-business", "airwallex", "revolut-business", "mercury"]) expect(shown).not.toContain(s);
    expect(tr.results.map((m) => m.tool.slug)).toContain("paysera");
    expect(tr.unavailable.map((u) => u.slug)).toEqual(expect.arrayContaining(["wise-business", "airwallex", "revolut-business"]));
    const uk = findMatches(parseIntent("UK company needs a business bank account"));
    expect(uk.unavailable.map((u) => u.slug)).not.toContain("wise-business");
  });

  it("verified profiles carry a check date and official sources", () => {
    for (const [slug, p] of Object.entries(profiles)) {
      if (p.verification.pricing !== "verified") continue;
      expect(p.verification.checkedAt, slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(p.verification.sources?.length, slug).toBeGreaterThan(0);
    }
  });

  it("never recommends a tool that doesn't serve the target market", () => {
    // Mercury only accepts US-registered companies.
    const r = findMatches(parseIntent("business bank account for my UK company"));
    const s = slugs(r.results);
    expect(s.slice(0, 2)).not.toContain("mercury");
    const mercury = r.results.find((m) => m.tool.slug === "mercury");
    if (mercury) expect(mercury.score.total).toBeLessThanOrEqual(55);
  });

  it("a tool covering two needs appears once in the stack", () => {
    const r = findMatches(applyPreset(parseIntent(""), { needs: ["banking", "payments"], target: "UK" }));
    const all = r.stack.map((s) => s.match.tool.slug);
    expect(new Set(all).size).toBe(all.length);
  });
});

describe("smart questions", () => {
  it("asks up to 3 questions for a vague request", () => {
    const qs = questionsFor(parseIntent("I need a CRM for my business."));
    expect(qs.map((q) => q.id)).toEqual(["useCase", "teamSize", "budgetUsd"]);
  });

  it("asks nothing when the request is specific", () => {
    expect(questionsFor(parseIntent("I run a manufacturing company in Turkey. I want to find wholesale buyers in Germany and the UK. My monthly budget is $200."))).toEqual([]);
  });

  it("answers change the result", () => {
    const base = parseIntent("I need a CRM for my business.");
    const r = findMatches(applyAnswers(base, { useCase: "find-buyers", teamSize: 1, budgetUsd: 0 }));
    // The answer adds lead-finding: a tool that finds buyers now ranks in the top two.
    expect(r.results.slice(0, 2).some((m) => profiles[m.tool.slug].useCases.includes("find-buyers"))).toBe(true);
  });
});

describe("Tool Match Score", () => {
  const intent = parseIntent("find B2B buyers in the UK, budget $100");

  it("weights add up to 100 and breakdown adds up to the total", () => {
    expect(Object.values(WEIGHTS).reduce((a, b) => a + b, 0)).toBe(100);
    for (const t of tools.filter((x) => profiles[x.slug].useCases.includes("find-buyers"))) {
      const s = matchScore(t, intent, "leads");
      expect(s.total).toBeGreaterThanOrEqual(0);
      expect(s.total).toBeLessThanOrEqual(100);
      expect(Math.abs(s.breakdown.reduce((a, c) => a + c.points, 0) - s.total)).toBeLessThanOrEqual(1);
    }
  });

  it("an unverified price never gets full budget marks", () => {
    // Every real tool is verified now, so test with an Apollo copy whose price is unverified.
    const apollo = tools.find((t) => t.slug === "apollo")!;
    const fake: Tool = { ...apollo, slug: "test-unverified-price" };
    profiles[fake.slug] = { ...profiles.apollo, pricing: { model: "subscription", fromMonthlyUsd: 10 }, verification: { ...profiles.apollo.verification, pricing: "partial" } };
    const budget = matchScore(fake, intent, "leads").breakdown.find((c) => c.key === "budget")!;
    delete profiles[fake.slug];
    expect(budget.points).toBeLessThan(15);
    expect(budget.status).toBe("check");
  });

  it("affiliate commission never changes the ranking", () => {
    const before = slugs(rankForNeed(intent, "leads"));
    const rigged = tools.map((t) => ({ ...t, commission: { type: "CPA" as const, offer: t.slug === before[before.length - 1] ? "$100,000" : "$0" } }));
    expect(slugs(rankForNeed(intent, "leads", rigged))).toEqual(before);
  });
});

describe("data integrity", () => {
  it("every tool has a unique slug, a valid category and a matching profile", () => {
    expect(new Set(tools.map((t) => t.slug)).size).toBe(tools.length);
    const cats = new Set(categories.map((c) => c.slug));
    for (const t of tools) {
      expect(cats.has(t.category), t.slug).toBe(true);
      expect(profiles[t.slug], `profile for ${t.slug}`).toBeDefined();
      expect(profiles[t.slug].benefits.length, t.slug).toBeGreaterThan(0);
    }
  });

  it("complements point to real tools", () => {
    const known = new Set(tools.map((t) => t.slug));
    for (const [slug, p] of Object.entries(profiles)) for (const c of p.complements) expect(known.has(c), `${slug} → ${c}`).toBe(true);
  });
});

describe("comparison pages", async () => {
  const { comparisons } = await import("@/data/comparisons");
  const { buildComparison } = await import("@/lib/compare");
  it("only compare tools whose pricing and countries were verified, with unique slugs", () => {
    expect(new Set(comparisons.map((c) => c.slug)).size).toBe(comparisons.length);
    for (const c of comparisons) {
      for (const s of [c.a, c.b]) {
        const p = profiles[s];
        expect(p, s).toBeDefined();
        expect(p.verification.countries, `${c.slug}/${s}`).toBe("verified");
        expect(p.verification.sources?.length, `${c.slug}/${s}`).toBeGreaterThan(0);
      }
      const v = buildComparison(c)!;
      expect(v.title.length + " | YourGrowthTools".length, c.slug).toBeLessThanOrEqual(70);
      expect(v.description.length, c.slug).toBeLessThanOrEqual(160);
    }
  });
  it("tells a Türkiye-registered company which tool it can actually use", () => {
    const v = buildComparison(comparisons.find((c) => c.slug === "wise-vs-payoneer")!)!;
    expect(v.b.reasons[0]).toMatch(/registered in Türkiye/);
    expect(v.faqs.some((f) => /Türkiye/.test(f.q) && /Payoneer does/.test(f.a))).toBe(true);
  });
});

describe("hand-written comparison reasons", async () => {
  const { comparisons } = await import("@/data/comparisons");
  it("only quote prices that appear in the tools' verified pricing notes", () => {
    for (const c of comparisons) {
      const notes = [c.a, c.b].map((s) => profiles[s].pricing.note ?? "").join(" ");
      for (const r of [...(c.reasons?.a ?? []), ...(c.reasons?.b ?? [])]) {
        for (const price of r.match(/\$\d[\d,]*/g) ?? []) expect(notes, `${c.slug}: ${r}`).toContain(price);
      }
    }
  });
});

describe("verdict (your plan in one look)", () => {
  it("never recommends a tool that rejects the user's company country, and names the ones to skip", async () => {
    const { buildVerdict } = await import("@/lib/match/verdict");
    const { isIneligible } = await import("@/lib/match/score");
    const { getTool } = await import("@/data/tools");
    for (const q of ["Turkish company needs a business bank account", "I'm a UAE company and need to receive international payments", "online store from Türkiye selling into Europe needs email marketing and accounting"]) {
      const intent = parseIntent(q);
      const v = buildVerdict(intent, findMatches(intent));
      expect(v, q).toBeTruthy();
      for (const slug of [v!.pick.slug, v!.next?.slug].filter(Boolean) as string[]) expect(isIneligible(getTool(slug)!, intent), `${q}: ${slug}`).toBe(false);
      expect(v!.diagnosis.length, q).toBeGreaterThan(10);
    }
    const tr = parseIntent("Turkish company needs a business bank account");
    const v = buildVerdict(tr, findMatches(tr))!;
    expect(v.pick.slug).toBe("paysera");
    expect(v.avoid?.names).toContain("Wise Business");
  });
});

describe("pending Reditus programs and their competitors (2026-12-19)", () => {
  it("pending programs have no affiliate link, and commission never changes the score", async () => {
    const { tools } = await import("@/data/tools");
    const { matchScore } = await import("@/lib/match/score");
    const { parseIntent } = await import("@/lib/match/intent");
    for (const t of tools) if (t.status === "pending") expect(t.affiliateUrl, t.slug).toBe("");
    const intent = parseIntent("webinar software for a small team");
    const t = tools.find((x) => x.slug === "webinargeek")!;
    const base = matchScore(t, intent, "marketing").total;
    expect(matchScore({ ...t, commission: { type: "RevShare", offer: "90% lifetime" } }, intent, "marketing").total).toBe(base);
  });
  it("competitors added for fair comparisons carry no affiliate link", async () => {
    const { competitorTools } = await import("@/data/competitor-tools");
    for (const t of competitorTools) {
      expect(t.status, t.slug).toBe("not-applied");
      expect(t.affiliateUrl, t.slug).toBe("");
    }
  });
  it("the finder understands the new jobs", async () => {
    const { parseIntent } = await import("@/lib/match/intent");
    expect(parseIntent("webinar software").useCases).toContain("webinars");
    expect(parseIntent("email signature generator for my team").useCases).toContain("email-signatures");
    expect(parseIntent("randevu sistemi lazım").useCases).toContain("scheduling");
  });
});

describe("Werrise formation test (Dec 2026)", () => {
  it("shows 'not given' instead of a rating when budget, market or size are missing", async () => {
    const { parseIntent } = await import("@/lib/match/intent");
    const { findMatches } = await import("@/lib/match/match");
    const r = findMatches(parseIntent("form a US company"));
    const top = r.results[0].score.breakdown;
    expect(top.find((b) => b.key === "budget")!.status).toBe("na");
    expect(top.find((b) => b.key === "size")!.status).toBe("na");
  });
  it("suggests the higher-scoring tool for the same job next (Airwallex over Mercury)", async () => {
    const { parseIntent } = await import("@/lib/match/intent");
    const { findMatches } = await import("@/lib/match/match");
    const r = findMatches(parseIntent("form a US company"));
    const banking = r.complements.filter((c) => c.need === "banking");
    expect(banking.length).toBeLessThanOrEqual(1);
    const all = ["mercury", "airwallex"].map((s) => r.complements.find((c) => c.tool.slug === s)).filter(Boolean);
    for (const c of r.complements) for (const o of all) if (o!.need === c.need) expect(c.score.total).toBeGreaterThanOrEqual(o!.score.total);
  });
  it("reads 'US LLC for a Turkish founder' as formation, with the founder living in Türkiye", async () => {
    const { parseIntent } = await import("@/lib/match/intent");
    const i = parseIntent("US LLC for a Turkish founder");
    expect(i.needs).toContain("formation");
    expect(i.residence).toBe("TR");
    expect(i.origin).toBeUndefined();
  });
});
