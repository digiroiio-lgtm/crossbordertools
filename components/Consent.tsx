"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";

/** Google Tag Manager container. It loads only after the visitor accepts analytics cookies. */
export const GTM_ID = "GTM-T5JG37MT";
const KEY = "ygt-consent";
const OPEN = "ygt:consent-open";
type Choice = "granted" | "denied";

const T = {
  en: { text: "We'd like to use analytics cookies (Google Tag Manager) to see which pages help people. Nothing loads unless you accept.", more: "Cookie policy", href: "/cookies", yes: "Accept", no: "Reject", settings: "Cookie settings" },
  de: { text: "Wir möchten Analyse-Cookies (Google Tag Manager) nutzen, um zu sehen, welche Seiten helfen. Ohne Ihre Zustimmung wird nichts geladen.", more: "Cookie-Hinweise", href: "/de/cookies", yes: "Akzeptieren", no: "Ablehnen", settings: "Cookie-Einstellungen" },
} as const;

export function Consent({ locale = "en" }: { locale?: "en" | "de" }) {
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
    // Withdrawing consent: reload so the already-loaded tags stop running.
    if (had && c === "denied") window.location.reload();
  };

  return (
    <>
      {choice === "granted" && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}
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
export function ConsentSettingsButton({ locale = "en", className }: { locale?: "en" | "de"; className?: string }) {
  return <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN))} className={className}>{T[locale].settings}</button>;
}
