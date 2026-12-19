import type { Metadata } from "next";
import { Suspense } from "react";
import { StackWizard } from "@/app/(en)/stack/StackWizard";

export const metadata: Metadata = {
  title: "Ihren Business-Tool-Stack in 4 Schritten finden",
  description: "Beantworten Sie 4 kurze Fragen zu Unternehmen und Märkten und erhalten Sie einen bewerteten, persönlichen Tool-Stack für Start und Wachstum. Kostenlos.",
  alternates: { canonical: "/de/tool-stack", languages: { en: "/stack", de: "/de/tool-stack", "x-default": "/stack" } },
};

export default function ToolStackPage() {
  return (
    <div className="container-page py-12">
      <h1 className="mx-auto mb-8 max-w-2xl text-sm font-semibold uppercase tracking-widest text-slate-500">Ihren Business-Tool-Stack finden</h1>
      <Suspense><StackWizard locale="de" /></Suspense>
    </div>
  );
}
