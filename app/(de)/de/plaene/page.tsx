import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { getPlaybook } from "@/data/playbooks";
import { PLAYBOOKS_DE } from "@/data/de/playbooks";
import { breadcrumbLd, JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = seo("de", {
  title: "Pläne: die passenden Tools für Ihre Situation",
  description: "Schritt-für-Schritt-Pläne für echte Situationen: UK-Ltd aus dem Ausland führen, in die USA verkaufen, im Ausland einstellen, Käufer finden und mehr.",
  alternates: { canonical: "/de/plaene", languages: { en: "/playbooks", de: "/de/plaene", "x-default": "/playbooks" } },
});

export default function PlaeneDePage() {
  return (
    <div className="container-page py-12">
      <JsonLd locale="de" data={breadcrumbLd([{ name: "Pläne", path: "/de/plaene" }])} />
      <h1 className="text-3xl font-extrabold">Pläne: die passenden Tools für Ihre Situation</h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-700">
        Starten Sie bei dem, was Sie vorhaben – nicht bei einer Software-Kategorie. Jeder Plan geht die Aufgaben der Reihe nach durch
        und nennt das eine Tool, das wir für jede wählen würden, mit Preisen und Länderregeln von den offiziellen Websites.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {Object.entries(PLAYBOOKS_DE).map(([en, d]) => (
          <Link key={d.slug} href={`/de/plaene/${d.slug}`} className="rounded-2xl border border-slate-200 p-5 hover:border-brand-500">
            <h2 className="font-bold">{d.h1}</h2>
            <p className="mt-2 text-sm text-slate-600">{d.who}</p>
            <p className="mt-3 text-sm font-semibold text-brand-700">{getPlaybook(en)?.steps.length} Schritte →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
