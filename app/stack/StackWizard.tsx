"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { businessTypes, needs, origins, targets } from "@/data/stack-options";
import type { BusinessType, NeedId, Region } from "@/data/types";
import { recommendStack } from "@/lib/recommend";

const STEPS = ["Where are you based?", "Where do you want to grow?", "What type of business do you run?", "What do you need?"];

export function StackWizard() {
  const sp = useSearchParams();
  const preNeeds = (sp.get("needs")?.split(",").filter((n) => needs.some((x) => x.id === n)) ?? []) as NeedId[];
  const [origin, setOrigin] = useState<Region | null>((sp.get("origin") as Region) ?? null);
  const [target, setTarget] = useState<Region | null>((sp.get("target") as Region) ?? null);
  const [type, setType] = useState<BusinessType | null>((sp.get("type") as BusinessType) ?? null);
  const [selected, setSelected] = useState<NeedId[]>(preNeeds);
  const prefilled = !!(origin && target && type && preNeeds.length);
  const [step, setStep] = useState(prefilled ? 4 : 0);

  const stack = useMemo(
    () => (origin && target && type && selected.length ? recommendStack({ origin, target, businessType: type, needs: selected }) : []),
    [origin, target, type, selected],
  );

  const pick = <T,>(set: (v: T) => void, v: T) => { set(v); setStep((s) => s + 1); };
  const toggle = (n: NeedId) => setSelected((s) => (s.includes(n) ? s.filter((x) => x !== n) : [...s, n]));
  const chip = (active: boolean) => `chip ${active ? "border-brand-600 bg-brand-50 text-brand-700" : "border-slate-200 hover:border-slate-400"}`;

  if (step === 4) return <Results stack={stack} summary={{ origin, target, type, selected }} onRestart={() => setStep(0)} />;

  return (
    <div className="mx-auto max-w-2xl">
      <p className="text-sm font-semibold text-brand-700">Step {step + 1} of 4</p>
      <div className="mt-2 h-1.5 rounded-full bg-slate-100"><div className="h-1.5 rounded-full bg-brand-600 transition-all" style={{ width: `${((step + 1) / 4) * 100}%` }} /></div>
      <h1 className="mt-8 text-3xl font-extrabold">{STEPS[step]}</h1>
      <div className="mt-8 flex flex-wrap gap-3">
        {step === 0 && origins.map((o) => <button key={o.id} className={chip(origin === o.id)} onClick={() => pick(setOrigin, o.id)}>{o.flag} {o.label}</button>)}
        {step === 1 && targets.map((o) => <button key={o.id} className={chip(target === o.id)} onClick={() => pick(setTarget, o.id)}>{o.flag} {o.label}</button>)}
        {step === 2 && businessTypes.map((o) => <button key={o.id} className={chip(type === o.id)} onClick={() => pick(setType, o.id)}>{o.label}</button>)}
        {step === 3 && needs.map((o) => <button key={o.id} className={chip(selected.includes(o.id))} onClick={() => toggle(o.id)} aria-pressed={selected.includes(o.id)}>{selected.includes(o.id) ? "✓ " : ""}{o.label}</button>)}
      </div>
      <div className="mt-10 flex justify-between">
        <button className="btn-secondary" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>← Back</button>
        {step === 3 && <button className="btn-primary disabled:opacity-40" disabled={!selected.length} onClick={() => setStep(4)}>Show my growth stack →</button>}
      </div>
    </div>
  );
}

function Results({ stack, summary, onRestart }: { stack: ReturnType<typeof recommendStack>; summary: Record<string, unknown>; onRestart: () => void }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const label = (list: { id: string; label: string }[], id: unknown) => list.find((x) => x.id === id)?.label;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    const res = await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email, stack: summary }) });
    setState(res.ok ? "done" : "error");
  }

  return (
    <div>
      <p className="text-sm font-semibold text-brand-700">Your personalised growth stack</p>
      <h1 className="mt-2 text-3xl font-extrabold">
        {label(businessTypes, summary.type)} · {label(origins, summary.origin)} → {label(targets, summary.target)}
      </h1>
      <button onClick={onRestart} className="mt-2 text-sm text-slate-500 underline">Change answers</button>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-10">
          {stack.length === 0 && <p className="text-slate-600">No exact match yet — <Link href="/tools" className="underline">browse all tools</Link>.</p>}
          {stack.map((g) => (
            <section key={g.need}>
              <h2 className="text-xl font-bold">{g.categoryName}</h2>
              <div className="mt-4 grid gap-3">
                {g.tools.map((t, i) => (
                  <div key={t.slug} className="card flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold">{t.name} {i === 0 && <span className="ml-2 rounded-full bg-brand-100 px-2 py-0.5 text-xs text-brand-700">Top pick</span>}</p>
                      <p className="text-sm text-slate-600">{t.tagline}</p>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <Link href={`/tools/${t.slug}`} className="btn-secondary !py-2">Details</Link>
                      <a href={`/go/${t.slug}?src=stack`} target="_blank" rel="sponsored nofollow noopener" className="btn-primary !py-2">Visit</a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
        <aside className="h-fit rounded-2xl bg-ink p-6 text-white lg:sticky lg:top-24">
          <h2 className="text-lg font-bold">Get my free growth stack</h2>
          <p className="mt-2 text-sm text-slate-300">We&apos;ll email you this list plus a step-by-step expansion checklist.</p>
          {state === "done" ? (
            <p className="mt-4 rounded-xl bg-brand-600 p-3 text-sm">Thanks! Check your inbox.</p>
          ) : (
            <form onSubmit={submit} className="mt-4 space-y-3">
              <input type="email" required placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} className="input bg-white text-ink" />
              <button className="btn-primary w-full" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Email me my stack"}</button>
              {state === "error" && <p className="text-sm text-red-300">Something went wrong. Please check your email and try again.</p>}
            </form>
          )}
          <p className="mt-4 text-xs text-slate-400">Some links are affiliate links. <Link href="/disclosure" className="underline">Disclosure</Link>.</p>
        </aside>
      </div>
    </div>
  );
}
