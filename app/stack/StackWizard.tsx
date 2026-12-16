"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { businessTypes, needs, origins, targets } from "@/data/stack-options";
import type { BusinessType, NeedId, Region } from "@/data/types";

const STEPS = ["Where are you based?", "Where do you want to grow?", "What type of business do you run?", "What do you need?"];

/** 4-step alternative to free-text search. Sends structured answers to /find, which uses the same matching engine. */
export function StackWizard() {
  const router = useRouter();
  const [origin, setOrigin] = useState<Region | null>(null);
  const [target, setTarget] = useState<Region | null>(null);
  const [type, setType] = useState<BusinessType | null>(null);
  const [selected, setSelected] = useState<NeedId[]>([]);
  const [step, setStep] = useState(0);

  const pick = <T,>(set: (v: T) => void, v: T) => { set(v); setStep((s) => s + 1); };
  const toggle = (n: NeedId) => setSelected((s) => (s.includes(n) ? s.filter((x) => x !== n) : [...s, n]));
  const chip = (active: boolean) => `chip ${active ? "border-brand-600 bg-brand-50 text-brand-700" : "border-slate-200 hover:border-slate-400"}`;
  const finish = () => router.push(`/find?${new URLSearchParams({ origin: origin ?? "", target: target ?? "", type: type ?? "", needs: selected.join(",") })}`);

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
        <button className="btn-secondary disabled:opacity-40" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>← Back</button>
        {step === 3 && <button className="btn-primary disabled:opacity-40" disabled={!selected.length} onClick={finish}>Show my growth stack →</button>}
      </div>
    </div>
  );
}
