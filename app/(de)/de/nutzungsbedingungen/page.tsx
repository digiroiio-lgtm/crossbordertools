import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { H2, LegalPage, Mail, Operator } from "@/components/legal/LegalPage";

export const metadata: Metadata = seo("de", {
  title: "Nutzungsbedingungen",
  description: "Die Bedingungen für die Nutzung von YourGrowthTools: unsere Vergleiche, der Tool-Finder, die Rechner und Links zu Business-Software von Drittanbietern.",
  alternates: { canonical: "/de/nutzungsbedingungen", languages: { en: "/terms", de: "/de/nutzungsbedingungen", "x-default": "/terms" } },
});

/** German name of the governing-law jurisdiction in site.legal.law. */
const RECHT: Record<string, string> = { "England and Wales": "England und Wales" };

export default function Nutzungsbedingungen() {
  const recht = RECHT[site.legal.law] ?? site.legal.law;
  return (
    <>
    <JsonLd locale="de" crumbs={[{ name: "Nutzungsbedingungen", path: "/de/nutzungsbedingungen" }]} />
    <LegalPage
      locale="de"
      title="Nutzungsbedingungen"
      intro={
        <>
          <p>Diese Bedingungen gelten, wenn Sie {site.name} nutzen. Mit der Nutzung der Website erklären Sie sich mit ihnen einverstanden. Wenn Sie nicht einverstanden sind, nutzen Sie die Website bitte nicht.</p>
          <p className="mt-3 text-base text-slate-500">Diese Übersetzung dient der Information; bei Abweichungen ist die <Link className="text-brand-500 underline" href="/terms" hrefLang="en">englische Fassung</Link> maßgeblich.</p>
        </>
      }
    >
      <H2>1. Wer wir sind</H2>
      <Operator locale="de" />

      <H2>2. Was die Website leistet</H2>
      <p>{site.name} ist ein kostenloses Verzeichnis und Vergleichsportal für Business-Software. Wir beschreiben Tools, vergleichen sie, schlagen über unseren Tool Match Score passende Tools vor und bieten einfache Rechner an. Wir verkaufen keines der aufgeführten Tools. Wenn Sie sich für ein Tool registrieren, kommt Ihr Vertrag mit dem jeweiligen Anbieter zustande, zu dessen eigenen Bedingungen und dessen eigener Datenschutzerklärung.</p>

      <H2>3. Nur Information, keine Beratung</H2>
      <p>Alle Inhalte der Website sind allgemeine Informationen, die Sie bei Ihrer Recherche unterstützen sollen. Sie stellen keine Rechts-, Steuer-, Finanz-, Buchhaltungs- oder arbeitsrechtliche Beratung dar. Holen Sie für Ihre eigene Situation fachkundigen Rat ein, bevor Sie ein Unternehmen gründen, ein Konto eröffnen, Personal einstellen oder Geld über Grenzen hinweg transferieren.</p>
      <p>Die Ergebnisse der Rechner sind Schätzungen auf Grundlage der von Ihnen eingegebenen Zahlen und vereinfachter Annahmen. Verlassen Sie sich nicht auf sie als Angebote oder Steuerwerte.</p>

      <H2>4. Richtigkeit der Tool-Informationen</H2>
      <p>Wir prüfen Preise, Länderzulassung, Funktionen und Integrationen auf der offiziellen Website jedes Anbieters und zeigen das Datum der Prüfung an. Anbieter ändern ihre Angebote häufig, sodass Angaben zum Zeitpunkt des Lesens veraltet sein können. Prüfen Sie vor dem Kauf immer die aktuellen Bedingungen auf der Website des Anbieters. Wenn Sie einen Fehler entdecken, teilen Sie ihn uns unter <Mail /> mit, und wir korrigieren ihn.</p>

      <H2>5. Affiliate-Links</H2>
      <p>Einige Links sind Affiliate-Links: Wir erhalten möglicherweise eine Provision, wenn Sie sich darüber registrieren, ohne Mehrkosten für Sie. Provisionen haben nie Einfluss darauf, welche Tools wir aufführen, auf unseren Tool Match Score oder auf die Reihenfolge der Ergebnisse. Siehe unseren <Link className="text-brand-500 underline" href="/de/affiliate-hinweis">Affiliate-Hinweis</Link>.</p>

      <H2>6. Zulässige Nutzung</H2>
      <p>Sie verpflichten sich,</p>
      <ul className="list-disc space-y-1 pl-6">
        <li>die Website nicht für rechtswidrige oder betrügerische Zwecke zu nutzen;</li>
        <li>unsere Inhalte oder Daten nicht massenhaft auszulesen (Scraping), zu kopieren oder erneut zu veröffentlichen und keine automatisierten Tools einzusetzen, die die Website unangemessen belasten;</li>
        <li>nicht zu versuchen, die Sicherheit oder den Betrieb der Website zu beeinträchtigen;</li>
        <li>keine gefälschten Klicks, Registrierungen oder Leads über unsere Links zu erzeugen.</li>
      </ul>

      <H2>7. Geistiges Eigentum</H2>
      <p>Texte, Design, Vergleichsdaten und Bewertungsmethode der Website gehören uns oder unseren Lizenzgebern. Sie dürfen Seiten für Ihre eigene geschäftliche Recherche lesen, ausdrucken und Links zu ihnen teilen. Produktnamen, Logos und Marken gehören ihren jeweiligen Inhabern; wir verwenden sie nur zur Kennzeichnung der Produkte und beanspruchen keine Empfehlung durch sie.</p>

      <H2>8. Websites Dritter</H2>
      <p>Links führen Sie zu Websites, die wir nicht kontrollieren. Wir sind nicht verantwortlich für deren Inhalte, Verfügbarkeit, Produkte, Preise oder Datenschutzpraktiken.</p>

      <H2>9. Haftung</H2>
      <p>Die Website wird kostenlos und „wie besehen“ bereitgestellt. Soweit gesetzlich zulässig, haften wir nicht für Verluste, die aus Ihrer Nutzung der Website oder Ihrem Vertrauen auf ihre Inhalte entstehen, einschließlich entgangenen Gewinns, entgangener Geschäfte oder verlorener Daten sowie Verlusten, die durch ein von Ihnen gewähltes Produkt eines Drittanbieters verursacht werden. Nichts in diesen Bedingungen beschränkt die Haftung für durch Fahrlässigkeit verursachte Todesfälle oder Körperverletzungen, für Betrug oder für alles andere, dessen Haftung gesetzlich nicht beschränkt werden kann.</p>

      <H2>10. Änderungen</H2>
      <p>Wir können die Website und diese Bedingungen jederzeit aktualisieren. Das Datum oben zeigt die neueste Fassung. Wenn Sie die Website nach einer Änderung weiter nutzen, akzeptieren Sie die aktualisierten Bedingungen.</p>

      <H2>11. Anwendbares Recht</H2>
      <p>Diese Bedingungen unterliegen dem Recht von {recht}, und die Gerichte von {recht} sind ausschließlich zuständig. Wenn Sie Verbraucher sind, können Sie jedoch auch an Ihrem Wohnsitz Klage erheben.</p>

      <H2>12. Kontakt</H2>
      <p>Fragen zu diesen Bedingungen: <Mail />.</p>
    </LegalPage>
    </>
  );
}
