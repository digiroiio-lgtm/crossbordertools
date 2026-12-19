"use client";

import { useEffect, useRef, useState } from "react";
import type { Preview, PreviewRowKey } from "@/lib/match/preview";
import { TYPING_EVENT } from "@/components/match/SearchBox";
import type { Scenario } from "@/lib/home-scenarios";


const T = {
  en: {
    title: "Tool Match Score", yours: "Based on what you typed", commission: "0% Commission Influence",
    rows: { core: "Your core need", budget: "Your budget", market: "Your country & market", features: "Features you need", size: "Your team size", other: "Integrations, setup, scale, support" },
    full: "Press Find My Tools for your full results.", show: (n: number) => `Show example ${n}`,
  },
  de: {
    title: "Tool Match Score", yours: "Auf Basis Ihrer Eingabe", commission: "0 % Provisionseinfluss",
    rows: { core: "Ihr Kernbedarf", budget: "Ihr Budget", market: "Ihr Land & Markt", features: "Benötigte Funktionen", size: "Ihre Teamgröße", other: "Integrationen, Support u. a." },
    full: "Mit „Tools finden“ sehen Sie alle Ergebnisse.", show: (n: number) => `Beispiel ${n} anzeigen`,
  },
} as const;

const ORDER: PreviewRowKey[] = ["core", "budget", "market", "features", "size", "other"];
const ROTATE_MS = 5000;
const R = 42, C = 2 * Math.PI * R;

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(m.matches);
    const on = () => setReduced(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** Counts up to `to` each time it changes (instant when motion is reduced). */
function useCount(to: number, reduced: boolean) {
  const [n, setN] = useState(to);
  const from = useRef(to);
  useEffect(() => {
    if (reduced) { setN(to); from.current = to; return; }
    const start = performance.now(), a = Math.min(from.current, to - 25);
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / 900), e = 1 - (1 - p) ** 3;
      setN(Math.round(a + (to - a) * e));
      if (p < 1) raf = requestAnimationFrame(step); else from.current = to;
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, reduced]);
  return n;
}

function ToolLogo({ slug, name }: { slug: string; name: string }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [slug]);
  if (failed) {
    return <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-lg font-extrabold text-brand-700 ring-1 ring-brand-100">{name.charAt(0)}</span>;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/logos/${slug}.webp`} alt="" width={40} height={40} onError={() => setFailed(true)} className="h-10 w-10 shrink-0 rounded-xl bg-white object-contain p-1.5 ring-1 ring-slate-200" />;
}

export function MatchScoreCard({ scenarios, locale = "en" }: { scenarios: Scenario[]; locale?: "en" | "de" }) {
  const t = T[locale];
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [mine, setMine] = useState<Preview | null>(null);

  // Rotate the examples unless the visitor is hovering, typing, or prefers less motion.
  useEffect(() => {
    if (reduced || paused || mine) return;
    const id = setInterval(() => setI((x) => (x + 1) % scenarios.length), ROTATE_MS);
    return () => clearInterval(id);
  }, [reduced, paused, mine, scenarios.length]);

  // Personalise from the homepage search box.
  useEffect(() => {
    let ctrl: AbortController | undefined;
    const on = (e: Event) => {
      const q = String((e as CustomEvent).detail ?? "").trim();
      ctrl?.abort();
      if (q.length < 8) return setMine(null);
      ctrl = new AbortController();
      fetch(`/api/match/preview?locale=${locale}&q=${encodeURIComponent(q)}`, { signal: ctrl.signal })
        .then((r) => r.json()).then((d) => setMine(d.match ?? null)).catch(() => {});
    };
    window.addEventListener(TYPING_EVENT, on);
    return () => { window.removeEventListener(TYPING_EVENT, on); ctrl?.abort(); };
  }, [locale]);

  const p = mine ?? scenarios[i].preview;
  const caption = mine ? t.yours : scenarios[i].text;
  const shown = useCount(p.total, reduced);
  const anim = reduced ? "" : "transition-all duration-700 ease-out";

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="rounded-2xl bg-white/95 p-4 text-ink shadow-xl shadow-navy-950/20 backdrop-blur sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="whitespace-nowrap text-xs font-bold uppercase tracking-wider text-brand-700">{t.title}</p>
        <span className="whitespace-nowrap rounded-full bg-lime-300 px-2.5 py-1 text-[11px] font-extrabold text-navy-950">{t.commission}</span>
      </div>

      <div className="mt-4 flex items-center gap-4" aria-live="polite">
        <div className="relative h-24 w-24 shrink-0">
          <svg viewBox="0 0 100 100" className="h-24 w-24 -rotate-90" aria-hidden>
            <circle cx="50" cy="50" r={R} fill="none" stroke="#eef2f7" strokeWidth="9" />
            <circle cx="50" cy="50" r={R} fill="none" stroke="#9fff0e" strokeWidth="9" strokeLinecap="round"
              strokeDasharray={C} strokeDashoffset={C * (1 - p.total / 100)} className={reduced ? "" : "transition-[stroke-dashoffset] duration-[900ms] ease-out"} />
          </svg>
          <p className="absolute inset-0 flex flex-col items-center justify-center leading-none">
            <span className="text-3xl font-extrabold tabular-nums">{shown}</span>
            <span className="mt-0.5 text-[11px] font-semibold text-slate-400">/100</span>
          </p>
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <ToolLogo slug={p.slug} name={p.name} />
            <p className="truncate text-lg font-extrabold leading-tight">{p.name}</p>
          </div>
          <p className="mt-1.5 text-xs font-bold text-green-700">{p.label}</p>
          <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">{caption}</p>
        </div>
      </div>

      <ul className="mt-4 space-y-1.5 text-xs sm:text-[13px]">
        {ORDER.map((k) => {
          const [pts, w] = p.rows[k];
          return (
            <li key={k} className="grid grid-cols-[1fr_auto] items-center gap-x-3">
              <span className="truncate text-slate-600">{t.rows[k]}</span>
              <span className="font-bold tabular-nums">{pts}<span className="font-medium text-slate-400">/{w}</span></span>
              <span className="col-span-2 h-1.5 rounded-full bg-slate-100">
                <span className={`block h-1.5 rounded-full bg-brand-500 ${anim}`} style={{ width: `${(pts / 30) * 100}%` }} />
              </span>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex min-h-5 items-center justify-between gap-3 border-t border-slate-200 pt-3">
        {mine ? <p className="text-xs text-slate-500">{t.full}</p> : (
          <div className="flex gap-1.5">
            {scenarios.map((s, n) => (
              <button key={s.text} type="button" onClick={() => setI(n)} aria-label={t.show(n + 1)} aria-pressed={n === i}
                className={`h-2 rounded-full transition-all ${n === i ? "w-6 bg-lime-500" : "w-2 bg-slate-300 hover:bg-slate-400"}`} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
