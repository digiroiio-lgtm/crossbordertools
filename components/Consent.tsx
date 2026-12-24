"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

declare global { interface Window { gtag?: (...a: unknown[]) => void } }
const KEY = "ygt-consent";
const OPEN = "ygt:consent-open";
type Choice = "granted" | "denied";

const T = {
  en: { text: "We'd like to use analytics cookies (Google Analytics) to see which pages help people. No analytics cookies are set unless you accept.", more: "Cookie policy", href: "/cookies", yes: "Accept", no: "Reject", settings: "Cookie settings" },
  es: { text: "Nos gustaría usar cookies de analítica (Google Analytics) para ver qué páginas ayudan a la gente. No se instala ninguna cookie de analítica si no aceptas.", more: "Política de cookies", href: "/es/cookies", yes: "Aceptar", no: "Rechazar", settings: "Configuración de cookies" },
  de: { text: "Wir möchten Analyse-Cookies (Google Analytics) nutzen, um zu sehen, welche Seiten helfen. Ohne Ihre Zustimmung werden keine Analyse-Cookies gesetzt.", more: "Cookie-Hinweise", href: "/de/cookies", yes: "Akzeptieren", no: "Ablehnen", settings: "Cookie-Einstellungen" },
} as const;

export function Consent({ locale = "en" }: { locale?: "en" | "de" | "es" }) {
  const t = T[locale];
  const [choice, setChoice] = useState<Choice | null | undefined>(undefined);
  useEffect(() => {
    const v = localStorage.getItem(KEY);
    setChoice(v === "granted" || v === "denied" ? v : null);
    const open = () => setChoice(null);
    window.addEventListener(OPEN, open);
    return () => window.removeEventListener(OPEN, open);
  }, []);
  const save = (c: Choice) => {
    const had = localStorage.getItem(KEY) === "granted";
    localStorage.setItem(KEY, c);
    setChoice(c);
    window.gtag?.("consent", "update", { analytics_storage: c });
    // Withdrawing consent: reload so tags restart in the denied state.
    if (had && c === "denied") window.location.reload();
  };

  return (
    <>
      {choice === null && (
        <div role="dialog" aria-label={t.settings} className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-2xl sm:bottom-5">
          <p>{t.text} <Link href={t.href} className="font-semibold text-brand-700 underline">{t.more}</Link></p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => save("denied")} className="flex-1 rounded-xl border border-slate-300 px-4 py-2 font-semibold text-ink hover:bg-slate-50">{t.no}</button>
            <button type="button" onClick={() => save("granted")} className="flex-1 rounded-xl bg-ink px-4 py-2 font-semibold text-white hover:bg-navy-800">{t.yes}</button>
          </div>
        </div>
      )}
    </>
  );
}

/** Reopens the consent box so the visitor can change their choice. */
export function ConsentSettingsButton({ locale = "en", className }: { locale?: "en" | "de" | "es"; className?: string }) {
  return <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN))} className={className}>{T[locale].settings}</button>;
}
