import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { H2, LegalPage, Mail } from "@/components/legal/LegalPage";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = seo("de", {
  title: "Kontakt",
  description: "Kontaktieren Sie YourGrowthTools zu Korrekturen, Software-Einträgen, Partnerschaften oder Ihren personenbezogenen Daten. Antwort binnen zwei Werktagen.",
  alternates: { canonical: "/de/kontakt", languages: { en: "/contact", de: "/de/kontakt", "x-default": "/contact" } },
});

export default function Kontakt() {
  const { entity, address } = site.legal;
  return (
    <>
    <JsonLd locale="de" crumbs={[{ name: "Kontakt", path: "/de/kontakt" }]} pageType="ContactPage" />
    <LegalPage locale="de" title="Kontakt" intro={<p>Senden Sie uns unten eine Nachricht oder schreiben Sie an <Mail />. Wir antworten innerhalb von zwei Werktagen.</p>}>
      <ContactForm locale="de" />
      <H2>Worum es gehen kann</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li><strong>Korrekturen:</strong> ein Preis, eine Länderregel oder eine Funktion hat sich geändert. Bitte geben Sie den Link zur Seite an.</li>
        <li><strong>Software-Anbieter:</strong> Anfragen zur Aufnahme, aktualisierte Preise oder Partner- und Affiliate-Programme. Einträge und Rankings sind nicht käuflich.</li>
        <li><strong>Ihre Daten:</strong> Auskunfts- oder Löschanfragen gemäß unserer <Link className="text-brand-500 underline" href="/de/datenschutz">Datenschutzerklärung</Link>.</li>
      </ul>

      <H2>Angaben zum Unternehmen</H2>
      <p>{entity ? <>{site.name} wird betrieben von {entity}{address ? <>, {address}</> : null}.<br /></> : null}E-Mail: <Mail /><br />Website: {site.url}</p>
    </LegalPage>
    </>
  );
}
