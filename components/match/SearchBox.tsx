"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export const POPULAR = [
  "Start a US company", "Find B2B customers", "Hire internationally", "Automate my marketing",
  "Reduce shipping costs", "Find AI tools", "Accept international payments", "Grow my online store",
];

const EXAMPLE = "I want to start selling my products in the UK from Turkey. I need a warehouse, a payment solution and a way to find new customers.";

export function SearchBox({ initial = "", compact = false }: { initial?: string; compact?: boolean }) {
  const [q, setQ] = useState(initial);
  const router = useRouter();
  const go = (text: string) => { if (text.trim().length > 1) router.push(`/find?q=${encodeURIComponent(text.trim())}`); };

  return (
    <div className="w-full">
      <form onSubmit={(e) => { e.preventDefault(); go(q); }} className="rounded-3xl border border-slate-200 bg-white p-3 shadow-lg shadow-brand-500/5 focus-within:border-brand-500">
        <label htmlFor="need" className="sr-only">What are you trying to achieve?</label>
        <div className="flex items-start gap-3 px-2 pt-1">
          <span aria-hidden className="mt-1 text-xl">🔍</span>
          <textarea
            id="need" value={q} onChange={(e) => setQ(e.target.value)} rows={compact ? 1 : 3}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); go(q); } }}
            placeholder={compact ? "Describe what you need…" : `What are you trying to achieve?\n\ne.g. ${EXAMPLE}`}
            className="w-full resize-none bg-transparent text-base text-ink placeholder:text-slate-400 focus:outline-none"
          />
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 px-2">
          <span className="hidden text-xs text-slate-400 sm:inline">Write in your own words — English or Türkçe.</span>
          <button className="btn-primary ml-auto" disabled={q.trim().length < 2}>Find My Tools →</button>
        </div>
      </form>
      {!compact && (
        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Popular searches</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {POPULAR.map((p) => (
              <button key={p} onClick={() => go(p)} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:border-brand-500 hover:text-brand-700">{p}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
