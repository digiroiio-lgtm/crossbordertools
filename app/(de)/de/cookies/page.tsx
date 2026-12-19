import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { H2, LegalPage, Mail } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Cookie-Richtlinie",
  description: "YourGrowthTools setzt keine Werbe- oder Analyse-Cookies. Was wir in Ihrem Browser speichern und was Partnerseiten nach einem Klick setzen können.",
  alternates: { canonical: "/de/cookies", languages: { en: "/cookies", de: "/de/cookies", "x-default": "/cookies" } },
};

export default function Cookies() {
  return (
    <LegalPage
      locale="de"
      title="Cookie-Richtlinie"
      intro={
        <>
          <p>{site.name} setzt keine Werbe- oder Analyse-Cookies, deshalb zeigen wir kein Cookie-Banner an.</p>
          <p className="mt-3 text-base text-slate-500">Diese Übersetzung dient der Information; bei Abweichungen ist die <Link className="text-brand-500 underline" href="/cookies" hrefLang="en">englische Fassung</Link> maßgeblich.</p>
        </>
      }
    >
      <H2>Was wir in Ihrem Browser speichern</H2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b border-slate-200"><th className="py-2 pr-4">Name</th><th className="py-2 pr-4">Art</th><th className="py-2 pr-4">Zweck</th><th className="py-2">Dauer</th></tr></thead>
          <tbody className="align-top">
            <tr className="border-b border-slate-100"><td className="py-2 pr-4">Gespeicherte Merkliste</td><td className="py-2 pr-4">Lokaler Speicher (Local Storage, kein Cookie)</td><td className="py-2 pr-4">Merkt sich die Tools, die Sie gespeichert haben. Sie bleibt auf Ihrem Gerät und wird nie an uns gesendet.</td><td className="py-2">Bis Sie sie löschen</td></tr>
            <tr><td className="py-2 pr-4">Sicherheitsprüfung</td><td className="py-2 pr-4">Unbedingt erforderliches Cookie, gesetzt von unserem Hoster Vercel</td><td className="py-2 pr-4">Wird nur gesetzt, wenn unser Hoster prüfen muss, dass ein Besucher kein automatisierter Bot ist. Schützt die Website vor Missbrauch.</td><td className="py-2">Kurzlebig</td></tr>
          </tbody>
        </table>
      </div>
      <p>Unbedingt erforderliche Speicherung bedarf nach den britischen und EU-Cookie-Vorschriften (PECR und ePrivacy-Richtlinie) keiner Einwilligung.</p>

      <H2>Cookies auf Partner-Websites</H2>
      <p>Wenn Sie auf einen Link zu einem Software-Anbieter klicken, verlassen Sie unsere Website. Der Anbieter oder das von ihm genutzte Affiliate-Netzwerk (etwa Reditus, Dub, Impact oder PartnerStack) kann eigene Cookies setzen, um zu erfassen, dass Sie von uns kommen, damit er uns eine Provision zahlen kann. Diese Cookies werden auf deren Websites gesetzt, gemäß deren Cookie- und Datenschutzrichtlinien, und sie bitten um Ihre Einwilligung, soweit das Gesetz es verlangt.</p>

      <H2>So steuern Sie die Speicherung</H2>
      <p>Sie können Cookies und lokalen Speicher in Ihren Browsereinstellungen löschen oder blockieren. Das Blockieren beeinträchtigt die Funktion der Website nicht, außer dass Ihre gespeicherte Merkliste nicht erhalten bleibt.</p>

      <H2>Änderungen und Kontakt</H2>
      <p>Sollten wir jemals Analyse- oder Werbe-Cookies einführen, aktualisieren wir zuerst diese Seite und bitten um Ihre Einwilligung, soweit erforderlich. Fragen: <Mail />. Siehe auch unsere <Link className="text-brand-500 underline" href="/de/datenschutz">Datenschutzerklärung</Link>.</p>
    </LegalPage>
  );
}
