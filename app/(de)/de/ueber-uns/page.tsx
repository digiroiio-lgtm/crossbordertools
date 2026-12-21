import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { tools } from "@/data/tools";
import { H2, LegalPage, Mail, Operator } from "@/components/legal/LegalPage";

export const metadata: Metadata = seo("de", {
  title: "Über uns & wie wir arbeiten",
  description: "Wer hinter YourGrowthTools steht, wie wir jeden Preis und jede Länderregel auf offiziellen Seiten prüfen und wie der Tool Match Score Software bewertet.",
  alternates: { canonical: "/de/ueber-uns", languages: { en: "/about", de: "/de/ueber-uns", "x-default": "/about" } },
});

export default function UeberUns() {
  return (
    <>
    <JsonLd locale="de" crumbs={[{ name: "Über uns", path: "/de/ueber-uns" }]} pageType="AboutPage" />
    <LegalPage locale="de" title="Über YourGrowthTools" intro={<p>{site.name} hilft kleinen und wachsenden Unternehmen, die passende Software zu finden, um zu gründen, zu verkaufen, Zahlungen zu erhalten, Personal einzustellen und Waren zu versenden, im eigenen Land und grenzüberschreitend. Alles, was Sie brauchen, um Ihr Unternehmen wachsen zu lassen.</p>}>
      <H2>Wer wir sind</H2>
      <Operator locale="de" />
      <p>Wir haben {site.name} für Gründerinnen, Gründer und Teams entwickelt, die international verkaufen, darunter Unternehmen, die in der Türkei, im Vereinigten Königreich, in der EU, in den USA und in den VAE registriert sind. Viele Tools schließen einige dieser Länder stillschweigend aus. Deshalb prüfen wir die Zulassung, bevor wir etwas empfehlen.</p>

      <H2>Wie wir Informationen prüfen</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li>Wir decken {tools.length} Tools aus den Bereichen Firmengründung, Banking, Zahlungen, Personal, Buchhaltung, Logistik, Vertrieb, Marketing und KI ab.</li>
        <li>Für jedes Tool prüfen wir Preise, aus welchen Ländern Unternehmen sich registrieren können, Funktionen und Integrationen auf der Website oder im Hilfecenter des Anbieters selbst, niemals auf Bewertungs- oder Affiliate-Blogs.</li>
        <li>Jede Tool-Seite zeigt das Datum der Prüfung und verlinkt die offiziellen Seiten, die wir verwendet haben. Alles, was eine offizielle Seite nicht bestätigt, ist als nicht verifiziert gekennzeichnet.</li>
        <li>Wir prüfen erneut, wenn Anbieter ihre Preise ändern, und korrigieren Fehler, die uns Leserinnen und Leser melden.</li>
      </ul>

      <H2>So funktioniert der Tool Match Score</H2>
      <p>Der Score hat maximal 100 Punkte: Kernbedarf 30, Budget 15, Land und Markt 15, erforderliche Funktionen 10, Unternehmensgröße 10 sowie je 5 für Integrationen, Bedienbarkeit, Skalierbarkeit und Support. Ein nicht verifizierter Preis erhält nie die volle Budgetpunktzahl, und ein Tool, das keine Unternehmen aus Ihrem Land akzeptiert, wird gedeckelt und markiert. Provisionen fließen nicht in den Score ein. Siehe unseren <Link className="text-brand-500 underline" href="/de/affiliate-hinweis">Affiliate-Hinweis</Link>.</p>

      <H2>Kontakt</H2>
      <p>Korrekturen, Partnerschaftsanfragen oder Fragen: <Mail />. Mehr auf der <Link className="text-brand-500 underline" href="/de/kontakt">Kontaktseite</Link>. Folgen Sie uns auf <a className="text-brand-500 underline" href={site.social.linkedin} target="_blank" rel="noopener me">LinkedIn</a>.</p>
    </LegalPage>
    </>
  );
}
