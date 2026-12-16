"use client";

import { useState } from "react";
import { getCalculator } from "@/lib/calculators";

export function Calculator({ slug }: { slug: string }) {
  const def = getCalculator(slug)!;
  const [v, setV] = useState<Record<string, number>>(Object.fromEntries(def.fields.map((f) => [f.key, f.default])));
  const { lines, total } = def.compute(v);
  const fmt = (n: number) => `${def.currency}${n.toLocaleString("en-GB", { maximumFractionDigits: n < 100 ? 2 : 0 })}`;

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        {def.fields.map((f) => (
          <label key={f.key} className="block">
            <span className="text-sm font-medium">{f.label}{f.suffix && <span className="text-slate-500"> ({f.suffix.startsWith("%") ? f.suffix : `${def.currency} ${f.suffix}`})</span>}</span>
            <input type="number" min={0} step={f.step ?? 1} value={Number.isFinite(v[f.key]) ? v[f.key] : ""} onChange={(e) => setV({ ...v, [f.key]: e.target.valueAsNumber || 0 })} className="input mt-1" />
          </label>
        ))}
      </div>
      <div className="h-fit rounded-2xl bg-brand-50 p-6">
        <p className="text-sm text-brand-700">{total.label}</p>
        <p className="mt-1 text-4xl font-extrabold" aria-live="polite">{fmt(total.value)}</p>
        <dl className="mt-6 space-y-2 text-sm">
          {lines.map((l) => (
            <div key={l.label} className="flex justify-between border-b border-brand-100 pb-2"><dt className="text-slate-600">{l.label}</dt><dd className="font-semibold">{fmt(l.value)}</dd></div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-slate-500">{def.note}</p>
      </div>
    </div>
  );
}
