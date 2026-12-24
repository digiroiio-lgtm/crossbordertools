import type { Metadata } from "next";
import Link from "next/link";
import { seo } from "@/lib/seo/meta";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { MCP_JOBS, mcpServers } from "@/data/mcp";
import { getTool } from "@/data/tools";
import { taglineDe } from "@/lib/compare-de";
import { hasDe } from "@/lib/tool-de";
import { McpExplorer } from "@/components/McpExplorer";
import { OwnMcpServer } from "@/components/OwnMcpServer";

export const metadata: Metadata = seo("de", {
  title: "MCP-Server für Business-Tools: Claude & ChatGPT",
  description: "Business-Tools mit offiziellem MCP-Server, damit Claude, ChatGPT und andere KI-Assistenten Ihre Daten und Apps nutzen. Auf der Website jedes Anbieters geprüft.",
  alternates: { canonical: "/de/mcp", languages: { en: "/mcp", de: "/de/mcp", "x-default": "/mcp" } },
});

const faqs = [
  { q: "Was ist ein MCP-Server?", a: "MCP (Model Context Protocol) ist ein offener Standard, mit dem KI-Assistenten wie Claude und ChatGPT Tools und Daten anderer Apps nutzen können. Der MCP-Server eines Anbieters ist die Verbindung: Sobald Sie ihn im Assistenten hinzufügen und sich anmelden, kann der Assistent in Ihrem Namen Daten lesen oder Aktionen in der App ausführen." },
  { q: "Brauche ich für diese MCP-Server einen bezahlten Tarif?", a: "Das hängt vom Tool ab. Der MCP-Server von Make ist in jedem Tarif enthalten, auch im Gratis-Tarif, und Apify funktioniert mit einem Gratis-Konto. Andere brauchen einen bezahlten Tarif oder API-Zugang, etwa Similarweb (API-, Business- oder Enterprise-Tarif). Die Tarifregel jedes Tools stammt von seiner offiziellen Seite." },
  { q: "Wie wählen Sie die Tools aus?", a: "Wir listen nur Tools, deren eigene Website einen selbst entwickelten und gehosteten MCP-Server dokumentiert, und verlinken die offizielle Anleitung. Community- oder Drittanbieter-Server listen wir nicht. Provisionen entscheiden nie, welche Tools erscheinen oder in welcher Reihenfolge; die Tools sind nach Aufgabe und dann alphabetisch sortiert." },
  { q: "Ist es sicher, Geschäftsdaten mit einem KI-Assistenten zu verbinden?", a: "Sie melden sich mit Ihrem eigenen Konto an, und der Assistent erhält genau die Rechte, die Sie freigeben. Beginnen Sie, wo möglich, mit Lesezugriff, verbinden Sie nur die nötigen Konten und prüfen Sie die Sicherheits- und Datenschutzseiten des Anbieters, bevor Sie Firmendaten verbinden." },
];

export default function McpPageDe() {
  const items = mcpServers
    .map((m) => ({ m, t: getTool(m.slug) }))
    .filter((x) => !!x.t)
    .sort((a, b) => a.t!.name.localeCompare(b.t!.name))
    .map(({ m, t }) => ({ slug: m.slug, name: t!.name, tagline: taglineDe(t!), job: m.job, url: m.url, clients: m.clients, plan: m.plan.de, toolHref: hasDe(m.slug) ? `/de/tools/${m.slug}` : null }));
  return (
    <div className="container-page py-12">
      <JsonLd locale="de" data={[breadcrumbLd([{ name: "MCP-Server", path: "/de/mcp" }]), faqLd(faqs)]} />
      <h1 className="text-3xl font-extrabold">MCP-Server für Business-Tools</h1>
      <p className="mt-3 max-w-3xl text-slate-700">Diese Business-Tools haben einen offiziellen MCP-Server, sodass Claude, ChatGPT, Cursor und andere KI-Assistenten mit Ihren Daten und Apps arbeiten können: einen Bericht abrufen, eine Automatisierung starten, eine E-Mail-Liste prüfen oder Ausgaben kontrollieren. Jeder Eintrag verlinkt die offizielle Anleitung des Anbieters, geprüft auf seiner Website ({mcpServers.length} Tools, Dezember 2026).</p>
      <div className="mt-10 max-w-4xl"><McpExplorer locale="de" items={items} jobs={MCP_JOBS.map((j) => ({ id: j.id, label: j.de, keywords: j.keywords }))} /></div>
      <OwnMcpServer locale="de" />
      <section className="mt-14 max-w-3xl">
        <h2 className="text-xl font-bold">Unsicher, welches Tool Sie brauchen?</h2>
        <p className="mt-2 text-slate-700">Beschreiben Sie Ihr Unternehmen in eigenen Worten, und der <Link href="/de/finder" className="font-semibold text-brand-700 underline">Tool-Finder</Link> bewertet jedes Tool für Bedarf, Budget und Land.</p>
      </section>
      <div className="max-w-3xl"><FaqSection title="Häufige Fragen" faqs={faqs} /></div>
      <p className="mt-10 max-w-3xl text-xs text-slate-500">Einige Links sind Affiliate-Links: Wir erhalten eventuell eine Provision, ohne Mehrkosten für Sie. Das ändert nie, welche Tools wir listen oder in welcher Reihenfolge. <Link href="/de/affiliate-hinweis" className="underline">Hinweis</Link></p>
    </div>
  );
}
