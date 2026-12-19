"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowDown, ArrowLeftRight, Calculator, CircleCheck, Contact, FileSignature, Gauge, Globe, Handshake, Headset, Landmark,
  ListChecks, Megaphone, MessageSquareText, Package, ShoppingBag, Sparkles, Target, UsersRound, type LucideIcon,
} from "lucide-react";
import { ToolLogo } from "@/components/ToolLogo";

const ICONS: Record<string, LucideIcon> = {
  formation: FileSignature, banking: Landmark, payments: ArrowLeftRight, accounting: Calculator, hiring: UsersRound,
  logistics: Package, leads: Target, crm: Contact, marketing: Megaphone, ai: Sparkles, support: Headset,
  ecommerce: ShoppingBag, website: Globe, productivity: ListChecks,
  describe: MessageSquareText, answer: ListChecks, score: Gauge, start: Handshake,
};

export interface ShowcaseItem {
  title: string;
  summary: string;
  icon: string;
  optional?: boolean;
  /** In-page link to the full step section. */
  anchor?: string;
  photo: { src: string; alt: string };
  status: string;
  /** Real matcher output only: price and country fit are present only when verified. */
  pick?: { slug: string; name: string; score: number; label?: string; price?: string; checked?: string; fit?: string };
  /** A short quote card (e.g. an example search) when the step has no tool. */
  quote?: { label: string; text: string };
}

const T = {
  en: { pick: "Our pick", optional: "Optional", none: "No tool needed for this step", details: "Step details", checked: "checked", score: "Tool Match Score" },
  de: { pick: "Unsere Wahl", optional: "Optional", none: "Für diesen Schritt kein Tool nötig", details: "Details zum Schritt", checked: "geprüft", score: "Tool Match Score" },
} as const;

const STEP_MS = 6000;
const RING_R = 17, RING_C = 2 * Math.PI * RING_R;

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

