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

/** Strip anything that looks like personal data before logging a search. */
const scrub = (s: string) =>
  s.replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, "[email]").replace(/\+?\d[\d\s().-]{7,}\d/g, "[phone]").slice(0, 300);

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const query = typeof body?.query === "string" ? body.query.trim() : "";
  const preset = body?.preset && typeof body.preset === "object" ? body.preset : null;
  if (query.length < 2 && !preset) return NextResponse.json({ error: "Tell us a bit about what you need." }, { status: 400 });
  const answers: Answers = body?.answers && typeof body.answers === "object" ? body.answers : {};
  const answered = body?.answered === true || !!preset;

  const started = Date.now();
  const base = preset ? applyPreset(parseIntent(query), preset) : await refineIntent(parseIntent(query));
  const intent = applyAnswers(base, answers);
  const questions = answered ? [] : questionsFor(intent);
  const summary = summarize(intent);

  if (questions.length) {
    console.log(JSON.stringify({ event: "search", stage: "questions", query: scrub(query), needs: intent.needs, ms: Date.now() - started }));
    return NextResponse.json({ summary, questions });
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

  return NextResponse.json({
    summary,
    primaryLabel: r.results[0]?.needLabel,
    guide: (() => { const g = guideFor(intent.needs[0], intent.useCases, intent.businessType, intent.query); return g ? { slug: g.slug, h1: g.h1 } : undefined; })(),
    results: r.results.map(slim),
    stack: r.stack.map((s) => ({ needs: s.needs, purpose: s.purpose, match: slim(s.match) })),
    complements: r.complements.map(slim),
    noMatch: r.noMatch,
    unavailable: r.unavailable.length && intent.origin ? { country: REGION_LABELS[intent.origin], tools: r.unavailable } : undefined,
  });
}
