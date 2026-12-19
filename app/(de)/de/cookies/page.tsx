import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { H2, LegalPage, Mail } from "@/components/legal/LegalPage";
import { ConsentSettingsButton } from "@/components/Consent";

export const metadata: Metadata = seo("de", {
  title: "Cookie-Richtlinie",
  description: "YourGrowthTools setzt Analyse-Cookies nur mit Ihrer Einwilligung und keine Werbe-Cookies. Was wir speichern und wie Sie Ihre Auswahl ändern.",
  alternates: { canonical: "/de/cookies", languages: { en: "/cookies", de: "/de/cookies", "x-default": "/cookies" } },
});

export default function Cookies() {
  return (
    <>
    <JsonLd locale="de" crumbs={[{ name: "Cookie-Richtlinie", path: "/de/cookies" }]} />
    <LegalPage
      locale="de"
      title="Cookie-Richtlinie"
      intro={
        <>
          <p>{site.name} setzt keine Werbe-Cookies. Wir nutzen Google Analytics über den Google Tag Manager mit dem Google Consent Mode: Analyse-Cookies werden nur gesetzt, wenn Sie sie in unserem Cookie-Hinweis akzeptieren. Ohne Einwilligung erhält Google nur cookielose, anonyme Signale (z. B. dass eine Seite aufgerufen wurde), ohne Cookies und ohne Werbenutzung.</p>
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
            <tr className="border-b border-slate-100"><td className="py-2 pr-4">Cookie-Auswahl</td><td className="py-2 pr-4">Lokaler Speicher (kein Cookie)</td><td className="py-2 pr-4">Merkt sich, ob Sie Analyse-Cookies akzeptiert oder abgelehnt haben, damit wir nicht auf jeder Seite erneut fragen.</td><td className="py-2">Bis Sie sie löschen</td></tr>
            <tr className="border-b border-slate-100"><td className="py-2 pr-4">Analyse (Google Tag Manager)</td><td className="py-2 pr-4">Analyse-Cookies (_ga, _ga_*), nur mit Ihrer Einwilligung</td><td className="py-2 pr-4">Das Google-Tag lädt auf jeder Seite im Consent Mode. Cookies werden erst gesetzt, wenn Sie auf „Akzeptieren“ klicken; vorher werden nur cookielose, anonyme Signale gesendet. Zeigt uns zusammengefasst, welche Seiten nützlich sind. Anbieter ist Google; siehe die Datenschutzerklärung von Google.</td><td className="py-2">Wie von Google festgelegt, bis zu 2 Jahre</td></tr>
            <tr><td className="py-2 pr-4">Sicherheitsprüfung</td><td className="py-2 pr-4">Unbedingt erforderliches Cookie, gesetzt von unserem Hoster Vercel</td><td className="py-2 pr-4">Wird nur gesetzt, wenn unser Hoster prüfen muss, dass ein Besucher kein automatisierter Bot ist. Schützt die Website vor Missbrauch.</td><td className="py-2">Kurzlebig</td></tr>
          </tbody>
        </table>
      </div>
      <p>Unbedingt erforderliche Speicherung bedarf nach den britischen und EU-Cookie-Vorschriften (PECR und ePrivacy-Richtlinie) keiner Einwilligung.</p>

      <p>Analyse-Cookies erfordern Ihre Einwilligung und bleiben deshalb aus, bis Sie zustimmen. Sie können Ihre Auswahl jederzeit ändern: <ConsentSettingsButton locale="de" className="font-semibold text-brand-500 underline" />.</p>

      <H2>Cookies auf Partner-Websites</H2>
      <p>Wenn Sie auf einen Link zu einem Software-Anbieter klicken, verlassen Sie unsere Website. Der Anbieter oder das von ihm genutzte Affiliate-Netzwerk (etwa Reditus, Dub, Impact oder PartnerStack) kann eigene Cookies setzen, um zu erfassen, dass Sie von uns kommen, damit er uns eine Provision zahlen kann. Diese Cookies werden auf deren Websites gesetzt, gemäß deren Cookie- und Datenschutzrichtlinien, und sie bitten um Ihre Einwilligung, soweit das Gesetz es verlangt.</p>

      <H2>So steuern Sie die Speicherung</H2>
      <p>Sie können Cookies und lokalen Speicher in Ihren Browsereinstellungen löschen oder blockieren. Das Blockieren beeinträchtigt die Funktion der Website nicht, außer dass Ihre gespeicherte Merkliste nicht erhalten bleibt.</p>

      <H2>Änderungen und Kontakt</H2>
      <p>Sollten wir weitere Analyse- oder Werbe-Cookies einführen, aktualisieren wir zuerst diese Seite und bitten um Ihre Einwilligung, soweit erforderlich. Fragen: <Mail />. Siehe auch unsere <Link className="text-brand-500 underline" href="/de/datenschutz">Datenschutzerklärung</Link>.</p>
    </LegalPage>
    </>
  );
}
