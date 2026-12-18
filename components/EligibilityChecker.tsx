"use client";
import { useState } from "react";
import Link from "next/link";
import type { EligibilityRow, Status } from "@/lib/eligibility";

type Data = Record<string, { label: string; phrase?: string; rows: EligibilityRow[] }>;
const TONE: Record<Status, string> = { accepts: "border-emerald-200 bg-emerald-50", "not-accepted": "border-rose-200 bg-rose-50", unverified: "border-slate-200 bg-slate-50" };
const TEXT = {
  en: {
    question: "Where is your company registered?", visit: "Visit →", toolBase: "/tools/",
    groups: { accepts: (c: string) => `Accept companies registered in ${c}`, "not-accepted": (c: string) => `Don't accept companies registered in ${c}`, unverified: () => "Not confirmed for your country yet: check before applying" },
  },
  de: {
    question: "Wo ist Ihr Unternehmen registriert?", visit: "Besuchen →", toolBase: "/tools/",
    groups: { accepts: (c: string) => `Nehmen Unternehmen ${c} an`, "not-accepted": (c: string) => `Nehmen keine Unternehmen ${c} an`, unverified: () => "Für Ihr Land noch nicht bestätigt: vor der Anmeldung prüfen" },
  },
};
const ORDER: Status[] = ["accepts", "not-accepted", "unverified"];

export function EligibilityChecker({ data, locale = "en", initial = "TR", source = "calc-eligibility" }: { data: Data; locale?: "en" | "de"; initial?: string; source?: string }) {
  const t = TEXT[locale];
  const [country, setCountry] = useState(initial);
  const { label, phrase, rows } = data[country];
  return (
    <div>
      <label className="text-sm font-semibold" htmlFor="country">{t.question}</label>
      <div className="mt-2 flex flex-wrap gap-2" id="country" role="radiogroup">
        {Object.entries(data).map(([k, v]) => (
          <button key={k} role="radio" aria-checked={k === country} onClick={() => setCountry(k)}
            className={`chip ${k === country ? "border-brand-600 bg-brand-50 text-brand-700" : "border-slate-200 hover:border-slate-400"}`}>{v.label}</button>
        ))}
      </div>
      <div className="mt-8 space-y-6">
        {ORDER.map((status) => {
          const list = rows.filter((r) => r.status === status);
          if (!list.length) return null;
          return (
            <section key={status} className={`rounded-2xl border p-4 sm:p-5 ${TONE[status]}`}>
              <h2 className="text-lg font-bold">{t.groups[status](phrase ?? label)} <span className="text-slate-500">({list.length})</span></h2>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {list.map((r) => (
                  <li key={r.slug} className="rounded-xl bg-white p-3 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <Link href={`${t.toolBase}${r.slug}`} className="font-semibold hover:underline">{r.name}</Link>
                      {status !== "not-accepted" && (
                        <a href={`/go/${r.slug}?src=${source}`} rel="sponsored nofollow noopener" target="_blank" className="shrink-0 text-sm font-semibold text-brand-700 underline">{t.visit}</a>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{r.jobs.join(" · ")}</p>
                    {r.price && status !== "not-accepted" && <p className="mt-1 text-xs text-slate-600">{r.price}</p>}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
