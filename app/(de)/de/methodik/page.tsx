import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { WEIGHTS } from "@/lib/match/score";
import { BANKING_WEIGHTS } from "@/lib/match/banking-score";
import { breadcrumbLd, JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = seo("de", {
  title: "Wie wir Business-Tools bewerten: unsere Methodik",
  description: "Wie der 100-Punkte-Tool-Match-Score funktioniert, wie wir Preise und Länderregeln auf offiziellen Seiten prüfen und warum Provisionen nie Rankings ändern.",
  alternates: { canonical: "/de/methodik", languages: { en: "/methodology", de: "/de/methodik", "x-default": "/methodology" } },
});

const CRITERIA: { key: keyof typeof WEIGHTS; name: string; text: string }[] = [
  { key: "core", name: "Kernbedarf", text: "Erledigt das Tool die Aufgabe, die Sie beschrieben haben? Tools, die nur einen Teil davon abdecken, erhalten weniger Punkte, und Tools, die für eine andere Art von Unternehmen gebaut sind, verlieren ein Viertel dieser Punkte." },
  { key: "budget", name: "Passt zum Budget", text: "Passt der verifizierte Einstiegspreis zu Ihrem Budget? Ist ein Preis nicht verifiziert, gehen wir nie davon aus, dass er passt." },
  { key: "market", name: "Land & Markt", text: "Funktioniert es dort, wo Sie verkaufen, und akzeptiert es Unternehmen, die in Ihrem Land registriert sind? Ein Tool, das das Land Ihres Unternehmens ablehnt, wird gedeckelt, egal wie es sonst abschneidet." },
  { key: "features", name: "Erforderliche Funktionen", text: "Hat es die konkreten Funktionen, die Sie als unverzichtbar angegeben haben?" },
  { key: "size", name: "Passt zur Unternehmensgröße", text: "Ist es für ein Team Ihrer Größe gemacht, von Solo-Gründern bis zu größeren Unternehmen?" },
  { key: "integrations", name: "Integrationen", text: "Lässt es sich mit den Tools verbinden, die Sie bereits nutzen?" },
  { key: "ease", name: "Einfache Einrichtung", text: "Redaktionelle Bewertung von 1 bis 5." },
  { key: "scalability", name: "Skalierbarkeit", text: "Redaktionelle Bewertung von 1 bis 5: Passt es auch noch, wenn Sie wachsen?" },
  { key: "reliability", name: "Zuverlässigkeit & Support", text: "Redaktionelle Bewertung von 1 bis 5." },
];

const BANK_CRITERIA: { key: keyof typeof BANKING_WEIGHTS; name: string; text: string }[] = [
  { key: "companyCountry", name: "Sitzland des Unternehmens", text: "Nimmt der Anbieter Unternehmen aus dem Land an, in dem Ihres registriert ist?" },
  { key: "residence", name: "Wohnsitz der Inhaber", text: "Eröffnet er Konten für Inhaber mit Ihrem Wohnsitzland? Banken prüfen den Wohnsitz, nicht die Staatsangehörigkeit." },
  { key: "address", name: "Geschäftsadresse", text: "Akzeptiert er die Adresse, die Sie angeben können: ein US-Büro, Ihre Adresse im Ausland oder nur eine Registered-Agent-Adresse?" },
  { key: "model", name: "Geschäftsmodell", text: "Steht Ihr Modell (etwa SaaS, E-Commerce oder Affiliate-Marketing) nicht auf seiner Liste eingeschränkter Branchen?" },
  { key: "costs", name: "Transaktionskosten", text: "Monatsgebühr und Kosten für eingehende USD laut offizieller Preisseite." },
  { key: "affiliate", name: "Affiliate-Auszahlungen", text: "Für Affiliate-Geschäfte: Können die großen Affiliate-Netzwerke (PartnerStack, Impact, Reditus, Dub) darauf auszahlen?" },
  { key: "fx", name: "Währungen & Wechselkurs", text: "Kann er mehrere Währungen halten und tauschen?" },
  { key: "integrations", name: "Integrationen", text: "Verbindet er sich mit den Tools, die Sie bereits nutzen?" },
];

export default function MethodikPage() {
  return (
    <div className="container-page max-w-3xl py-12">
      <JsonLd locale="de" data={breadcrumbLd([{ name: "Methodik", path: "/de/methodik" }])} />
      <h1 className="text-3xl font-extrabold">Wie wir Business-Tools bewerten</h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-700">
        Jedes Ranking auf YourGrowthTools beruht auf einem einzigen Tool Match Score mit 100 Punkten. Er misst ausschließlich die Passung. Affiliate-Provisionen fließen nicht ein,
        daher rückt ein Tool, das uns mehr zahlt, in keiner Liste nach oben.
      </p>

      <h2 className="mt-10 text-2xl font-bold">Der Tool Match Score</h2>
      <p className="mt-3 text-slate-700">Wenn Sie Ihr Unternehmen in unserem <Link href="/de/finder" className="font-semibold text-brand-700 underline">Tool-Finder</Link> beschreiben, wird jedes Tool anhand von neun Kriterien bewertet:</p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr><th className="p-4">Kriterium</th><th className="p-4">Punkte</th><th className="p-4">Was es misst</th></tr></thead>
          <tbody>
            {CRITERIA.map((c) => (
              <tr key={c.key} className="border-t border-slate-100 align-top">
                <td className="p-4 font-semibold">{c.name}</td><td className="p-4">{WEIGHTS[c.key]}</td><td className="p-4 text-slate-600">{c.text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3 className="mt-8 text-xl font-bold">Geschäftskonten und Zahlungen</h3>
      <p className="mt-3 text-slate-700">
        Ob Sie ein Konto eröffnen oder Zahlungen annehmen können, hängt davon ab, wo Ihr Unternehmen registriert ist, wo seine Inhaber wohnen und wo Ihr Geschäft tatsächlich tätig ist.
        Deshalb zählt hier zuerst die Zulassung. <strong>Ein Anbieter, der eines der ersten vier Kriterien nachweislich nicht erfüllt, wird aus der Liste entfernt – egal wie hoch er sonst abschneiden würde</strong>; wir zeigen ihn separat mit dem Grund. Was wir nicht bestätigen konnten, ist mit „prüfen“ markiert und zählt nie als passend.
      </p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr><th className="p-4">Kriterium</th><th className="p-4">Punkte</th><th className="p-4">Was es misst</th></tr></thead>
          <tbody>
            {BANK_CRITERIA.map((c) => (
              <tr key={c.key} className="border-t border-slate-100 align-top">
                <td className="p-4 font-semibold">{c.name}</td><td className="p-4">{BANKING_WEIGHTS[c.key]}</td><td className="p-4 text-slate-600">{c.text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-slate-700">
        In unseren Kaufratgebern und auf unseren Kategorieseiten wird der Score für ein typisches Unternehmen mit diesem Bedarf berechnet, ohne Angabe von Land oder Budget.
        Ihr eigener Score im Tool-Finder kann davon abweichen. Bei Gleichstand entscheidet, wie viele Daten zum Tool wir verifizieren konnten.
      </p>

      <h2 className="mt-10 text-2xl font-bold">Wie wir die Fakten prüfen</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        <li>Preise, Funktionen, Integrationen und die Länder, die ein Anbieter akzeptiert, prüfen wir auf der Website des Anbieters selbst: Preisseiten, Nutzungsbedingungen und Hilfecenter. Die verwendeten Seiten führen wir im Profil jedes Tools auf.</li>
        <li>Jede Angabe ist als <strong>verifiziert</strong>, <strong>teilweise verifiziert</strong> oder <strong>noch nicht verifiziert</strong> gekennzeichnet. Einen Preis, eine kostenlose Testphase oder einen Rabatt nennen wir nur, wenn er verifiziert ist, und wir markieren Tools, deren Länderverfügbarkeit nur teilweise verifiziert ist.</li>
        <li>Jede Liste zeigt den Monat ihrer letzten Überprüfung. Die Jahreszahl in einem Titel ändern wir nur, wenn wir die Liste tatsächlich erneut geprüft haben.</li>
        <li>Einrichtung, Skalierbarkeit und Support sind redaktionelle Bewertungen, und wir kennzeichnen sie entsprechend.</li>
      </ul>

      <h2 className="mt-10 text-2xl font-bold">Auszeichnungen</h2>
      <p className="mt-3 text-slate-700">Die Auszeichnungen in unseren Kaufratgebern werden aus denselben Daten berechnet und nie von Hand vergeben:</p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        <li><strong>Beste Wahl insgesamt</strong>: der höchste Tool Match Score in der Liste.</li>
        <li><strong>Am besten für Start-ups</strong>: der höchste Score unter den Tools für Solo-Gründer und kleine Teams.</li>
        <li><strong>Bestes Preis-Leistungs-Verhältnis</strong>: der niedrigste verifizierte Einstiegspreis oder ein kostenloser Tarif.</li>
        <li><strong>Am besten für global tätige Unternehmen</strong>: der höchste Score unter den Tools, die in vielen Ländern funktionieren.</li>
      </ul>
      <p className="mt-3 text-slate-700">Jedes Tool kann pro Liste nur eine Auszeichnung erhalten.</p>

      <h2 className="mt-10 text-2xl font-bold">Wie wir Geld verdienen</h2>
      <p className="mt-3 text-slate-700">
        Einige Links sind Affiliate-Links: Wenn Sie sich registrieren, zahlt uns der Anbieter möglicherweise eine Provision, ohne Mehrkosten für Sie. Sie ändert nie einen Score, eine Auszeichnung oder die Reihenfolge einer Liste.
        Lesen Sie unseren <Link href="/de/affiliate-hinweis" className="font-semibold text-brand-700 underline">Affiliate-Hinweis</Link>.
      </p>
      <p className="mt-6 text-slate-700">Ist Ihnen etwas Veraltetes aufgefallen? <Link href="/de/kontakt" className="font-semibold text-brand-700 underline">Sagen Sie es uns</Link>, und wir prüfen es erneut.</p>
    </div>
  );
}
