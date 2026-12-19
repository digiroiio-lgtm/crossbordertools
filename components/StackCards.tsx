"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, Check, Flag, Landmark, Rocket, ShoppingBag, Target, UsersRound } from "lucide-react";
import type { StackIcon } from "@/data/stacks";
import type { StackCard } from "@/lib/stacks";
import { ToolLogo } from "@/components/ToolLogo";
import { trackEvent } from "@/lib/track";

const ICONS: Record<StackIcon, typeof Rocket> = { llc: Rocket, hiring: UsersRound, banking: Landmark, store: ShoppingBag, b2b: Target, uk: Flag };

const UI = {
  en: {
    meta: (steps: number, tools: number) => `${steps} steps · ${tools} tools compared`,
    personalise: "Personalise this stack",
    more: "More stacks",
    all: "Explore all stacks",
    trust: ["Free to explore", "Country-aware recommendations", "Commission-independent rankings"],
  },
  de: {
    meta: (steps: number, tools: number) => `${steps} Schritte · ${tools} Tools verglichen`,
    personalise: "Stack personalisieren",
    more: "Weitere Stacks",
    all: "Alle Stacks ansehen",
    trust: ["Kostenlos nutzbar", "Empfehlungen je nach Land", "Ranking unabhängig von Provisionen"],
  },
};

export interface ExtraLink { id: string; label: string; href: string }

/** Homepage stack cards: whole card links to the stack page; a second link opens the finder pre-filled. */
export function StackCards({ cards, extra, allHref, locale }: { cards: StackCard[]; extra: ExtraLink[]; allHref: string; locale: "en" | "de" }) {
  const t = UI[locale];
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      trackEvent("stack_impression", { stack_ids: cards.map((c) => c.id).join(","), locale });
      io.disconnect();
    }, { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, [cards, locale]);

  return (
    <div ref={ref}>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c, i) => {
          const Icon = ICONS[c.icon];
          const extraTools = Math.max(0, c.toolCount - c.logos.slice(0, 3).length);
          return (
            <li key={c.id} className="card group relative flex flex-col transition hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-md">
              <div className="flex items-center gap-3">
                <span className="icon-tile"><Icon aria-hidden className="h-5 w-5" strokeWidth={1.75} /></span>
                <h3 className="font-bold leading-snug">
                  <Link href={c.href} className="after:absolute after:inset-0 after:rounded-2xl focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-brand-500"
                    onClick={() => trackEvent("stack_card_click", { stack_id: c.id, stack_position: i + 1, locale, cta_placement: "card" })}>
                    {c.title}
                  </Link>
                </h3>
              </div>
              <p className="mt-2 text-sm text-slate-600">{c.text}</p>
              <div className="mt-4 flex items-center gap-1.5" aria-hidden>
                {c.logos.slice(0, 3).map((l) => <ToolLogo key={l.slug} slug={l.slug} name={l.name} size={32} />)}
                {extraTools > 0 && <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">+{extraTools}</span>}
              </div>
              <p className="mt-3 text-xs text-slate-500">{t.meta(c.steps, c.toolCount)}</p>
              <div className="mt-auto flex flex-col items-start gap-2 pt-4">
                <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-600">{c.cta} <ArrowRight aria-hidden className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
                <Link href={c.personaliseHref} className="relative z-10 text-xs font-semibold text-slate-600 underline decoration-slate-300 underline-offset-2 hover:text-brand-700"
                  onClick={() => trackEvent("stack_personalisation_start", { stack_id: c.id, stack_position: i + 1, locale, cta_placement: "card" })}>
                  {t.personalise} →
                </Link>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold text-slate-500">{t.more}:</span>
        {extra.map((x) => (
          <Link key={x.id} href={x.href} className="font-semibold text-brand-700 hover:underline"
            onClick={() => trackEvent("stack_card_click", { stack_id: x.id, locale, cta_placement: "more_row" })}>{x.label}</Link>
        ))}
        <Link href={allHref} className="ml-auto inline-flex items-center gap-1 font-bold text-brand-600"
          onClick={() => trackEvent("stack_explore_all_click", { locale })}>{t.all} <ArrowRight aria-hidden className="h-4 w-4" /></Link>
      </div>

      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
        {t.trust.map((x) => <li key={x} className="inline-flex items-center gap-1.5"><Check aria-hidden className="h-4 w-4 text-lime-500" strokeWidth={2.5} />{x}</li>)}
      </ul>
    </div>
  );
}
