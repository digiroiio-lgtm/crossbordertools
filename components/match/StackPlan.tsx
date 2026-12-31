"use client";

import { pushEvent } from "@/lib/datalayer";
import { useState } from "react";
import Link from "next/link";
import type { SlimMatch } from "@/lib/match/slim";
import { UI, needLabels, type Locale } from "@/lib/match/ui";
import type { NeedId } from "@/data/types";
import { ScoreBadge } from "./ScoreBadge";
import { toolHref } from "@/lib/de";

export interface StackRow { needs: NeedId[]; purpose: string; match: SlimMatch; /** Step name when the row comes from a goal plan. */ label?: string; optional?: boolean }

export function StackPlan({ rows, complements, title, source, summary, goal, locale = "en" }: { rows: StackRow[]; complements: SlimMatch[]; title: string; source: string; summary: string[]; goal?: { href: string; title: string }; locale?: Locale }) {
  const t = UI[locale];
  const NEED_LABELS = needLabels(locale);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [sent, setSent] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    const res = await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, locale, stack: { summary, tools: rows.map((r) => r.match.slug), extras: complements.map((c) => c.slug) } }) });
    const data = await res.json().catch(() => ({}));
    setSent(!!data?.sent);
    if (res.ok) pushEvent("lead_submit", { locale, tools: rows.length });
    setState(res.ok ? "done" : "error");
  }

  return (
    <section id="stack" className="scroll-mt-20 rounded-3xl bg-ink p-6 text-white sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-widest text-lime-400">{t.stackKicker}</p>
      <h2 className="mt-2 text-2xl font-extrabold">{title}</h2>
      {goal && <p className="mt-2 text-sm text-slate-300">{t.goalLead} <Link href={goal.href} className="font-semibold text-lime-400 underline">{t.goalLink(goal.title)}</Link></p>}
      <ul className="mt-6 space-y-3 sm:hidden">
        {[...rows.map((r) => ({ m: r.match, purpose: r.label ?? r.needs.map((n) => NEED_LABELS[n]).join(" + "), extra: !!r.optional })), ...complements.map((m) => ({ m, purpose: `${m.needLabel} ${t.alongside}`, extra: true }))].map(({ m, purpose, extra }) => (
          <li key={m.slug} className="rounded-2xl bg-white/5 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0"><Link href={toolHref(m.slug, locale)} className="font-semibold hover:underline">{m.name}</Link>{extra && <span className="ml-2 rounded-full bg-white/10 px-2 py-0.5 text-xs font-normal">{t.optional}</span>}<p className="mt-1 text-sm text-slate-300">{purpose}</p></div>
              <ScoreBadge score={m.score.total} size="sm" locale={locale} />
            </div>
            <a href={`/go/${m.slug}?src=${source}-stack`} target="_blank" rel="sponsored nofollow noopener" className="btn-primary mt-3 w-full !py-2 text-xs">{m.ctaLabel} ↗</a>
          </li>
        ))}
      </ul>
      <div className="mt-6 hidden overflow-x-auto sm:block">
        <table className="w-full min-w-[520px] text-sm">
          <thead><tr className="text-left text-xs uppercase text-slate-400"><th className="pb-2">{t.tool}</th><th className="pb-2">{t.purpose}</th><th className="pb-2">{t.matchCol}</th><th className="pb-2"></th></tr></thead>
          <tbody>
            {[...rows.map((r) => ({ m: r.match, purpose: r.label ?? r.needs.map((n) => NEED_LABELS[n]).join(" + "), extra: !!r.optional })), ...complements.map((m) => ({ m, purpose: `${m.needLabel} ${t.alongside}`, extra: true }))].map(({ m, purpose, extra }) => (
              <tr key={m.slug} className="border-t border-white/10">
                <td className="py-3 font-semibold"><Link href={toolHref(m.slug, locale)} className="hover:underline">{m.name}</Link>{extra && <span className="ml-2 rounded-full bg-white/10 px-2 py-0.5 text-xs font-normal">{t.optional}</span>}</td>
                <td className="py-3 text-slate-300">{purpose}</td>
                <td className="py-3"><ScoreBadge score={m.score.total} size="sm" locale={locale} /></td>
                <td className="py-3 text-right"><a href={`/go/${m.slug}?src=${source}-stack`} target="_blank" rel="sponsored nofollow noopener" className="btn-primary !px-3 !py-1.5 text-xs">{m.ctaLabel} ↗</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.some((r) => r.needs.length > 1) && <p className="mt-3 text-xs text-slate-400">{t.overlap}</p>}
      <div className="mt-6 rounded-2xl bg-white/5 p-5">
        <p className="font-semibold">{t.emailTitle}</p>
        {state === "done" ? <p className="mt-2 text-sm text-brand-500">{sent ? t.emailThanksSent : t.emailThanks}</p> : (
          <form onSubmit={submit} className="mt-3 flex flex-col gap-3 sm:flex-row">
            <input type="email" required placeholder={t.emailPlaceholder} value={email} onChange={(e) => setEmail(e.target.value)} className="input bg-white text-ink sm:max-w-xs" />
            <button className="btn-primary" disabled={state === "sending"}>{state === "sending" ? t.sending : t.emailBtn}</button>
          </form>
        )}
        {state !== "done" && <p className="mt-2 text-xs text-slate-400">{t.emailPrivacy} <a href={t.privacyPath} className="underline">{t.privacy}</a>.</p>}
        {state === "error" && <p className="mt-2 text-sm text-red-300">{t.emailError}</p>}
      </div>
    </section>
  );
}