export function StepShowcase({ id, heading, intro, items, locale = "en" }: { id: string; heading: string; intro?: string; items: ShowcaseItem[]; locale?: "en" | "de" }) {
  const t = T[locale];
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hover, setHover] = useState(false);
  const [seen, setSeen] = useState(false);
  const auto = !reduced && !stopped;
  const cur = items[active];
  const photos = [...new Map(items.map((s) => [s.photo.src, s.photo])).values()];

  // Only start advancing once the block is on screen, so visitors don't land mid-way.
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el || seen) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [id, seen]);

  const pick = (i: number) => { setActive(i); setStopped(true); };

  return (
    <section id={id} aria-labelledby={`${id}-h`} className="rounded-3xl bg-navy-950 p-3 text-white sm:p-4 lg:p-5" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:grid-rows-[auto_1fr] lg:gap-x-6 lg:gap-y-0">
        <div className="px-1 pt-1 sm:px-2 lg:col-start-1 lg:row-start-1 lg:pt-3">
          <h2 id={`${id}-h`} className="text-2xl font-extrabold sm:text-[1.7rem]">{heading}</h2>
          {intro && <p className="mt-1.5 text-sm text-white/70">{intro}</p>}
        </div>

        {/* Photo with status pill and info card */}
        <div className="relative min-h-[18rem] overflow-hidden rounded-2xl bg-navy-900 sm:min-h-[22rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:min-h-[30rem]">
          {photos.map((p, i) => (
            <Image
              key={p.src} src={p.src} alt={p.src === cur.photo.src ? p.alt : ""} aria-hidden={p.src !== cur.photo.src} fill
              sizes="(min-width: 1024px) 560px, 100vw" loading={i === 0 ? "eager" : "lazy"}
              className={`object-cover transition-opacity duration-700 ${p.src === cur.photo.src ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" />

          <p key={`s-${active}`} className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-ink shadow-lg motion-safe:animate-[fadeUp_.5s_ease-out] sm:left-4 sm:top-4">
            <CircleCheck aria-hidden className="h-4 w-4 text-lime-500" strokeWidth={2.5} />{cur.status}
          </p>

          <div key={`c-${active}`} className="absolute inset-x-3 bottom-3 rounded-2xl bg-white p-3 text-ink shadow-xl motion-safe:animate-[fadeUp_.5s_ease-out] sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-[19rem] sm:p-4">
            {cur.pick ? (
              <>
                <div className="flex items-center gap-3">
                  <ToolLogo slug={cur.pick.slug} name={cur.pick.name} size={36} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.7rem] font-bold uppercase tracking-wide text-slate-500">{t.pick}</p>
                    <p className="truncate font-bold leading-tight">{cur.pick.name}</p>
                  </div>
                  <div className="relative h-11 w-11 shrink-0" role="img" aria-label={`${t.score}: ${cur.pick.score}/100`}>
                    <svg viewBox="0 0 44 44" className="h-11 w-11 -rotate-90">
                      <circle cx="22" cy="22" r={RING_R} fill="none" stroke="#e2e8f0" strokeWidth="5" />
                      <circle cx="22" cy="22" r={RING_R} fill="none" stroke="#9fff0e" strokeWidth="5" strokeLinecap="round" strokeDasharray={RING_C} strokeDashoffset={RING_C * (1 - cur.pick.score / 100)} className="transition-[stroke-dashoffset] duration-700" />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-[0.8rem] font-extrabold">{cur.pick.score}</span>
                  </div>
                </div>
                {(cur.pick.fit || cur.pick.label || cur.pick.price) && (
                  <ul className={`mt-2.5 space-y-1 border-t border-slate-100 pt-2.5 text-[0.8rem] leading-snug text-slate-600 ${cur.pick.fit || cur.pick.label ? "" : "max-sm:hidden"}`}>
                    {cur.pick.label && <li className="font-semibold text-ink">{cur.pick.label}</li>}
                    {cur.pick.price && <li className="hidden sm:list-item"><span className="font-semibold text-ink">{cur.pick.price}</span>{cur.pick.checked && <span className="text-slate-500"> · {t.checked} {cur.pick.checked}</span>}</li>}
                    {cur.pick.fit && <li className="flex items-center gap-1"><CircleCheck aria-hidden className="h-3.5 w-3.5 shrink-0 text-green-600" />{cur.pick.fit}</li>}
                  </ul>
                )}
              </>
            ) : cur.quote ? (
              <>
                <p className="text-[0.7rem] font-bold uppercase tracking-wide text-slate-500">{cur.quote.label}</p>
                <p className="mt-1 text-sm font-semibold leading-snug">“{cur.quote.text}”</p>
              </>
            ) : (
              <p className="text-sm font-semibold">{t.none}</p>
            )}
          </div>
        </div>

        {/* Steps */}
        <div className="px-1 pb-1 sm:px-2 lg:col-start-1 lg:row-start-2 lg:pb-3">
          <ol className="space-y-2 lg:mt-4">
            {items.map((s, i) => {
              const open = i === active;
              return (
                <li key={i} className={`rounded-2xl transition-colors ${open ? "bg-white/[0.07] ring-1 ring-white/10" : "hover:bg-white/[0.04]"}`}>
                  <button
                    type="button" onClick={() => pick(i)} aria-expanded={open} aria-controls={`${id}-p${i}`}
                    className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime-300"
                  >
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-extrabold ${open ? "border-lime-300 bg-lime-300 text-navy-950" : "border-lime-300/60 text-lime-300"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={`min-w-0 flex-1 font-bold leading-snug ${open ? "text-white" : "text-white/80"}`}>{s.title}</span>
                    {s.optional && <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide text-white/70">{t.optional}</span>}
                  </button>
                  <div id={`${id}-p${i}`} className={`grid transition-[grid-template-rows] duration-500 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <div className="px-3 pb-3 sm:pl-14">
                        <div className="flex gap-3">
                          <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime-300 text-navy-950 sm:flex">
                            {(() => { const I = ICONS[s.icon] ?? ListChecks; return <I aria-hidden className="h-5 w-5" strokeWidth={2} />; })()}
                          </span>
                          <p className="text-sm leading-relaxed text-white/75">{s.summary}</p>
                        </div>
                        <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                          {s.pick && <span className="rounded-full bg-lime-300/15 px-2.5 py-1 font-semibold text-lime-300">{t.pick}: {s.pick.name}</span>}
                          {s.anchor && <a href={`#${s.anchor}`} tabIndex={open ? 0 : -1} className="inline-flex items-center gap-1 font-semibold text-white/80 underline-offset-2 hover:text-white hover:underline">{t.details}<ArrowDown aria-hidden className="h-3.5 w-3.5" /></a>}
                        </div>
                        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10" aria-hidden>
                          {open && (
                            <div
                              key={`${active}-${auto && seen}`}
                              className="h-full rounded-full bg-lime-300"
                              style={auto && seen
                                ? { width: "0%", animation: `stepFill ${STEP_MS}ms linear forwards`, animationPlayState: hover ? "paused" : "running" }
                                : { width: "100%" }}
                              onAnimationEnd={() => setActive((x) => (x + 1) % items.length)}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
