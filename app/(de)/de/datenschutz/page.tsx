import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { H2, LegalPage, Mail, Operator } from "@/components/legal/LegalPage";

export const metadata: Metadata = seo("de", {
  title: "Datenschutzerklärung",
  description: "Welche personenbezogenen Daten YourGrowthTools erhebt, warum, wie lange wir sie speichern und welche Rechte Sie nach britischem und EU-Recht haben.",
  alternates: { canonical: "/de/datenschutz", languages: { en: "/privacy", de: "/de/datenschutz", "x-default": "/privacy" } },
});

export default function Datenschutz() {
  return (
    <>
    <JsonLd locale="de" crumbs={[{ name: "Datenschutz", path: "/de/datenschutz" }]} />
    <LegalPage
      locale="de"
      title="Datenschutzerklärung"
      intro={
        <>
          <p>Wir erheben so wenige personenbezogene Daten wie möglich. Sie können alle Vergleiche, den Tool-Finder und die Rechner ohne Konto nutzen und ohne uns Ihren Namen oder Ihre E-Mail-Adresse mitzuteilen.</p>
          <p className="mt-3 text-base text-slate-500">Diese Übersetzung dient der Information; bei Abweichungen ist die <Link className="text-brand-500 underline" href="/privacy" hrefLang="en">englische Fassung</Link> maßgeblich.</p>
        </>
      }
    >
      <H2>1. Wer für Ihre Daten verantwortlich ist</H2>
      <Operator locale="de" />
      <p>Wir sind Verantwortlicher für die in dieser Erklärung beschriebenen personenbezogenen Daten.</p>

      <H2>2. Was wir erheben und warum</H2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b border-slate-200"><th className="py-2 pr-4">Daten</th><th className="py-2 pr-4">Zweck</th><th className="py-2">Rechtsgrundlage</th></tr></thead>
          <tbody className="align-top">
            <tr className="border-b border-slate-100"><td className="py-2 pr-4">Ihre E-Mail-Adresse und der von Ihnen erstellte Tool-Plan, wenn Sie „Plan per E-Mail senden“ nutzen</td><td className="py-2 pr-4">Um Ihnen den angeforderten Plan zu senden. Marketing-E-Mails senden wir nur, wenn Sie dem gesondert zustimmen.</td><td className="py-2">Ihre Anfrage (vorvertragliche Maßnahmen) und, für etwaiges Marketing, Ihre Einwilligung</td></tr>
            <tr className="border-b border-slate-100"><td className="py-2 pr-4">Was Sie in den Tool-Finder eingeben</td><td className="py-2 pr-4">Um passende Tools anzuzeigen und um zu erfahren, nach welchen Tools gesucht wird, die wir noch nicht abdecken. E-Mail-Adressen und Telefonnummern werden automatisch entfernt, bevor etwas gespeichert wird.</td><td className="py-2">Berechtigte Interessen (Betrieb und Verbesserung des Dienstes)</td></tr>
            <tr className="border-b border-slate-100"><td className="py-2 pr-4">Klicks auf ausgehende Partnerlinks: welches Tool, welche unserer Seiten, die verweisende Seite, Ihr Land (von unserem Hoster aus Ihrer IP-Adresse ermittelt) und der Zeitpunkt</td><td className="py-2 pr-4">Um zu messen, welche Seiten nützlich sind, und um Affiliate-Provisionen abzugleichen. Ihre IP-Adresse speichern wir nicht mit diesem Datensatz.</td><td className="py-2">Berechtigte Interessen</td></tr>
            <tr className="border-b border-slate-100"><td className="py-2 pr-4">Technische Daten, die unser Hosting-Anbieter erfasst: IP-Adresse, Browsertyp, aufgerufene Seiten, Zeitpunkt</td><td className="py-2 pr-4">Um die Website bereitzustellen, sie sicher zu halten und Missbrauch und Bots abzuwehren.</td><td className="py-2">Berechtigte Interessen (Sicherheit)</td></tr>
            <tr><td className="py-2 pr-4">E-Mails und Nachrichten über das Kontaktformular, die Sie uns senden</td><td className="py-2 pr-4">Um Ihnen zu antworten.</td><td className="py-2">Berechtigte Interessen</td></tr>
          </tbody>
        </table>
      </div>
      <p>Wir verwenden keine Werbetracker, wir verkaufen keine personenbezogenen Daten, und wir treffen keine automatisierten Entscheidungen, die Ihnen gegenüber rechtliche Wirkung entfalten oder Sie in ähnlicher Weise erheblich beeinträchtigen. Der Tool Match Score bewertet Software, nicht Sie.</p>

      <H2>3. Ihre Merkliste bleibt auf Ihrem Gerät</H2>
      <p>Wenn Sie Tools auf einer Merkliste speichern, wird die Liste im lokalen Speicher (Local Storage) Ihres Browsers abgelegt. Sie erreicht nie unsere Server, und Sie können sie jederzeit in Ihren Browsereinstellungen löschen. Siehe unsere <Link className="text-brand-500 underline" href="/de/cookies">Cookie-Richtlinie</Link>.</p>

      <H2>4. An wen wir Daten weitergeben</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li><strong>Vercel Inc.</strong> hostet die Website und speichert unsere Server-Logs. Vercel handelt als unser Auftragsverarbeiter.</li>
        <li><strong>Upstash Inc.</strong> speichert anonyme Tageszählungen (Klicks pro Tool, Seite und Land; Suchanfragen pro Bedarf; Suchanfragen, für die wir kein passendes Tool fanden, mit entfernten E-Mail-Adressen und Telefonnummern). Keine IP-Adressen oder Cookies. Upstash handelt als unser Auftragsverarbeiter.</li>
        <li><strong>E-Mail-Dienstleister</strong>, die wir gegebenenfalls nutzen, um den von Ihnen angeforderten Plan zu versenden. Sie handeln als unsere Auftragsverarbeiter.</li>
        <li><strong>Formspree Inc.</strong> (USA) empfängt die Nachrichten, die Sie über unser Kontaktformular senden, sowie Ihre Plan-Anfragen und leitet sie an unser Postfach weiter. Formspree handelt als unser Auftragsverarbeiter.</li>
        <li><strong>Google (Google Tag Manager und Analyse).</strong> Das Google-Tag läuft mit dem Google Consent Mode. Wenn Sie Analyse-Cookies akzeptieren, werden Nutzungsdaten wie aufgerufene Seiten, Gerät und ungefährer Standort erhoben, gemäß der Datenschutzerklärung von Google. Andernfalls werden nur cookielose, anonyme Signale ohne Cookies und ohne Werbenutzung gesendet. Sie können Ihre Einwilligung jederzeit auf unserer Seite <Link className="text-brand-500 underline" href="/de/cookies">Cookie-Richtlinie</Link> widerrufen.</li>
        <li><strong>Software-Anbieter und Affiliate-Netzwerke.</strong> Wenn Sie auf einen Partnerlink klicken, verlassen Sie unsere Website. Der Anbieter oder das von ihm genutzte Affiliate-Netzwerk (zum Beispiel Impact, Reditus oder Dub) kann erfassen, dass Sie von uns kommen, in der Regel mit eigenen Cookies. Wir geben weder Ihre E-Mail-Adresse noch Ihre Eingaben im Tool-Finder an sie weiter. Es gelten deren eigene Datenschutzerklärungen.</li>
        <li><strong>Behörden</strong>, wenn das Gesetz es verlangt.</li>
      </ul>

      <H2>5. Internationale Datenübermittlungen</H2>
      <p>Unser Hoster und Formspree können Daten in den USA und anderen Ländern verarbeiten. Wenn Daten das Vereinigte Königreich oder den EWR verlassen, stützen wir uns auf gesetzlich anerkannte Garantien, etwa das UK International Data Transfer Addendum, die EU-Standardvertragsklauseln oder das EU-US Data Privacy Framework und dessen britische Erweiterung (UK Extension).</p>

      <H2>6. Wie lange wir Daten speichern</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li>Server-, Such- und Klick-Logs: höchstens 12 Monate, in der Regel deutlich kürzer, da unser Hoster Logs automatisch löscht.</li>
        <li>Anonyme Tageszählungen: werden nach 90 Tagen automatisch gelöscht.</li>
        <li>E-Mail-Adressen aus „Plan per E-Mail senden“: bis Sie uns um Löschung bitten, höchstens jedoch 24 Monate nach Ihrem letzten Kontakt.</li>
        <li>E-Mails, die Sie uns senden: so lange, wie es zur Bearbeitung Ihrer Nachricht erforderlich ist, höchstens 24 Monate.</li>
      </ul>

      <H2>7. Ihre Rechte</H2>
      <p>Nach britischem und EU-Datenschutzrecht (UK GDPR und DSGVO) können Sie von uns verlangen, Ihnen eine Kopie Ihrer Daten zu geben, sie zu berichtigen, zu löschen, ihre Verarbeitung einzuschränken oder ihr zu widersprechen und sie in einem übertragbaren Format zu erhalten. Soweit wir uns auf eine Einwilligung stützen, können Sie diese jederzeit widerrufen. Wenn Sie sich in der Türkei befinden, gewährt Ihnen das Gesetz zum Schutz personenbezogener Daten (KVKK) ähnliche Rechte.</p>
      <p>Schreiben Sie an <Mail />, um eines dieser Rechte auszuüben. Wir antworten innerhalb eines Monats. Sie können sich auch beim britischen Information Commissioner’s Office (ico.org.uk) oder bei Ihrer örtlichen Datenschutzaufsichtsbehörde beschweren.</p>

      <H2>8. Kinder</H2>
      <p>Die Website richtet sich an Unternehmen und nicht an Personen unter 18 Jahren. Wir erheben nicht wissentlich Daten von Kindern.</p>

      <H2>9. Änderungen dieser Erklärung</H2>
      <p>Wenn sich ändert, wie wir Daten verwenden, aktualisieren wir diese Seite und das Datum oben. Über wesentliche Änderungen, die Personen betreffen, die uns ihre E-Mail-Adresse gegeben haben, informieren wir diese per E-Mail.</p>

      <H2>10. Kontakt</H2>
      <p>Fragen zum Datenschutz: <Mail />. Website: {site.url}.</p>
    </LegalPage>
    </>
  );
}
