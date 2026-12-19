"use client";

import { useState } from "react";
import { getCalculator } from "@/lib/calculators";
import { calculatorDeByEn } from "@/lib/calculators-de";

export function Calculator({ slug, locale = "en" }: { slug: string; locale?: "en" | "de" }) {
  const def = getCalculator(slug)!;
  const de = locale === "de" ? calculatorDeByEn(slug) : undefined;
  const label = (f: { key: string; label: string }) => de?.fields[f.key]?.label ?? f.label;
  const suffix = (f: { key: string; suffix?: string }) => (de ? de.fields[f.key]?.suffix : f.suffix);
  const line = (l: string) => de?.lines[l] ?? l;
  const [v, setV] = useState<Record<string, number>>(Object.fromEntries(def.fields.map((f) => [f.key, f.default])));
  const { lines, total } = def.compute(v);
  const num = (n: number) => n.toLocaleString(de ? "de-DE" : "en-GB", { maximumFractionDigits: n < 100 ? 2 : 0 });
  const fmt = (n: number) => (de ? `${num(n)} ${def.currency}` : `${def.currency}${num(n)}`);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        {def.fields.map((f) => (
          <label key={f.key} className="block">
            <span className="text-sm font-medium">{label(f)}{suffix(f) && <span className="text-slate-500"> ({suffix(f)!.startsWith("%") ? suffix(f) : `${def.currency} ${suffix(f)}`})</span>}</span>
            <input type="number" min={0} step={f.step ?? 1} value={Number.isFinite(v[f.key]) ? v[f.key] : ""} onChange={(e) => setV({ ...v, [f.key]: e.target.valueAsNumber || 0 })} className="input mt-1" />
          </label>
        ))}
      </div>
      <div className="h-fit rounded-2xl bg-brand-50 p-6">
        <p className="text-sm text-brand-700">{line(total.label)}</p>
        <p className="mt-1 text-4xl font-extrabold" aria-live="polite">{fmt(total.value)}</p>
        <dl className="mt-6 space-y-2 text-sm">
          {lines.map((l) => (
            <div key={l.label} className="flex justify-between border-b border-brand-100 pb-2"><dt className="text-slate-600">{line(l.label)}</dt><dd className="font-semibold">{fmt(l.value)}</dd></div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-slate-500">{de?.note ?? def.note}</p>
      </div>
    </div>
  );
}
