"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import type { SlimMatch } from "@/lib/match/slim";
import type { Question } from "@/lib/match/questions";
import { UI, needLabels, type Locale } from "@/lib/match/ui";
import type { NeedId } from "@/data/types";
import { SearchBox } from "@/components/match/SearchBox";
import { MatchCard } from "@/components/match/MatchCard";
import { CompareTable } from "@/components/match/CompareTable";
import { StackPlan, type StackRow } from "@/components/match/StackPlan";

type Results = { summary: string[]; primaryLabel?: string; guide?: { href: string; h1: string }; results: SlimMatch[]; stack: StackRow[]; complements: SlimMatch[]; noMatch: NeedId[]; unavailable?: { country: string; tools: { slug: string; name: string }[] } };
type State =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "questions"; summary: string[]; questions: Question[] }
  | ({ kind: "results" } & Results);

const SAVED_KEY = "ygt-saved";

export function FindClient({ locale = "en" }: { locale?: Locale }) {
  const t = UI[locale];
  const source = locale === "de" ? "de-find" : "find";
  const sp = useSearchParams();
  const q = sp.get("q") ?? "";
  const preset = sp.get("needs")
    ? { needs: sp.get("needs")!.split(","), origin: sp.get("origin"), target: sp.get("target"), businessType: sp.get("type") }
    : null;
  const presetKey = preset ? JSON.stringify(preset) : "";

  const [state, setState] = useState<State>({ kind: "loading" });
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [compare, setCompare] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => { try { setSaved(JSON.parse(localStorage.getItem(SAVED_KEY) ?? "[]")); } catch { /* ignore */ } }, []);
  const toggleSave = (slug: string) => setSaved((s) => {
    const next = s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug];
    localStorage.setItem(SAVED_KEY, JSON.stringify(next));
    return next;
  });

  const run = useCallback(async (extra?: { answers: Record<string, unknown> }) => {
    setState({ kind: "loading" });
    try {
      const res = await fetch("/api/match", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ locale, query: q, preset: presetKey ? JSON.parse(presetKey) : undefined, ...(extra ? { answers: extra.answers, answered: true } : {}) }),
      });
      const data = await res.json();
      if (!res.ok) return setState({ kind: "error", message: data.error ?? t.errGeneric });
      if (data.questions) { setAnswers({}); return setState({ kind: "questions", summary: data.summary, questions: data.questions }); }
      setCompare(data.results.slice(0, 3).map((m: SlimMatch) => m.slug));
      setState({ kind: "results", ...data });
    } catch {
      setState({ kind: "error", message: t.errNetwork });
    }
  }, [q, presetKey, locale, t]);

  useEffect(() => { if (q || presetKey) run(); }, [q, presetKey, run]);

  if (!q && !presetKey) {
    return (
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-extrabold">{t.heading}</h1>
        <p className="mt-3 text-slate-600">{t.intro}</p>
        <div className="mt-8"><SearchBox locale={locale} /></div>
      </div>
    );
  }

  const heading = (
    <div className="mx-auto max-w-3xl">
      <h1 className="sr-only">{t.heading}</h1>
      <SearchBox initial={q} compact locale={locale} />
      {"summary" in state && state.summary.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-slate-500">{t.understood}</span>
          {state.summary.map((s) => <span key={s} className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">{s}</span>)}
        </div>
      )}
    </div>
  );

  if (state.kind === "loading") {
    return <>{heading}<div className="mx-auto mt-16 max-w-3xl text-center text-slate-500" role="status"><div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600" />{t.loading}</div></>;
  }
  if (state.kind === "error") return <>{heading}<p className="mx-auto mt-12 max-w-3xl text-center text-red-600">{state.message}</p></>;

  if (state.kind === "questions") {
    return (
      <>
        {heading}
        <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-slate-200 p-6 sm:p-8">
          <p className="text-sm font-semibold text-brand-700">{t.qIntro}</p>
          {state.questions.map((qq) => (
            <fieldset key={qq.id} className="mt-6">
              <legend className="font-bold">{qq.title}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {qq.options.map((o) => {
                  const on = qq.id in answers && answers[qq.id] === o.value;
                  return (
                    <button key={String(o.value)} onClick={() => setAnswers((a) => ({ ...a, [qq.id]: o.value }))} aria-pressed={on}
                      className={`chip ${on ? "border-brand-600 bg-brand-50 text-brand-700" : "border-slate-200 hover:border-slate-400"}`}>{on ? "◉" : "◯"} {o.label}</button>
                  );
                })}
              </div>
            </fieldset>
          ))}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button onClick={() => run({ answers })} className="btn-primary">{t.showMatches}</button>
            <button onClick={() => run({ answers: {} })} className="text-sm text-slate-500 underline">{t.skip}</button>
          </div>
        </div>
      </>
    );
  }

  const r = state;
  const compared = [...r.results, ...r.complements].filter((m) => compare.includes(m.slug));
  const unmet = r.noMatch.map((n) => needLabels(locale)[n]);
  const unmetText = t.unmet(unmet.join(", "));

  return (
    <>
      {heading}
      {r.results.length === 0 ? (
        <div className="mx-auto mt-12 max-w-3xl rounded-3xl bg-slate-50 p-8 text-center">
          <h2 className="text-xl font-bold">{t.noMatchTitle}</h2>
          <p className="mt-2 text-slate-600">{t.noMatchText} <Link href={t.toolsPath} className="underline">{t.browseAll}</Link>.</p>
        </div>
      ) : (
        <div className="mx-auto mt-10 max-w-5xl space-y-14">
          <section>
            <h2 className="text-2xl font-extrabold">{t.topMatches(r.primaryLabel)}</h2>
            <p className="mt-1 text-sm text-slate-500">{t.rankedBy}</p>
            {r.guide && <p className="mt-2 text-sm">{t.guideLead} <Link href={r.guide.href} className="font-semibold text-brand-700 underline">{t.guideLink(r.guide.h1)}</Link></p>}
            <div className="mt-6 grid gap-6">
              {r.results.map((m, i) => (
                <MatchCard key={m.slug} m={m} rank={i + 1} source={source} locale={locale}
                  compared={compare.includes(m.slug)} onCompare={() => setCompare((c) => c.includes(m.slug) ? c.filter((x) => x !== m.slug) : [...c, m.slug].slice(-3))}
                  saved={saved.includes(m.slug)} onSave={() => toggleSave(m.slug)} />
              ))}
            </div>
            {r.unavailable && (
              <details className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                <summary className="cursor-pointer font-semibold">{t.notShown(r.unavailable.tools.length, r.unavailable.country)}</summary>
                <p className="mt-2">{r.unavailable.tools.map((t, i) => (<span key={t.slug}>{i > 0 && ", "}<Link href={`/tools/${t.slug}`} className="underline">{t.name}</Link></span>))}. {t.notShownWhy}</p>
              </details>
            )}
            {unmet.length > 0 && <p className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">{unmetText[0]}<b>{unmetText[1]}</b>{unmetText[2]}</p>}
          </section>

          {(r.stack.length > 1 || r.complements.length > 0) && (
            <StackPlan rows={r.stack} complements={r.complements} source={source} summary={r.summary} locale={locale}
              title={r.stack.length > 1 ? t.stackTitle : t.completeTitle} />
          )}

          <CompareTable items={compared} source={source} locale={locale} />

          {saved.length > 0 && <p className="text-center text-sm text-slate-500">{t.saved(saved.length)}</p>}
          <p className="text-center text-xs text-slate-400">{t.affiliate} <Link href="/disclosure" className="underline">{t.disclosure}</Link>.</p>
        </div>
      )}
    </>
  );
}
