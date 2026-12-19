import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { H2, LegalPage, Mail } from "@/components/legal/LegalPage";

export const metadata: Metadata = seo("de", {
  title: "Affiliate-Hinweis",
  description: "Wie YourGrowthTools mit Affiliate-Links Geld verdient und warum Provisionen nie den Tool Match Score oder die Reihenfolge der Empfehlungen beeinflussen.",
  alternates: { canonical: "/de/affiliate-hinweis", languages: { en: "/disclosure", de: "/de/affiliate-hinweis", "x-default": "/disclosure" } },
});

export default function AffiliateHinweis() {
  return (
    <>
    <JsonLd locale="de" crumbs={[{ name: "Affiliate-Hinweis", path: "/de/affiliate-hinweis" }]} />
    <LegalPage
      locale="de"
      title="Affiliate-Hinweis"
      intro={
        <>
          <p>{site.name} ist kostenlos nutzbar. Wir verdienen Geld, wenn sich manche Leserinnen und Leser über unsere Links für ein Tool registrieren. Hier erfahren Sie genau, wie das funktioniert.</p>
          <p className="mt-3 text-base text-slate-500">Diese Übersetzung dient der Information; bei Abweichungen ist die <Link className="text-brand-500 underline" href="/disclosure" hrefLang="en">englische Fassung</Link> maßgeblich.</p>
        </>
      }
    >
      <H2>Wie wir Geld verdienen</H2>
      <p>Einige Links auf dieser Website sind Affiliate- oder Empfehlungslinks. Wenn Sie auf einen davon klicken und sich anschließend registrieren oder etwas kaufen, zahlt uns der Anbieter möglicherweise eine Provision oder eine feste Vergütung. Sie zahlen denselben Preis, als würden Sie direkt zum Anbieter gehen. Wir nehmen an Affiliate-Programmen teil, die von den Anbietern selbst betrieben werden, sowie über Affiliate-Netzwerke wie Reditus, Dub, Impact und PartnerStack.</p>
      <p>Links zu Anbietern laufen über eine Seite auf unserer eigenen Domain (Adressen, die mit /go/ beginnen). So können wir Klicks pro Seite zählen; es ändert weder, wo Sie landen, noch, was Sie bezahlen.</p>

      <H2>Provisionen ändern nie unsere Rankings</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li>Der Tool Match Score wird ausschließlich aus der Passung berechnet: Ihr Bedarf, Budget, Markt, Ihre Unternehmensgröße, Funktionen, Integrationen, Bedienbarkeit, Skalierbarkeit und Support. Provisionen fließen nicht ein, und ein automatisierter Test stellt sicher, dass eine geänderte Provision nie ein Ranking verändert.</li>
        <li>Wir führen auch Tools ohne Affiliate-Programm auf und empfehlen sie, wenn sie am besten passen.</li>
        <li>Kein Anbieter kann dafür bezahlen, aufgeführt zu werden, höher zu ranken oder zu ändern, was wir über ihn schreiben.</li>
      </ul>

      <H2>„Featured partner“-Karten</H2>
      <p>Auf einigen Kategorieseiten zeigen wir über dem Vergleich eine Karte mit der Kennzeichnung „Featured partner“. Wir wählen das Tool selbst aus Partnern aus, deren Produkt zur Seite passt; kommerzielle Konditionen fließen in diese Auswahl ein. Anbieter bezahlen nicht für die Karte selbst. Die Karte steht außerhalb der Rangliste und ändert nie den Tool Match Score, die Reihenfolge der Ergebnisse oder unsere Texte zu einem Tool.</p>

      <H2>Wie wir Informationen prüfen</H2>
      <p>Preise, Länderzulassung, Funktionen und Integrationen werden auf der offiziellen Website jedes Anbieters geprüft. Jede Tool-Seite zeigt das Datum der Prüfung und verlinkt die Seiten, die wir verwendet haben. Wenn eine offizielle Seite etwas nicht eindeutig klärt, geben wir an, dass es nicht verifiziert ist, statt zu raten. Mehr dazu unter <Link className="text-brand-500 underline" href="/de/ueber-uns">wie wir arbeiten</Link>.</p>

      <H2>Fragen</H2>
      <p>Wenn Sie glauben, dass etwas auf der Website falsch oder unklar ist, schreiben Sie an <Mail />. Dieser Hinweis folgt den Endorsement Guides der US-amerikanischen FTC sowie den Leitlinien der britischen CMA und ASA zur klaren Kennzeichnung von Affiliate-Beziehungen.</p>
    </LegalPage>
    </>
  );
}
