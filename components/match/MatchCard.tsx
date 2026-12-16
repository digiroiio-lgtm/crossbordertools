"use client";

import { useState } from "react";
import Link from "next/link";
import type { SlimMatch } from "@/lib/match/slim";
import { USECASE_LABELS } from "@/lib/match/vocab";
import { ScoreBadge } from "./ScoreBadge";

const STATUS = {
  good: { icon: "🟢", text: "Excellent" },
  ok: { icon: "🟢", text: "Good" },
  check: { icon: "🟡", text: "Needs checking" },
  poor: { icon: "🔴", text: "Weak" },
} as const;
const fmtDate = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const CONF = { High: "🟢 High data confidence", Medium: "🟡 Medium data confidence", Low: "⚪ Low data confidence" } as const;

export function MatchCard({ m, rank, source, compared, onCompare, saved, onSave }: {
  m: SlimMatch; rank: number; source: string;
  compared: boolean; onCompare: () => void; saved: boolean; onSave: () => void;
}) {
  const [showWhy, setShowWhy] = useState(false);
  const headline = rank === 1 ? "Best match for your business" : m.score.covered[0] ? `Best for: ${USECASE_LABELS[m.score.covered[0]]}` : m.needLabel;
  const fit = m.score.breakdown.filter((c) => ["core", "market", "features", "budget"].includes(c.key));

  return (
    <article className={`rounded-3xl border bg-white p-6 shadow-sm ${rank === 1 ? "border-brand-500 ring-2 ring-brand-100" : "border-slate-200"}`}>
      <div className="flex flex-wrap items-center gap-3">
        <ScoreBadge score={m.score.total} />
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{m.score.label}</span>
      </div>
      <div className="mt-4 flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-xl font-bold text-brand-700">{m.name[0]}</span>
        <div>
          <h3 className="text-2xl font-extrabold">{m.name}</h3>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700">{headline}</p>
          <p className="mt-1 text-sm text-slate-600">{m.tagline}</p>
        </div>
      </div>

      <table className="mt-5 w-full text-sm">
        <thead><tr className="text-left text-xs uppercase text-slate-400"><th className="pb-1 font-semibold">Your need</th><th className="pb-1 text-right font-semibold">Fit</th></tr></thead>
        <tbody>
          {fit.map((c) => (
            <tr key={c.key} className="border-t border-slate-100">
              <td className="py-1.5 text-slate-700">{c.label}<span className="block text-xs text-slate-400">{c.note}</span></td>
              <td className="py-1.5 text-right whitespace-nowrap">{STATUS[c.status].icon} {STATUS[c.status].text}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <h4 className="text-sm font-bold">Why we recommend this</h4>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
            {(m.why.length ? m.why : m.benefits.slice(0, 2)).map((w) => <li key={w} className="flex gap-2"><span className="text-brand-600">✓</span>{w}</li>)}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold">Key benefits</h4>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
            {m.benefits.slice(0, 3).map((b) => <li key={b} className="flex gap-2"><span className="text-brand-600">•</span>{b}</li>)}
          </ul>
        </div>
      </div>

      <p className="mt-4 text-sm"><span className="font-semibold">Best for:</span> <span className="text-slate-600">{m.bestFor.join(" · ")}</span></p>
      <p className="mt-1 text-sm"><span className="font-semibold">Pricing:</span> <span className="text-slate-600">{m.pricingModel}{m.pricingVerified && m.checkedAt ? ` (checked ${fmtDate(m.checkedAt)})` : " — confirm on their site"}</span></p>

      {m.considerations.length > 0 && (
        <div className="mt-4 rounded-2xl bg-amber-50 p-4">
          <h4 className="text-sm font-bold text-amber-800">Things to consider</h4>
          <ul className="mt-1 space-y-1 text-sm text-amber-900">{m.considerations.map((c) => <li key={c}>⚠ {c}</li>)}</ul>
        </div>
      )}

      <details className="mt-4 text-sm">
        <summary className="cursor-pointer font-semibold text-slate-600">{CONF[m.confidence.level]}</summary>
        <ul className="mt-2 space-y-1 text-slate-600">{m.confidence.checks.map((c) => <li key={c.text}>{c.ok ? "✓" : "⚠"} {c.text}</li>)}</ul>
        {m.checkedAt && <p className="mt-2 break-all text-xs text-slate-500">Checked against {m.sources.length ? m.sources.map((u, i) => <span key={u}>{i ? ", " : ""}<a href={u} target="_blank" rel="nofollow noopener" className="underline">{new URL(u).hostname.replace(/^www\./, "")}{new URL(u).pathname.length > 1 ? new URL(u).pathname : ""}</a></span>) : "the official website"} on {fmtDate(m.checkedAt)}. Prices and features can change.</p>}
      </details>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a href={`/go/${m.slug}?src=${encodeURIComponent(`${source}-r${rank}`)}`} target="_blank" rel="sponsored nofollow noopener" className="btn-primary text-base">
          {m.ctaLabel} ↗
        </a>
        <div className="flex gap-4 text-sm font-medium text-slate-600">
          <button onClick={onCompare} className={compared ? "text-brand-700" : "hover:text-ink"} aria-pressed={compared}>{compared ? "✓ Comparing" : "Compare"}</button>
          <button onClick={onSave} className={saved ? "text-brand-700" : "hover:text-ink"} aria-pressed={saved}>{saved ? "★ Saved" : "☆ Save"}</button>
          <button onClick={() => setShowWhy((v) => !v)} className="hover:text-ink" aria-expanded={showWhy}>Why {m.score.total}%?</button>
          <Link href={`/tools/${m.slug}`} className="hover:text-ink">Details</Link>
        </div>
      </div>

      {showWhy && (
        <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm">
          <p className="font-semibold">How we scored {m.name} for you</p>
          <table className="mt-2 w-full">
            <tbody>
              {m.score.breakdown.map((c) => (
                <tr key={c.key} className="border-t border-slate-200">
                  <td className="py-1.5">{c.label}<span className="block text-xs text-slate-500">{c.note}</span></td>
                  <td className="py-1.5 text-right font-mono">{c.points}/{c.weight}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-slate-300 font-bold"><td className="py-1.5">Total</td><td className="py-1.5 text-right font-mono">{m.score.total}/100</td></tr>
            </tbody>
          </table>
          <p className="mt-2 text-xs text-slate-500">Scores use only your needs and the tool&apos;s features, markets and pricing. Partner commissions never affect the ranking.</p>
        </div>
      )}
    </article>
  );
}
