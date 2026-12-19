"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { POPULAR_DE, UI, type Locale } from "@/lib/match/ui";

export const POPULAR = [
  "Build a website with AI", "Email marketing for my store", "Open a business bank account", "Hire employees abroad",
  "Find B2B customers", "Rank on Google (SEO)", "Schedule social media posts", "Accounting and invoicing",
  "Start a US company", "AI assistant for my inbox",
];


/** Window event other components can listen to for the live (debounced) text of a search box. */
export const TYPING_EVENT = "ygt:typing";

export function SearchBox({ initial = "", compact = false, onDark = false, showPopular = true, broadcast = false, locale = "en" }: { initial?: string; compact?: boolean; onDark?: boolean; showPopular?: boolean; broadcast?: boolean; locale?: Locale }) {
  const t = UI[locale];
  const popular = locale === "de" ? POPULAR_DE : POPULAR;
  const [q, setQ] = useState(initial);
  const router = useRouter();
  useEffect(() => {
    if (!broadcast) return;
    const id = setTimeout(() => window.dispatchEvent(new CustomEvent(TYPING_EVENT, { detail: q })), 400);
    return () => clearTimeout(id);
  }, [q, broadcast]);
  const go = (text: string) => { if (text.trim().length > 1) router.push(`${t.findPath}?q=${encodeURIComponent(text.trim())}`); };

  return (
    <div className="w-full">
      <form onSubmit={(e) => { e.preventDefault(); go(q); }} className="rounded-3xl border border-slate-200 bg-white p-3 shadow-xl shadow-navy-950/10 focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-100">
        <label htmlFor="need" className="sr-only">{t.ask}</label>
        <div className="flex items-start gap-3 px-2 pt-1">
          <Search aria-hidden className="mt-1 h-5 w-5 shrink-0 text-brand-400" strokeWidth={2} />
          <textarea
            id="need" value={q} onChange={(e) => setQ(e.target.value)} rows={compact ? 1 : 3}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); go(q); } }}
            placeholder={compact ? t.describe : `${t.ask}\n${t.eg} ${t.example}`}
            className="w-full resize-none bg-transparent text-base text-ink placeholder:text-slate-400 focus:outline-none"
          />
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 px-2">
          <span className="hidden text-xs text-slate-400 sm:inline">{t.ownWords}</span>
          <button className="btn-primary ml-auto" disabled={q.trim().length < 2}>{t.findBtn}</button>
        </div>
      </form>
      {!compact && showPopular && (
        <div className="mt-5">
          <p className={`text-xs font-semibold uppercase tracking-wider ${onDark ? "text-slate-300" : "text-slate-500"}`}>{t.popular}</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {popular.map((p) => (
              <button key={p} onClick={() => go(p)} className={onDark ? "rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm text-white transition hover:border-lime-400 hover:bg-white/15" : "rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 transition hover:border-brand-400 hover:text-brand-700"}>{p}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
