import type { Metadata } from "next";
import { FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import Link from "next/link";

const faqs = [
  { q: "Wie funktioniert der Tool-Stack-Finder?", a: "Sie beantworten 4 Fragen: wo Ihr Unternehmen ansässig ist, wo Sie wachsen wollen, welche Art von Unternehmen Sie führen und was Sie brauchen. Ihre Antworten gehen an dieselbe Matching-Engine wie unser Tool-Finder, die jedes Tool für Ihre Situation bewertet." },
  { q: "Wie werden die Tools sortiert?", a: "Jedes Tool erhält einen Tool Match Score von 100 Punkten für Bedarf, Budget, Land, Funktionen und Teamgröße. Tools, die keine Unternehmen aus Ihrem Land annehmen, werden markiert, und Provisionen fließen nie in die Bewertung ein." },
  { q: "Ist das kostenlos?", a: "Ja. Der Tool-Stack-Finder ist kostenlos und braucht kein Konto." },
];
import { seo } from "@/lib/seo/meta";
import { Suspense } from "react";
import { StackWizard } from "@/app/(en)/stack/StackWizard";

export const metadata: Metadata = seo("de", {
  title: "Ihren Business-Tool-Stack in 4 Schritten finden",
  description: "Beantworten Sie 4 kurze Fragen zu Unternehmen und Märkten und erhalten Sie einen bewerteten, persönlichen Tool-Stack für Start und Wachstum. Kostenlos.",
  alternates: { canonical: "/de/tool-stack", languages: { en: "/stack", de: "/de/tool-stack", "x-default": "/stack" } },
});

export default function ToolStackPage() {
  return (
    <>
    <JsonLd locale="de" data={[faqLd(faqs)]} crumbs={[{ name: "Tool-Stack", path: "/de/tool-stack" }]} />
    <div className="container-page py-12">
      <h1 className="mx-auto mb-8 max-w-2xl text-sm font-semibold uppercase tracking-widest text-slate-500">Ihren Business-Tool-Stack finden</h1>
      <Suspense><StackWizard locale="de" /></Suspense>
      <section className="mx-auto mt-16 max-w-2xl">
        <h2 className="text-xl font-bold">Ein Tool-Stack, der zu Ihren Märkten passt</h2>
        <p className="mt-3 text-slate-700">Die meisten wachsenden Unternehmen brauchen eine Handvoll Tools, die zusammenarbeiten: ein Geschäftskonto für Zahlungen, Buchhaltung, ein CRM, Marketing und, wenn Sie ins Ausland verkaufen, Tools, die Unternehmen aus Ihrem Land annehmen. Beantworten Sie vier Fragen, und wir schlagen für jeden Bedarf ein bewertetes Tool vor, dazu die Anbieter, die Sie ablehnen würden.</p>
        <p className="mt-3 text-slate-700">Lieber in eigenen Worten beschreiben? Nutzen Sie den <Link href="/de/finder" className="font-semibold text-brand-700 underline">Tool-Finder</Link> oder sehen Sie sich die <Link href="/de/beste" className="font-semibold text-brand-700 underline">Ratgeber</Link> an.</p>
      </section>
      <div className="mx-auto max-w-2xl"><FaqSection title="Häufige Fragen" faqs={faqs} /></div>
    </div>
    </>
  );
}
