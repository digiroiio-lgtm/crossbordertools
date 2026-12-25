import { NextResponse, after } from "next/server";
import { track, type Dim } from "@/lib/analytics";
import { applyAnswers, applyPreset, parseIntent, type Answers } from "@/lib/match/intent";
import { refineIntent } from "@/lib/match/llm";
import { findMatches } from "@/lib/match/match";
import { questionsFor } from "@/lib/match/questions";
import { summarize } from "@/lib/match/summary";
import { slim } from "@/lib/match/slim";
import { guideFor } from "@/data/guides";
import { REGION_LABELS } from "@/lib/match/vocab";
import { questionsDe, slimDe, summarizeDe, verdictDe } from "@/lib/match/de";
import { buildVerdict } from "@/lib/match/verdict";
import { goalPlan } from "@/lib/match/goal";
import { PLAYBOOKS_DE } from "@/data/de/playbooks";
import { NEED_LABELS_DE, REGION_AUS_DE } from "@/lib/match/labels-de";
import { deGuideForEn } from "@/data/de/guides";
import { formationCosts, founderEligibility, FORMATION_CHECKED } from "@/data/formation-costs";
import { getTool } from "@/data/tools";

/** Strip anything that looks like personal data before logging a search. */
const scrub = (s: string) =>
  s.replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, "[email]").replace(/\+?\d[\d\s().-]{7,}\d/g, "[phone]").slice(0, 300);

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const query = typeof body?.query === "string" ? body.query.trim() : "";
  const preset = body?.preset && typeof body.preset === "object" ? body.preset : null;
  if (query.length < 2 && !preset) return NextResponse.json({ error: body?.locale === "de" ? "Beschreiben Sie kurz, was Sie brauchen." : "Tell us a bit about what you need." }, { status: 400 });
  const answers: Answers = body?.answers && typeof body.answers === "object" ? body.answers : {};
  const answered = body?.answered === true || !!preset;
  const de = body?.locale === "de";

  const started = Date.now();
  const base = preset ? applyPreset(parseIntent(query), preset) : await refineIntent(parseIntent(query));
  const intent = applyAnswers(base, answers);
  const questions = answered ? [] : questionsFor(intent);
  const summary = de ? summarizeDe(intent) : summarize(intent);

  if (questions.length) {
    console.log(JSON.stringify({ event: "search", stage: "questions", query: scrub(query), needs: intent.needs, ms: Date.now() - started }));
    return NextResponse.json({ summary, questions: de ? questionsDe(questions) : questions });
  }

  const r = findMatches(intent);
  console.log(JSON.stringify({
    event: "search", stage: "results", query: scrub(query), needs: intent.needs, targets: intent.targets, businessType: intent.businessType,
    top: r.results.map((m) => [m.tool.slug, m.score.total]), noMatch: r.noMatch, ms: Date.now() - started,
  }));
  const unmetDemand = !r.results.length || r.noMatch.length > 0;
  after(() => track([
    ...intent.needs.map((n): [Dim, string] => ["search", n]),
    ...r.results.slice(0, 3).map((m): [Dim, string] => ["rec", m.tool.slug]),
    ...(unmetDemand && query ? [["nomatch", scrub(query)] as [Dim, string]] : []),
  ]));
  // Unmet demand = partnership and content opportunities.
  if (unmetDemand) {
    console.log(JSON.stringify({ event: "no_match", query: scrub(query), needs: r.noMatch.length ? r.noMatch : intent.needs, targets: intent.targets }));
  }

  const goal = goalPlan(intent, r);
  const goalDe = goal && de ? PLAYBOOKS_DE[goal.playbook.slug] : undefined;
  const g = guideFor(intent.needs[0], intent.useCases, intent.businessType, intent.query);
  const gDe = g && de ? deGuideForEn(g.slug) : undefined;
  const out = de ? (m: Parameters<typeof slim>[0]) => slimDe(m, intent) : slim;
  return NextResponse.json({
    summary,
    verdict: de ? verdictDe(intent, r) : buildVerdict(intent, r),
    primaryLabel: r.results[0] ? (de ? NEED_LABELS_DE[r.results[0].need] : r.results[0].needLabel) : undefined,
    guide: de ? (gDe ? { href: `/de/beste/${gDe.slug}`, h1: gDe.h1 } : undefined) : g ? { href: `/best/${g.slug}`, h1: g.h1 } : undefined,
    results: r.results.map(out),
    // A recognised goal replaces the one-tool complements with the next steps of that situation guide.
    stack: [
      ...(goal && r.stack.length < 2 ? [] : r.stack.map((s) => ({ needs: s.needs, purpose: de ? NEED_LABELS_DE[s.needs[0]] : s.purpose, match: out(s.match) }))),
      ...(goal?.rows.map((g) => { const label = goalDe?.steps[g.step]?.title ?? g.label; return { needs: [g.match.need], purpose: label, label, optional: g.optional, match: out(g.match) }; }) ?? []),
    ],
    complements: goal ? [] : r.complements.map(out),
    goal: goal ? { href: goalDe ? `/de/plaene/${goalDe.slug}` : `/playbooks/${goal.playbook.slug}`, title: goalDe?.h1 ?? goal.playbook.h1 } : undefined,
    noMatch: r.noMatch,
    // Forming a US LLC: 3-year cost in the chosen state, and which banks take a founder living where the user lives.
    formation: intent.needs[0] === "formation" && intent.useCases.includes("us-llc") ? {
      checked: FORMATION_CHECKED,
      costs: intent.usState ? formationCosts(intent.usState) : undefined,
      banks: intent.residence ? {
        country: de ? REGION_AUS_DE[intent.residence] : REGION_LABELS[intent.residence],
        rows: ["mercury", "airwallex", "wise-business", "revolut-business", "payoneer"].map((slug) => ({ slug, name: getTool(slug)?.name ?? slug, ...founderEligibility(slug, intent.residence!, de) })),
      } : undefined,
    } : undefined,
    unavailable: r.unavailable.length ? { country: intent.origin ? (de ? REGION_AUS_DE[intent.origin] : REGION_LABELS[intent.origin]) : undefined, tools: r.unavailable } : undefined,
  });
}
