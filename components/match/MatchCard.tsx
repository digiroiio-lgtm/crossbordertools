"use client";

import { useState } from "react";
import Link from "next/link";
import type { SlimMatch } from "@/lib/match/slim";
import { UI, useCaseLabels, type Locale } from "@/lib/match/ui";
import { ScoreBadge } from "./ScoreBadge";
import { toolHref } from "@/lib/de";

const ICON = { good: "🟢", ok: "🟢", check: "🟡", poor: "🔴", na: "⚪" } as const;

export function MatchCard({ m, rank, source, compared, onCompare, saved, onSave, locale = "en" }: {
  m: SlimMatch; rank: number; source: string; locale?: Locale;
  compared: boolean; onCompare: () => void; saved: boolean; onSave: () => void;
}) {
  const [showWhy, setShowWhy] = useState(false);
  const t = UI[locale];
  const fmtDate = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString(t.dateLocale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const headline = rank === 1 ? t.bestMatch : m.score.covered[0] ? t.bestForUc(useCaseLabels(locale)[m.score.covered[0]]) : m.needLabel;
  const fit = m.score.breakdown.filter((c) => ["core", "market", "features", "budget"].includes(c.key));

  return (
    <article className={`rounded-3xl border bg-white p-6 shadow-sm ${rank === 1 ? "border-brand-500 ring-2 ring-brand-100" : "border-slate-200"}`}>
      <div className="flex flex-wrap items-center gap-3">
        <ScoreBadge score={m.score.total} locale={locale} />
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{m.score.label}</span>
      </div>
      <div className="mt-4 flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-xl font-bold text-brand-700">{m.name[0]}</span>
        <div>
          <h3 className="text-2xl font-extrabold">{m.name}</h3>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700">{headline}</p>
          <p className="mt-1 text-sm text-slate-600">{m.tagline}</p>
          {m.languages?.includes("tr") && <p className="mt-2 inline-block rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700">🇹🇷 {locale === "de" ? "Support auf Türkisch" : "Turkish-language support"}</p>}
        </div>
      </div>

      <table className="mt-5 w-full text-sm">
        <thead><tr className="text-left text-xs uppercase text-slate-400"><th className="pb-1 font-semibold">{t.yourNeed}</th><th className="pb-1 text-right font-semibold">{t.fit}</th></tr></thead>
        <tbody>
          {fit.map((c) => (
            <tr key={c.key} className="border-t border-slate-100">
              <td className="py-1.5 text-slate-700">{c.label}<span className="block text-xs text-slate-400">{c.note}</span></td>
              <td className="py-1.5 text-right whitespace-nowrap">{ICON[c.status]} {t.status[c.status]}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={`mt-5 grid gap-5 ${m.benefits.length ? "sm:grid-cols-2" : ""}`}>
        <div>
          <h4 className="text-sm font-bold">{t.whyRec}</h4>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
            {(m.why.length ? m.why : m.benefits.slice(0, 2)).map((w) => <li key={w} className="flex gap-2"><span className="text-brand-600">✓</span>{w}</li>)}
          </ul>
        </div>
        {m.benefits.length > 0 && <div>
          <h4 className="text-sm font-bold">{t.benefits}</h4>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
            {m.benefits.slice(0, 3).map((b) => <li key={b} className="flex gap-2"><span className="text-brand-600">•</span>{b}</li>)}
          </ul>
        </div>}
      </div>

      {m.bestFor.length > 0 && <p className="mt-4 text-sm"><span className="font-semibold">{t.bestFor}</span> <span className="text-slate-600">{m.bestFor.join(" · ")}</span></p>}
      <p className="mt-1 text-sm"><span className="font-semibold">{t.pricing}</span> <span className="text-slate-600">{m.pricingModel}{m.pricingVerified && m.checkedAt ? t.checked(fmtDate(m.checkedAt)) : t.confirm}</span></p>

      {m.considerations.length > 0 && (
        <div className="mt-4 rounded-2xl bg-amber-50 p-4">
          <h4 className="text-sm font-bold text-amber-800">{t.consider}</h4>
          <ul className="mt-1 space-y-1 text-sm text-amber-900">{m.considerations.map((c) => <li key={c}>⚠ {c}</li>)}</ul>
        </div>
      )}

      <details className="mt-4 text-sm">
        <summary className="cursor-pointer font-semibold text-slate-600">{t.conf[m.confidence.level]}</summary>
        <ul className="mt-2 space-y-1 text-slate-600">{m.confidence.checks.map((c) => <li key={c.text}>{c.ok ? "✓" : "⚠"} {c.text}</li>)}</ul>
        {m.checkedAt && <p className="mt-2 break-all text-xs text-slate-500">{t.checkedAgainst} {m.sources.length ? m.sources.map((u, i) => <span key={u}>{i ? ", " : ""}<a href={u} target="_blank" rel="nofollow noopener" title={u} className="underline">{new URL(u).hostname.replace(/^www\./, "")} ({i + 1})</a></span>) : t.officialSite} {t.on} {fmtDate(m.checkedAt)}. {t.mayChange}</p>}
      </details>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a href={`/go/${m.slug}?src=${encodeURIComponent(`${source}-r${rank}`)}`} target="_blank" rel="sponsored nofollow noopener" className="btn-primary text-base">
          {m.ctaLabel} ↗
        </a>
        <div className="flex gap-4 text-sm font-medium text-slate-600">
          <button onClick={onCompare} className={compared ? "text-brand-700" : "hover:text-ink"} aria-pressed={compared}>{compared ? t.comparing : t.compare}</button>
          <button onClick={onSave} className={saved ? "text-brand-700" : "hover:text-ink"} aria-pressed={saved}>{saved ? t.savedBtn : t.save}</button>
          <button onClick={() => setShowWhy((v) => !v)} className="hover:text-ink" aria-expanded={showWhy}>{t.whyScore(m.score.total)}</button>
          <Link href={toolHref(m.slug, locale)} className="hover:text-ink">{t.details}</Link>
        </div>
      </div>

      {showWhy && (
        <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm">
          <p className="font-semibold">{t.howScored(m.name)}</p>
          <table className="mt-2 w-full">
            <tbody>
              {m.score.breakdown.map((c) => (
                <tr key={c.key} className="border-t border-slate-200">
                  <td className="py-1.5">{c.label}<span className="block text-xs text-slate-500">{c.note}</span></td>
                  <td className="py-1.5 text-right font-mono">{c.points}/{c.weight}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-slate-300 font-bold"><td className="py-1.5">{t.total}</td><td className="py-1.5 text-right font-mono">{m.score.total}/100</td></tr>
            </tbody>
          </table>
          <p className="mt-2 text-xs text-slate-500">{t.scoreNote}</p>
        </div>
      )}
    </article>
  );
}
