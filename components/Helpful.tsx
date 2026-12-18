"use client";
import { useState } from "react";

const T = {
  en: { ask: "Did this help?", yes: "Yes", no: "Not really", thanks: "Thanks, that helps us get better.", what: "What was missing? (optional)", send: "Send", ph: "e.g. my country, a cheaper option…" },
  de: { ask: "War das hilfreich?", yes: "Ja", no: "Nicht wirklich", thanks: "Danke, das hilft uns, besser zu werden.", what: "Was hat gefehlt? (optional)", send: "Senden", ph: "z. B. mein Land, eine günstigere Option…" },
};

/** One-click feedback. Sends only the place, the vote and an optional short note. */
export function Helpful({ place, locale = "en", onDark = false }: { place: string; locale?: "en" | "de"; onDark?: boolean }) {
  const t = T[locale];
  const [state, setState] = useState<"ask" | "why" | "done">("ask");
  const [note, setNote] = useState("");
  const send = (vote: "yes" | "no", n = "") =>
    fetch("/api/feedback", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ place, vote, note: n }), keepalive: true }).catch(() => {});
  const muted = onDark ? "text-slate-300" : "text-slate-500";
  const btn = onDark ? "border-white/20 hover:border-lime-400" : "border-slate-200 hover:border-brand-500";

  if (state === "done") return <p className={`text-sm ${muted}`}>{t.thanks}</p>;
  if (state === "why") return (
    <form className="flex flex-wrap items-center gap-2" onSubmit={(e) => { e.preventDefault(); send("no", note); setState("done"); }}>
      <label className={`w-full text-sm ${muted}`} htmlFor={`why-${place}`}>{t.what}</label>
      <input id={`why-${place}`} value={note} onChange={(e) => setNote(e.target.value)} maxLength={120} placeholder={t.ph}
        className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm text-ink" />
      <button type="submit" className={`rounded-xl border px-3 py-2 text-sm font-semibold ${btn}`}>{t.send}</button>
    </form>
  );
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className={`text-sm ${muted}`}>{t.ask}</span>
      <button type="button" onClick={() => { send("yes"); setState("done"); }} className={`rounded-full border px-3 py-1 text-sm font-semibold ${btn}`}>👍 {t.yes}</button>
      <button type="button" onClick={() => setState("why")} className={`rounded-full border px-3 py-1 text-sm font-semibold ${btn}`}>👎 {t.no}</button>
    </div>
  );
}
