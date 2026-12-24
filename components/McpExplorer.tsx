"use client";
import { useMemo, useState } from "react";

export interface McpItem { slug: string; name: string; tagline: string; job: string; url: string; clients: string[]; plan: string; toolHref: string | null }
export interface McpJobLabel { id: string; label: string; keywords: string[] }

const T = {
  en: { ask: "What do you want your AI agent to do?", ph: "e.g. pull my ad data into a report, scrape leads from Google Maps", all: "All jobs", none: "No exact match: showing every MCP-ready tool.", guide: "Official MCP setup ↗", details: "Details", visit: "Visit", named: "Works with", plan: "Plan", results: (n: number) => `${n} MCP-ready tool${n === 1 ? "" : "s"}` },
  de: { ask: "Was soll Ihr KI-Agent erledigen?", ph: "z. B. Werbedaten in einen Bericht holen, Leads aus Google Maps scrapen", all: "Alle Aufgaben", none: "Kein genauer Treffer: Wir zeigen alle MCP-fähigen Tools.", guide: "Offizielle MCP-Anleitung ↗", details: "Details", visit: "Zur Website", named: "Funktioniert mit", plan: "Tarif", results: (n: number) => `${n} MCP-fähige${n === 1 ? "s Tool" : " Tools"}` },
};

export function McpExplorer({ items, jobs, locale }: { items: McpItem[]; jobs: McpJobLabel[]; locale: "en" | "de" }) {
  const t = T[locale];
  const [q, setQ] = useState("");
  const [job, setJob] = useState<string | null>(null);
  const { shown, noMatch } = useMemo(() => {
    const words = q.toLowerCase().split(/[^a-zà-ÿäöüß0-9-]+/).filter((w) => w.length > 2);
    let list = job ? items.filter((i) => i.job === job) : items;
    if (!words.length) return { shown: list, noMatch: false };
    const score = (i: McpItem) => {
      const j = jobs.find((x) => x.id === i.job)!;
      const hay = `${i.name} ${i.tagline} ${j.label}`.toLowerCase();
      return words.reduce((s, w) => s + (hay.includes(w) ? 2 : 0) + (j.keywords.some((k) => k.includes(w) || w.includes(k)) ? 1 : 0), 0);
    };
    const scored = list.map((i) => ({ i, s: score(i) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).map((x) => x.i);
    return scored.length ? { shown: scored, noMatch: false } : { shown: list, noMatch: true };
  }, [q, job, items, jobs]);

  return (
    <div>
      <h2 className="text-lg font-bold"><label htmlFor="mcp-q">{t.ask}</label></h2>
      <input id="mcp-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.ph} className="mt-3 w-full rounded-2xl border border-slate-300 px-4 py-3 text-base outline-none focus:border-brand-500" />
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => setJob(null)} className={`chip ${job === null ? "border-brand-500 bg-brand-50" : "border-slate-200"}`} aria-pressed={job === null}>{t.all}</button>
        {jobs.map((j) => <button key={j.id} type="button" onClick={() => setJob(j.id)} className={`chip ${job === j.id ? "border-brand-500 bg-brand-50" : "border-slate-200"}`} aria-pressed={job === j.id}>{j.label}</button>)}
      </div>
      <p className="mt-4 text-sm text-slate-500" aria-live="polite">{noMatch ? t.none : t.results(shown.length)}</p>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {shown.map((i) => (
          <li key={i.slug} className="card flex flex-col">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{jobs.find((j) => j.id === i.job)?.label}</p>
            <h3 className="mt-1 text-lg font-bold">{i.toolHref ? <a href={i.toolHref} className="hover:text-brand-700">{i.name}</a> : i.name}</h3>
            <p className="mt-1 text-sm text-slate-600">{i.tagline}</p>
            {i.clients.length > 0 && <p className="mt-2 text-sm"><span className="font-semibold">{t.named}:</span> {i.clients.join(", ")}</p>}
            <p className="mt-1 text-sm"><span className="font-semibold">{t.plan}:</span> {i.plan}</p>
            <div className="mt-auto flex flex-wrap gap-3 pt-4 text-sm">
              <a href={i.url} target="_blank" rel="noopener nofollow" className="font-semibold text-brand-700 underline">{t.guide}</a>
              {i.toolHref && <a href={i.toolHref} className="font-semibold text-slate-700 underline">{t.details}</a>}
              <a href={`/go/${i.slug}?src=mcp-${locale}`} target="_blank" rel="sponsored nofollow noopener" className="btn-secondary !py-1.5">{t.visit} →</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
