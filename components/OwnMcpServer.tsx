import manifest from "@/server.json";

const T = {
  en: {
    h: "Use YourGrowthTools inside your AI assistant",
    p: "We run a free MCP server of our own. Your assistant can search our tool data, compare two tools and check which business accounts accept a company from your country. It is read-only and needs no account.",
    add: "In your assistant's connector settings, add a custom connector with this address:",
    ask: "Then ask, for example:",
    q: ["Which business accounts accept a company registered in Türkiye?", "Compare Wise Business and Airwallex for a UK company.", "Find invoicing software for a two-person agency under $30 a month."],
  },
  de: {
    h: "YourGrowthTools im eigenen KI-Assistenten nutzen",
    p: "Wir betreiben selbst einen kostenlosen MCP-Server. Ihr Assistent kann damit unsere Tool-Daten durchsuchen, zwei Tools vergleichen und prüfen, welche Geschäftskonten Unternehmen aus Ihrem Land annehmen. Er liest nur und braucht kein Konto. Die Daten sind auf Englisch.",
    add: "Fügen Sie in den Konnektor-Einstellungen Ihres Assistenten einen eigenen Konnektor mit dieser Adresse hinzu:",
    ask: "Fragen Sie dann zum Beispiel:",
    q: ["Welche Geschäftskonten nehmen ein in Deutschland registriertes Unternehmen an?", "Vergleiche Wise Business und Airwallex für eine deutsche GmbH.", "Finde Rechnungssoftware für eine Agentur mit zwei Personen unter 30 $ im Monat."],
  },
};

/** How to connect our own MCP server (app/api/mcp). The address comes from the public listing, server.json. */
export function OwnMcpServer({ locale }: { locale: "en" | "de" }) {
  const t = T[locale];
  return (
    <section id="connect" className="card mt-14 max-w-3xl">
      <h2 className="text-xl font-bold">{t.h}</h2>
      <p className="mt-2 text-slate-700">{t.p}</p>
      <p className="mt-4 text-slate-700">{t.add}</p>
      <code className="mt-2 block break-all rounded-xl bg-slate-100 px-4 py-3 text-sm">{manifest.remotes[0].url}</code>
      <p className="mt-4 text-slate-700">{t.ask}</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">{t.q.map((q) => <li key={q}>{q}</li>)}</ul>
    </section>
  );
}
