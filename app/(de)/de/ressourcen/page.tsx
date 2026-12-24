import { HubFaqs } from "@/components/HubFaqs";
import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { Award, Calculator, Columns2, FolderOpen, HelpCircle, Repeat, Scale } from "lucide-react";
import { guidesDe } from "@/data/de/guides";
import { comparisons } from "@/data/comparisons";
import { questionsDe } from "@/data/de/questions";
import { categoriesDe } from "@/data/de/categories";
import { getTool } from "@/data/tools";
import { alternativePages } from "@/lib/alternatives";
import { calculatorsDe } from "@/lib/calculators-de";
import { breadcrumbLd, JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = seo("de", {
  title: "Ressourcen: Ratgeber, Vergleiche und Antworten",
  description: "Alle unsere Kaufratgeber, direkten Vergleiche, Alternativen, Antworten und Rechner an einem Ort, bewertet nach dem Tool Match Score.",
  alternates: { canonical: "/de/ressourcen", languages: { en: "/resources", de: "/de/ressourcen", "x-default": "/resources" } },
});

export default function Ressourcen() {
  const alts = alternativePages();
  const sections = [
    { icon: Award, href: "/de/beste", title: "Die besten Tools", count: guidesDe.length, text: "Kaufratgeber für häufige Suchen, bewertet nach dem Tool Match Score, mit Empfehlungen.", items: guidesDe.slice(0, 5).map((g) => ({ href: `/de/beste/${g.slug}`, label: g.h1 })) },
    { icon: Columns2, href: "/de/vergleich", title: "Vergleiche", count: comparisons.length, text: "Zwei Tools direkt nebeneinander: Preis, Länder, Funktionen und für wen sich welches eignet.", items: comparisons.slice(0, 5).map((c) => ({ href: `/de/vergleich/${c.slug}`, label: `${getTool(c.a)?.name} vs. ${getTool(c.b)?.name}` })) },
    { icon: Repeat, href: "/de/alternativen", title: "Alternativen", count: alts.length, text: "Sie wollen wechseln? Sehen Sie, was dieselbe Aufgabe erledigt und wann es besser passt.", items: alts.slice(0, 5).map((a) => ({ href: `/de/alternativen/${a.base.slug}`, label: `Alternativen zu ${a.base.name}` })) },
    { icon: HelpCircle, href: "/de/fragen", title: "Fragen", count: questionsDe.length, text: "Kurze Antworten mit Quellen zu Gründung, Geschäftskonten, Einstellung und Verkauf.", items: questionsDe.slice(0, 5).map((q) => ({ href: `/de/fragen/${q.slug}`, label: q.question })) },
    { icon: FolderOpen, href: "/de/tools", title: "Kategorien", count: categoriesDe.length, text: "Alle Tools nach Aufgabe sortiert.", items: categoriesDe.slice(0, 5).map((c) => ({ href: `/de/kategorien/${c.slug}`, label: c.name })) },
    { icon: Calculator, href: "/de/rechner", title: "Rechner", count: calculatorsDe.length + 1, text: "Kosten berechnen, bevor Sie sich festlegen.", items: [] },
    { icon: Scale, href: "/de/methodik", title: "So bewerten wir", text: "Die Kriterien des Tool Match Score, wie wir Fakten prüfen und wie wir Geld verdienen.", items: [] },
  ];
  return (
    <div className="container-page py-12">
      <JsonLd locale="de" data={breadcrumbLd([{ name: "Ressourcen", path: "/de/ressourcen" }])} />
      <h1 className="text-3xl font-extrabold">Ressourcen</h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-700">Alles, was wir veröffentlichen, um Ihnen bei der Wahl von Business-Tools zu helfen, an einem Ort. Die Fakten stammen von den offiziellen Websites der Anbieter, und Rankings hängen nie von Provisionen ab.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {sections.map((s) => (
          <section key={s.href} className="card !p-6">
            <span className="icon-tile"><s.icon aria-hidden className="h-5 w-5" strokeWidth={1.75} /></span>
            <h2 className="mt-4 text-xl font-bold"><Link href={s.href} className="hover:text-brand-700">{s.title}{s.count ? <span className="ml-2 text-sm font-normal text-slate-400">{s.count}</span> : null}</Link></h2>
            <p className="mt-2 text-sm text-slate-600">{s.text}</p>
            {s.items.length > 0 && <ul className="mt-3 space-y-1 text-sm">{s.items.map((i) => <li key={i.href}><Link href={i.href} className="text-brand-700 hover:underline">{i.label}</Link></li>)}</ul>}
            <Link href={s.href} className="mt-3 inline-block text-sm font-semibold text-ink underline">Alle ansehen →</Link>
          </section>
        ))}
      </div>
      <HubFaqs hub="resources" locale="de" />
    </div>
  );
}
