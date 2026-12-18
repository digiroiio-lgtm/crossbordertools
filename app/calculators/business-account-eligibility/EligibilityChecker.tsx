"use client";
import { useState } from "react";
import Link from "next/link";
import type { EligibilityRow, Status } from "@/lib/eligibility";

type Data = Record<string, { label: string; rows: EligibilityRow[] }>;
const GROUPS: { status: Status; title: (c: string) => string; tone: string }[] = [
  { status: "accepts", title: (c) => `Accept companies registered in ${c}`, tone: "border-emerald-200 bg-emerald-50" },
  { status: "not-accepted", title: (c) => `Don't accept companies registered in ${c}`, tone: "border-rose-200 bg-rose-50" },
  { status: "unverified", title: () => "Not confirmed for your country yet: check before applying", tone: "border-slate-200 bg-slate-50" },
];

export function EligibilityChecker({ data }: { data: Data }) {
  const [country, setCountry] = useState("TR");
  const { label, rows } = data[country];
  return (
    <div>
      <label className="text-sm font-semibold" htmlFor="country">Where is your company registered?</label>
      <div className="mt-2 flex flex-wrap gap-2" id="country" role="radiogroup">
        {Object.entries(data).map(([k, v]) => (
          <button key={k} role="radio" aria-checked={k === country} onClick={() => setCountry(k)}
            className={`chip ${k === country ? "border-brand-600 bg-brand-50 text-brand-700" : "border-slate-200 hover:border-slate-400"}`}>{v.label}</button>
        ))}
      </div>
      <div className="mt-8 space-y-6">
        {GROUPS.map((g) => {
          const list = rows.filter((r) => r.status === g.status);
          if (!list.length) return null;
          return (
            <section key={g.status} className={`rounded-2xl border p-4 sm:p-5 ${g.tone}`}>
              <h2 className="text-lg font-bold">{g.title(label)} <span className="text-slate-500">({list.length})</span></h2>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {list.map((r) => (
                  <li key={r.slug} className="rounded-xl bg-white p-3 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <Link href={`/tools/${r.slug}`} className="font-semibold hover:underline">{r.name}</Link>
                      {g.status !== "not-accepted" && (
                        <a href={`/go/${r.slug}?src=calc-eligibility`} rel="sponsored nofollow noopener" target="_blank" className="shrink-0 text-sm font-semibold text-brand-700 underline">Visit →</a>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{r.jobs.join(" · ")}</p>
                    {r.price && g.status !== "not-accepted" && <p className="mt-1 text-xs text-slate-600">{r.price}</p>}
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
