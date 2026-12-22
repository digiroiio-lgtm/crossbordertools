/**
 * German versions of selected "Best X" guides. Each is a translation of the English guide
 * (data/guides.ts, linked by `en`) — same tools, same ranking (lib/guides.ts rankGuide), same
 * verified facts. tests/de.test.ts checks every amount and percentage against the English data.
 */
import type { Faq } from "@/data/seo";

export interface GuideDe {
  /** German URL slug under /de/beste/. */
  slug: string;
  /** Slug of the English guide this translates. */
  en: string;
  /** <title> without year and site name; with " 2027 | YourGrowthTools" it must stay ≤ 70 characters. */
  title: string;
  h1: string;
  /** Meta description, ≤ 160 characters. */
  description: string;
  intro: string;
  howToChoose: { title: string; text: string }[];
  faqs: Faq[];
  /** Link to the account eligibility check (banking/payment guides). */
  eligibilityCta?: boolean;
}

export const guidesDe: GuideDe[] = [
  {
    slug: "geschaeftskonto-ohne-wohnsitz",
    en: "business-bank-account-non-residents",
    title: "Geschäftskonto ohne Wohnsitz: Top-Anbieter",
    h1: "Die besten Geschäftskonten für Gründer ohne Wohnsitz",
    description: "Geschäftskonto aus dem Ausland eröffnen: Wise, Airwallex, Revolut Business, Payoneer und Mercury im Vergleich nach Sitzland, Gebühren und Limits.",
    intro: "Bei einem Online-Geschäftskonto zählt vor allem, wo Ihr Unternehmen registriert ist, nicht wo Sie wohnen. Mercury eröffnet Konten online ohne US-Staatsbürgerschaft oder Wohnsitz, das Unternehmen muss aber in den USA registriert sein. Wise und Airwallex nehmen Unternehmen aus vielen Ländern an, aber nicht aus der Türkei oder den VAE; Payoneer steht Unternehmen aus der Türkei, UK, der EU, den USA und den VAE offen.",
    howToChoose: [
      { title: "Beginnen Sie mit dem Sitzland Ihres Unternehmens", text: "Jeder Anbieter entscheidet nach dem Land, in dem Ihr Unternehmen registriert ist. Prüfen Sie bei jedem Anbieter unten die Zeile „Nicht verfügbar für“, bevor Sie sich bewerben." },
      { title: "Vollbank oder Zahlungskonto?", text: "Wise und Payoneer verwahren und bewegen Geld, sind aber keine Vollbanken und vergeben keine Kredite. Mercury bietet US-Geschäftskonten; Revolut Business und Airwallex ergänzen Karten und Zahlungsannahme." },
      { title: "Welche Währungen brauchen Sie?", text: "Wenn Sie in mehreren Währungen fakturieren, zählen lokale Kontodaten: Wise bietet sie in 22 Währungen, Airwallex in mehr als 20. Mercury-Konten laufen in USD." },
      { title: "Vergleichen Sie die Wechselkurskosten, nicht nur die Monatsgebühr", text: "Wise rechnet ab 0,23 % um; Revolut berechnet 0,6 %, sobald das Kontingent Ihres Tarifs aufgebraucht ist; Mercury berechnet 1 % bei Überweisungen in anderen Währungen als USD. Bei hohen Volumen wiegen die Umrechnungskosten schwerer als das Abo." },
    ],
    faqs: [
      { q: "Kann man ohne Wohnsitz online ein Geschäftskonto eröffnen?", a: "Ja, bei Online-Anbietern. Geprüft wird, wo Ihr Unternehmen registriert ist. Mercury nimmt Inhaber ohne US-Wohnsitz an, deren Unternehmen in den USA registriert ist; Wise, Airwallex und Revolut Business nehmen Unternehmen aus unterstützten Ländern an." },
      { q: "Welches Geschäftskonto funktioniert für ein Unternehmen aus der Türkei oder den VAE?", a: "Von den Anbietern hier steht Payoneer Unternehmen aus der Türkei und den VAE offen. Wise, Airwallex und Revolut Business nehmen dort registrierte Unternehmen nicht an (geprüft im Dezember 2026)." },
      { q: "Brauche ich ein US-Unternehmen für ein Mercury-Konto?", a: "Ja. Mercury verlangt ein in den USA gegründetes und registriertes Unternehmen mit bestehender oder geplanter Geschäftstätigkeit in den USA. US-Staatsbürgerschaft oder Wohnsitz sind nicht nötig." },
      { q: "Welches Konto hat die niedrigsten Wechselkursgebühren?", a: "Wise nutzt den Mittelkurs, rechnet ab 0,23 % um und weist die Gebühr separat aus. Revolut Business enthält jeden Monat ein Kontingent zum Interbankenkurs und berechnet danach 0,6 %." },
    ],
    eligibilityCta: true,
  },
  {
    slug: "auftragnehmer-im-ausland-bezahlen",
    en: "pay-international-contractors",
    title: "Auftragnehmer im Ausland bezahlen: Top-Tools",
    h1: "Die besten Wege, Auftragnehmer im Ausland zu bezahlen",
    description: "Freelancer und Auftragnehmer im Ausland bezahlen: Deel, Remote, Oyster, Papaya Global, Upwork, RemotePeople und Gusto im Vergleich. Kosten und Abdeckung.",
    intro: "Eine Plattform für Auftragnehmer übernimmt Verträge, Rechnungen und Auszahlungen in der Währung des Auftragnehmers. Remote und Oyster starten bei 29 $ pro Monat und Auftragnehmer, Deel bei 49 $; die Auftragnehmer-Verwaltung von Papaya Global kostet keine Monatsgebühr pro Auftragnehmer. Wenn Sie über einen Marktplatz beauftragen, berechnet Upwork im Basic-Tarif statt einer Monatsgebühr 5 % pro Zahlung.",
    howToChoose: [
      { title: "Auftragnehmer oder Angestellter?", text: "Wer nur für Sie und nach Ihrem Zeitplan arbeitet, kann in seinem Land rechtlich als Angestellter gelten. Dann ist ein Employer of Record (EOR) die richtige Wahl; alle Plattformen hier außer Upwork und Gusto bieten auch EOR an." },
      { title: "Vergleichen Sie die Kosten pro aktivem Auftragnehmer", text: "Remote berechnet nur Auftragnehmer, die im Monat aktiv waren, und Oyster ist die ersten 30 Tage kostenlos. Upwork berechnet einen Prozentsatz jeder Zahlung statt einer Monatsgebühr." },
      { title: "Prüfen Sie, wo Ihr Unternehmen registriert ist", text: "Gusto ist nur für in den USA registrierte Unternehmen mit US-Girokonto. Die anderen Plattformen nehmen Unternehmen aus den meisten Ländern an." },
      { title: "Schutz bei Scheinselbstständigkeit", text: "Remote Contractor Management Plus bietet eine Absicherung gegen Fehlklassifizierung von bis zu 100.000 $ pro Auftragnehmer." },
    ],
    faqs: [
      { q: "Was ist der günstigste Weg, Auftragnehmer im Ausland zu bezahlen?", a: "Die Auftragnehmer-Verwaltung von Papaya Global kostet 0 $ pro Auftragnehmer ohne Monatsgebühr, Remote und Oyster starten bei 29 $. Gusto hat für internationale Zahlungen keine monatliche Gebühr pro Auftragnehmer, ist aber nur für US-Unternehmen (geprüft im Dezember 2026)." },
      { q: "Deel oder Remote für Auftragnehmer?", a: "Remote startet bei 29 $ pro Monat und Auftragnehmer und berechnet nur aktive Auftragnehmer; Deel startet bei 49 $ und ist monatlich kündbar. Beide bieten auch Employer of Record, falls ein Auftragnehmer zum Angestellten wird." },
      { q: "Kann ich Auftragnehmer auch über ein Geschäftskonto bezahlen?", a: "Ja. Ein Mehrwährungskonto wie Wise Business kann Auftragnehmer direkt mit niedrigen Wechselkursgebühren bezahlen, aber Verträge, Rechnungen und Compliance übernehmen Sie dann selbst." },
      { q: "Was ist eine Plattform für globale Auftragnehmer-Zahlungen?", a: "Ein Dienst, der Verträge, Rechnungen und Auszahlungen für Auftragnehmer in vielen Ländern in ihrer eigenen Währung über ein Dashboard abwickelt. Deel, Remote, Oyster und Papaya Global arbeiten so und bieten auch Employer of Record; Upwork bezahlt Freelancer, die Sie über den Marktplatz beauftragen." },
      { q: "Wie bezahlen Unternehmen internationale Auftragnehmer?", a: "Die meisten nutzen eine Auftragnehmer-Plattform, die Verträge, Rechnungen und Auszahlungen in der Währung des Auftragnehmers abwickelt, einen Freelancer-Marktplatz wie Upwork (5 % Gebühr pro Zahlung im Basic-Tarif) oder ein Mehrwährungskonto wie Wise Business für direkte Überweisungen." },
      { q: "Soll ich jemanden im Ausland als Angestellten (EOR) oder als Auftragnehmer beschäftigen?", a: "Wenn die Person nur für Sie und nach Ihrem Zeitplan arbeitet, kann das Land sie als Angestellte einstufen; dann nutzen Sie einen Employer of Record. Das kostet mehr: Deel, Remote und Oyster starten bei 599 $ pro Mitarbeiter und Monat und Papaya Global bei 499 $, während die Auftragnehmer-Verwaltung zwischen 0 $ (Papaya Global) und 49 $ pro Monat und Auftragnehmer kostet." },
    ],
  },
  {
    slug: "rechnungsprogramm",
    en: "invoicing-software",
    title: "Die besten Rechnungsprogramme für KMU",
    h1: "Die besten Rechnungsprogramme für kleine Unternehmen",
    description: "Rechnungen schreiben und schneller bezahlt werden: Zoho Books, Xero, QuickBooks, Square, BILL und Sage im Vergleich. Gratis-Tarife, Länder, geprüfte Preise.",
    intro: "Rechnungssoftware erstellt und versendet Rechnungen, mahnt verspätete Zahlungen an und verbucht sie. Zoho Books hat einen kostenlosen Tarif mit Rechnungen, Ausgaben und Bankabgleich; bei Square starten Sie kostenlos und zahlen nur Transaktionsgebühren, wenn Kunden bezahlen; Xero und QuickBooks verbinden Rechnungen mit vollständiger Buchhaltung.",
    howToChoose: [
      { title: "Nur Rechnungen oder komplette Buchhaltung?", text: "Wenn Sie auch Steuererklärungen und Berichte brauchen, wählen Sie eine Buchhaltungsplattform mit integrierten Rechnungen, etwa Xero, QuickBooks, Zoho Books oder Sage." },
      { title: "Prüfen Sie Ihr Land", text: "BILL ist nur für US-Organisationen, Sage ist für das britische Steuersystem gebaut. Die Kartenzahlung von Square funktioniert nur in unterstützten Ländern; Unternehmen aus der Türkei, Deutschland oder den VAE können sie nicht nutzen." },
      { title: "Wie bezahlen Ihre Kunden?", text: "Square nimmt Kartenzahlungen auf Rechnungen an; BILL wickelt Zahlungen an und von Lieferanten per ACH, Karte oder internationaler Überweisung ab." },
      { title: "Planen Sie für säumige Zahler", text: "BILL bietet wiederkehrende Rechnungen und Zahlungserinnerungen, und Sage Copilot entwirft in jedem Tarif Zahlungserinnerungen." },
    ],
    faqs: [
      { q: "Was ist das beste kostenlose Rechnungsprogramm?", a: "Der kostenlose Tarif von Zoho Books umfasst Rechnungen, Ausgaben und Bankabgleich für 1 Nutzer plus Ihren Steuerberater. Square hat im kostenlosen Tarif keine Monatsgebühr; Sie zahlen Transaktionsgebühren, wenn Kunden per Karte bezahlen." },
      { q: "Welches Rechnungsprogramm eignet sich für britische Unternehmen?", a: "Xero und Sage sind beide für britische Unternehmen gebaut, mit Umsatzsteuererklärungen nach Making Tax Digital. Xero startet bei 18 £ pro Monat zzgl. MwSt., Sage bei 20 £ pro Monat zzgl. MwSt. (geprüft im Dezember 2026)." },
      { q: "Welches Rechnungsprogramm eignet sich für US-Unternehmen?", a: "QuickBooks ist für viele US-Unternehmen der Standard, Simple Start ab 38 $ pro Monat. BILL passt zu US-Unternehmen mit vielen Lieferantenzahlungen, ab 49 $ pro Nutzer und Monat." },
    ],
  },
  {
    slug: "e-mail-marketing-onlineshop",
    en: "ecommerce-email-marketing",
    title: "E-Mail-Marketing für Onlineshops: Top-Tools",
    h1: "Die beste E-Mail-Marketing-Software für Onlineshops",
    description: "E-Mail-Marketing für Onlineshops im Vergleich: Omnisend, MailerLite, Privy, Brevo, ActiveCampaign und rapidmail. Gratis-Tarife, Shop-Anbindung, Preise.",
    intro: "Ein Onlineshop braucht E-Mail-Marketing, das mit dem Shop verbunden ist, damit Warenkorbabbrecher-, Willkommens- und Nachkauf-E-Mails automatisch verschickt werden. Omnisend verbindet sich mit einem Klick mit Shopify, WooCommerce, BigCommerce und Wix und hat einen kostenlosen Tarif für 250 Kontakte. Der kostenlose Tarif von MailerLite umfasst 250 Abonnenten; Brevo verschickt im kostenlosen Tarif 300 E-Mails pro Tag.",
    howToChoose: [
      { title: "Prüfen Sie zuerst die Shop-Anbindung", text: "Fertige E-Commerce-Automatisierungen funktionieren nur, wenn das Tool Bestellungen und Produkte aus Ihrer Plattform synchronisiert. Omnisend bietet Ein-Klick-Verbindungen zu Shopify, WooCommerce, BigCommerce und Wix; Privy synchronisiert nativ mit Shopify, BigCommerce und Wix." },
      { title: "Wollen Sie auch SMS?", text: "Omnisend, Brevo und Privy verschicken neben E-Mails auch SMS. SMS von Privy funktionieren derzeit nur in den USA und Kanada, und der kostenlose Tarif von Omnisend enthält keine SMS." },
      { title: "Preis nach Listengröße", text: "Die meisten Tools rechnen nach Kontakten oder Abonnenten ab. Vergleichen Sie den Tarif, der zu Ihrer Liste in 12 Monaten passt, nicht zur heutigen." },
      { title: "Wo Ihre Daten liegen", text: "Wenn Sie in Europa verkaufen: Brevo (Frankreich) hostet Daten in der EU, und rapidmail betreibt seine Server ausschließlich in Deutschland." },
    ],
    faqs: [
      { q: "Was ist die beste E-Mail-Marketing-Software für Shopify-Shops?", a: "Omnisend ist für Onlineshops gebaut und verbindet sich mit einem Klick mit Shopify, mit fertigen E-Commerce-Automatisierungen schon im kostenlosen Tarif. MailerLite und Brevo sind günstigere Allrounder; Privy kombiniert Pop-ups, E-Mail und SMS." },
      { q: "Gibt es kostenlose E-Mail-Marketing-Software für Onlineshops?", a: "Ja. Der kostenlose Tarif von Omnisend umfasst 250 Kontakte und 500 E-Mails pro Monat, der von MailerLite 250 Abonnenten und 2.500 E-Mails pro Monat, und Brevo verschickt bis zu 300 E-Mails pro Tag (geprüft im Dezember 2026)." },
      { q: "Welche Tools verschicken E-Mail und SMS?", a: "Omnisend, Brevo und Privy. Omnisend berechnet SMS pro Nachricht je nach Land; Privy enthält 250 SMS-Credits pro Monat, verschickt SMS aber derzeit nur in den USA und Kanada." },
      { q: "Welches E-Mail-Marketing-Tool ist für einen kleinen Onlineshop am günstigsten?", a: "Die bezahlten Tarife von MailerLite starten bei 10,80 $ pro Monat bei jährlicher Abrechnung (12 $ monatlich), und der Gratis-Tarif umfasst 250 Abonnenten. Der Gratis-Tarif von Omnisend enthält E-Commerce-Automatisierungen für 250 Kontakte; bezahlte Tarife starten bei 16 $ pro Monat." },
    ],
  },
  {
    slug: "e-signatur-software",
    en: "e-signature-software",
    title: "Die beste E-Signatur-Software für KMU",
    h1: "Die beste E-Signatur-Software für kleine Unternehmen",
    description: "Verträge online unterschreiben: SignNow, Signeasy und Oneflow im Vergleich. eIDAS, EU-eIDs, Nutzerlimits und geprüfte Preise.",
    intro: "E-Signatur-Software verschickt Dokumente zur Online-Unterschrift, mit Prüfprotokoll. SignNow startet bei 8 $ pro Monat bei jährlicher Abrechnung, mit unbegrenzten Nutzern; mit Signeasy unterschreiben Sie direkt in Gmail, Google Docs und Microsoft-Apps; Oneflow ist ein komplettes Vertragsmanagement für europäische Teams, mit EU-eIDs wie BankID und MitID.",
    howToChoose: [
      { title: "Wie viele Verträge pro Jahr?", text: "Die SignNow-Tarife enthalten 100 Signatur-Einladungen pro Jahr, und der Personal-Tarif von Signeasy erlaubt 5 Umschläge pro Monat. Zählen Sie Ihr Volumen, bevor Sie wählen." },
      { title: "Ist die Signatur dort gültig, wo Sie unterschreiben?", text: "SignNow und Signeasy erfüllen eIDAS, UETA und ESIGN. Oneflow unterstützt EU-eIDs wie BankID, MitID, itsme und das deutsche Yes.com." },
      { title: "Nur unterschreiben oder komplettes Vertragsmanagement?", text: "Oneflow ergänzt Live-Bearbeitung, Kommentare, Freigaben und KI-Vertragsprüfung, startet aber bei 250 € pro Monat bei jährlicher Abrechnung." },
    ],
    faqs: [
      { q: "Was ist die günstigste E-Signatur-Software?", a: "Der Personal-Tarif von Signeasy startet bei 7 $ pro Monat und der Business-Tarif von SignNow bei 8 $ pro Monat, jeweils bei jährlicher Abrechnung. SignNow enthält unbegrenzte Nutzer (geprüft im Dezember 2026)." },
      { q: "Sind elektronische Signaturen rechtsgültig?", a: "In den meisten Ländern ja. SignNow und Signeasy geben an, eIDAS in der EU sowie ESIGN und UETA in den USA zu erfüllen. Manche Dokumente brauchen weiterhin eine qualifizierte oder handschriftliche Unterschrift, prüfen Sie daher die lokalen Regeln." },
      { q: "Welches E-Signatur-Tool eignet sich für europäische Unternehmen?", a: "Oneflow wird aus Schweden betrieben, ist nach ISO 27001 zertifiziert und unterstützt EU-eIDs. Für einfaches Unterschreiben erfüllen SignNow und Signeasy eIDAS." },
    ],
  },
  {
    slug: "cold-email-tools",
    en: "cold-email-software",
    title: "Cold-E-Mail-Software für B2B: Top-Tools",
    h1: "Die beste Cold-E-Mail-Software für die B2B-Akquise",
    description: "Cold-E-Mail-Tools für die B2B-Akquise im Vergleich: Apollo, Woodpecker, Snov.io, Hunter, Salesflow und Buzz.ai. Geprüfte Preise, Limits, Zielgruppen.",
    intro: "Cold-E-Mail-Software findet Interessenten, verschickt personalisierte Sequenzen und stoppt, sobald jemand antwortet. Apollo und Hunter haben kostenlose Tarife für den Einstieg; Woodpecker startet bei 39 $ pro Monat für 5.000 E-Mails; Snov.io enthält in jedem Tarif unbegrenzte Team-Plätze und E-Mail-Warm-up. Wenn Sie auch LinkedIn-Schritte wollen, kombinieren Salesflow und Buzz.ai beide Kanäle. Instantly (47 $ pro Monat) und Smartlead (39 $ pro Monat) enthalten unbegrenzt viele E-Mail-Konten und Warm-up, und lemlist ergänzt LinkedIn und Anrufe ab 55 $ pro Monat bei jährlicher Abrechnung.",
    howToChoose: [
      { title: "Brauchen Sie Kontakte oder nur den Versand?", text: "Apollo, Hunter und Snov.io enthalten eine Kontaktdatenbank oder einen E-Mail-Finder, sodass Sie Listen in einem Tool aufbauen und versenden können. Woodpecker konzentriert sich auf Versand und Zustellbarkeit; kombinieren Sie es daher mit einer Listenquelle." },
      { title: "Schützen Sie Ihre Domain", text: "Versenden Sie von einer separaten Domain, wärmen Sie sie auf und halten Sie das tägliche Volumen anfangs niedrig. Woodpecker und Snov.io enthalten Warm-up in jedem Tarif." },
      { title: "Nur E-Mail oder auch LinkedIn?", text: "Salesflow und Buzz.ai ergänzen Ihre Sequenzen um LinkedIn-Schritte. Für Ihr Konto gelten weiterhin die Regeln von LinkedIn, halten Sie die Volumen daher zurückhaltend." },
      { title: "Rechnen Sie die echten Monatskosten", text: "Prüfen Sie, was jeder Tarif begrenzt: Credits, Versandvolumen, Plätze oder LinkedIn-Konten. Zusatzoptionen wie LinkedIn-Slots oder API-Zugang können den Preis stark verändern." },
    ],
    faqs: [
      { q: "Was ist die beste Cold-E-Mail-Software für kleine Unternehmen?", a: "Das hängt davon ab, ob Sie neben dem Versand auch Kontakte brauchen. Apollo und Hunter haben kostenlose Tarife und enthalten Kontaktdaten; Woodpecker ist auf Versand und Zustellbarkeit ausgelegt; Snov.io kombiniert Finden, Verifizieren und Versenden mit unbegrenzten Team-Plätzen. Unser Matcher sortiert sie für Ihre Situation." },
      { q: "Gibt es kostenlose Cold-E-Mail-Software?", a: "Apollo hat einen kostenlosen Tarif ohne zeitliche Begrenzung, und der kostenlose Tarif von Hunter enthält 50 Credits pro Monat. Kostenlose Tarife haben enge Limits; für ernsthafte Akquise brauchen Sie meist einen kostenpflichtigen Tarif." },
      { q: "Was kostet Cold-E-Mail-Software?", a: "Woodpecker startet bei 39 $ pro Monat für 5.000 E-Mails, Hunter bei 34 $ pro Monat bei jährlicher Abrechnung und Apollo bei 49 $ pro Nutzer und Monat bei jährlicher Abrechnung (geprüft im Dezember 2026). Tools mit LinkedIn-Automatisierung kosten mehr: Salesflow startet bei 99 $ pro Platz und Monat." },
      { q: "Sind Cold E-Mails legal?", a: "B2B-Cold-E-Mails sind in vielen Ländern erlaubt, wenn Sie relevante Geschäftskontakte ansprechen, sagen, wer Sie sind, und eine einfache Abmeldung anbieten. Die Regeln unterscheiden sich aber je nach Land (zum Beispiel DSGVO in der EU und PECR in UK). Prüfen Sie die Regeln der Länder, in die Sie E-Mails schicken." },
    ],
  },
  {
    slug: "ki-website-builder",
    en: "ai-website-builders",
    title: "Die besten KI-Website-Builder für KMU",
    h1: "Die besten KI-Website-Builder für kleine Unternehmen",
    description: "KI-Website-Builder im Vergleich: Wix, Durable, Lovable, Framer und Squarespace. Was die KI wirklich kann, geprüfte Preise, Gratis-Tarife und Limits.",
    intro: "Ein KI-Website-Builder entwirft Ihre Website aus einer kurzen Beschreibung, die Sie danach bearbeiten. Wix erstellt eine Website aus einem KI-Prompt, die Sie im Drag-and-drop-Editor verfeinern; Durable baut eine SEO-fähige Website mit CRM und Buchungen; Lovable erstellt Web-Apps und Websites per Chat. Wix, Durable, Lovable und Framer haben kostenlose Tarife; Squarespace bietet eine 14-tägige Testphase.",
    howToChoose: [
      { title: "Visitenkarten-Website, Onlineshop oder Web-App?", text: "Für die Website eines Dienstleisters sind Sie mit Durable und Wix am schnellsten online. Für einen Onlineshop verkaufen Wix (ab Core) und Squarespace online; Durable ist nicht für Shops ausgelegt. Für eine individuelle Web-App oder einen SaaS-Prototyp schreibt Lovable den Code für Sie." },
      { title: "Wie viel bearbeiten Sie selbst?", text: "Framer und Squarespace passen zu designorientierten Websites, an denen Sie laufend feilen. Durable ist ein No-Code-Tool mit begrenzten HTML-Anpassungen." },
      { title: "Prüfen Sie, was der kostenlose Tarif erlaubt", text: "Kostenlose Tarife nutzen meist die Domain oder das Badge des Anbieters. Eine eigene Domain braucht bei Wix, Framer und Lovable einen kostenpflichtigen Tarif; die kostenlose Website von Durable ist eine private Vorschau." },
      { title: "Planen Sie weitere Sprachen ein", text: "Die Lokalisierungs-Zusatzoption von Framer und der Grow-Tarif von Durable übersetzen Ihre Website. Das ist wichtig, wenn Sie ins Ausland verkaufen." },
    ],
    faqs: [
      { q: "Was ist der beste KI-Website-Builder?", a: "Für die meisten kleinen Unternehmen ist Wix der sicherste Allrounder: Ein KI-Prompt erstellt die Website, und Editor, Hosting, Zahlungen und Buchungen sind integriert. Durable ist für lokale Dienstleister am schnellsten; Lovable ist die beste Wahl, wenn Sie eine Web-App brauchen und nicht nur Seiten." },
      { q: "Gibt es einen kostenlosen KI-Website-Builder?", a: "Wix, Durable, Lovable und Framer haben alle kostenlose Tarife. Kostenlose Websites nutzen die Adresse oder das Badge des Anbieters, und der kostenlose Tarif von Framer ist nur für nicht-kommerzielle Nutzung." },
      { q: "Was kostet ein KI-Website-Builder?", a: "Kostenpflichtige Tarife starten bei 10 $ pro Monat bei Framer, 22 $ pro Monat bei Durable (jährliche Abrechnung), 25 $ pro Monat bei Lovable und 19 $ pro Monat bei Squarespace (jährliche Abrechnung); Wix startet bei etwa 17 $ pro Monat, je nach Standort (geprüft im Dezember 2026)." },
      { q: "Kann ein KI-Website-Builder einen Onlineshop betreiben?", a: "Wix (ab dem Core-Tarif) und Squarespace enthalten E-Commerce. Durable ist nicht für Onlineshops ausgelegt. Für einen größeren Shop sehen Sie sich unseren Vergleich der E-Commerce-Plattformen an." },
    ],
  },
  {
    slug: "e-mail-adressen-finden",
    en: "email-finder-tools",
    title: "E-Mail-Finder für den B2B-Vertrieb",
    h1: "Die besten E-Mail-Finder für den B2B-Vertrieb",
    description: "Geschäftliche E-Mail-Adressen finden und prüfen: Hunter, Snov.io, Apollo und EmailListVerify im Vergleich. Gratis-Credits, geprüfte Preise, Datenlimits.",
    intro: "Ein E-Mail-Finder ermittelt die geschäftliche E-Mail-Adresse einer Person aus Name und Unternehmen und prüft, ob sie zustellbar ist. Der kostenlose Tarif von Hunter bietet 50 Credits pro Monat; Snov.io nutzt ein gemeinsames Credit-Kontingent für Suche, Finden und Verifizierung; Apollo ergänzt eine Kontaktdatenbank, die Sie nach Branche, Land und Position filtern können. EmailListVerify bereinigt Listen vor dem Versand.",
    howToChoose: [
      { title: "Einzelne E-Mails finden oder ganze Listen aufbauen?", text: "Hunter und Snov.io sind am schnellsten, wenn Sie E-Mails nach Domain oder Name suchen. Apollo ist besser, wenn Sie eine Datenbank nach Branche, Land und Position durchsuchen müssen." },
      { title: "Vor dem Versand immer verifizieren", text: "Unzustellbare E-Mails schaden dem Ruf Ihrer Domain. Hunter und Snov.io verifizieren beim Finden; EmailListVerify bereinigt vorhandene Listen, mit 100 kostenlosen Verifizierungen zum Testen." },
      { title: "Prüfen Sie, wie Credits funktionieren", text: "Monatliche Credits werden bei Hunter nicht in den nächsten Monat übertragen, und der E-Mail-Finder von EmailListVerify verbraucht 5 Credits pro gefundener E-Mail. Schätzen Sie, wie viele Kontakte Sie pro Monat brauchen." },
    ],
    faqs: [
      { q: "Was ist der beste kostenlose E-Mail-Finder?", a: "Der kostenlose Tarif von Hunter bietet 50 Credits pro Monat mit unbegrenzten Teammitgliedern, und Apollo hat einen kostenlosen Tarif ohne zeitliche Begrenzung. Der kostenlose Testtarif von Snov.io enthält 50 Credits. Für regelmäßige Akquise brauchen alle drei einen kostenpflichtigen Tarif." },
      { q: "Wie genau sind E-Mail-Finder?", a: "Die Genauigkeit hängt von Land und Nische ab. Apollo weist darauf hin, dass die Datenqualität je nach Land und Branche schwankt; verifizieren Sie E-Mails daher vor dem Versand und prüfen Sie die Bounces Ihrer ersten Kampagnen." },
      { q: "Kann ich E-Mails von Importeuren oder Händlern im Ausland finden?", a: "Ja. Hunter, Snov.io und Apollo eignen sich alle, um Kontakte bei ausländischen Importeuren und Händlern zu finden. Um die Käufer selbst anhand von Frachtdaten zu finden, sehen Sie sich unsere Tools für Export- und Handelsdaten an." },
    ],
  },
  {
    slug: "whatsapp-marketing-tools",
    en: "whatsapp-business-tools",
    title: "WhatsApp-Business-Tools für Marketing",
    h1: "Die besten WhatsApp-Business-Tools für Marketing und Support",
    description: "WhatsApp-Broadcasts, Chatbots und Team-Postfach im Vergleich: WATI, ManyChat, Heyy, Brevo, Chatbase und Algomo. Nachrichtengebühren, Tarife und Limits.",
    intro: "Die kostenlose WhatsApp-Business-App funktioniert für ein Telefon. Für Broadcasts, einen Chatbot oder eine Nummer, die ein ganzes Team nutzt, brauchen Sie ein Tool auf der WhatsApp Business Platform. WATI läuft auf der offiziellen Plattform mit Broadcasts, Chatbots und gemeinsamem Postfach; ManyChat und Heyy bauen Automatisierungen für WhatsApp, Instagram und Messenger. Die Nachrichtengebühren von WhatsApp kommen zu diesen Tarifen hinzu.",
    howToChoose: [
      { title: "Marketing-Broadcasts oder Support-Chats?", text: "WATI und Brevo sind bei Kampagnen und Broadcasts am stärksten. Chatbase und Algomo sind KI-Support-Agenten, die auch auf WhatsApp antworten." },
      { title: "Planen Sie die Nachrichtengebühren ein", text: "WhatsApp berechnet pro Nachricht, und der Preis hängt vom Land des Empfängers ab. WATI und Heyy weisen diese Gebühren als Zusatzkosten zum Tarif aus." },
      { title: "Prüfen Sie, welcher Tarif WhatsApp enthält", text: "Bei ManyChat braucht WhatsApp den Pro-Tarif; WhatsApp-Kampagnen von Brevo starten mit dem Professional-Tarif; der kostenlose Tarif von Algomo hat keinen WhatsApp-Kanal." },
      { title: "Ein Postfach für alle Kanäle", text: "Wenn Kunden Ihnen auch über Instagram und Messenger schreiben, bearbeiten Heyy und ManyChat diese Nachrichten im selben Builder." },
    ],
    faqs: [
      { q: "Was ist das beste WhatsApp-Business-Tool?", a: "Für Broadcasts, Chatbots und ein Team-Postfach auf der offiziellen WhatsApp Business Platform ist WATI am vollständigsten. ManyChat passt zu Marken, die auch Instagram automatisieren; Chatbase und Algomo passen zum KI-Kundensupport." },
      { q: "Was kostet ein WhatsApp-Business-Tool?", a: "WATI startet bei 59 $ pro Monat bei jährlicher Abrechnung, Heyy bei 41 $ pro Monat bei jährlicher Abrechnung und die kostenpflichtigen Tarife von ManyChat bei 14 $ pro Monat bei jährlicher Abrechnung, wobei WhatsApp ManyChat Pro voraussetzt. Die Nachrichtengebühren von WhatsApp kommen hinzu (geprüft im Dezember 2026)." },
      { q: "Kann ich WhatsApp-Broadcasts verschicken, ohne gesperrt zu werden?", a: "Nutzen Sie ein Tool auf der offiziellen WhatsApp Business Platform, schreiben Sie nur Personen an, die eingewilligt haben, und verwenden Sie genehmigte Vorlagen." },
    ],
  },
  {
    slug: "social-media-planer",
    en: "social-media-scheduling-tools",
    title: "Die besten Social-Media-Planer",
    h1: "Die besten Tools zur Planung von Social-Media-Beiträgen",
    description: "Social-Media-Planer im Vergleich: Buffer, Hootsuite, SocialDesk, Sintra und mehr. Gratis-Tarife, Posteingang für Kommentare und DMs, Social Listening, Preise.",
    intro: "Mit einem Planungstool planen Sie Beiträge für jedes Netzwerk in einem Kalender. Buffer hat einen kostenlosen Tarif für 3 Kanäle und kostenpflichtige Tarife ab 5 $ pro Kanal und Monat; Hootsuite ergänzt ab dem Standard-Tarif ein gemeinsames Postfach und Social Listening. Sintra und Marblism sind KI-Assistenten, die als Teil eines größeren Pakets Inhalte für Sie schreiben und veröffentlichen.",
    howToChoose: [
      { title: "Nur planen oder auch zuhören?", text: "Buffer deckt Planung, KI-Entwürfe und einfache Analysen zu einem niedrigen Preis ab. Hootsuite ergänzt ab dem Standard-Tarif ein Postfach für Kommentare und Nachrichten sowie Social Listening." },
      { title: "Preis pro Kanal oder pro Nutzer?", text: "Buffer berechnet pro verbundenem Kanal, Hootsuite pro Nutzer. Ein Solo-Gründer mit vielen Kanälen zahlt bei Buffer meist weniger; bei einem Team mit wenigen Kanälen fällt der Vergleich ausgeglichener aus." },
      { title: "Soll die KI für Sie posten?", text: "Der Social-Media-Helfer von Sintra und Sonny von Marblism entwerfen und veröffentlichen Inhalte für Sie, gebündelt mit weiteren KI-Helfern. Prüfen Sie die monatlichen Credits oder Arbeitskontingente." },
    ],
    faqs: [
      { q: "Welcher Social-Media-Planer hat auch Social Listening?", a: "Hootsuite: Sie können Erwähnungen Ihrer Marke, Ihrer Wettbewerber und Branchen-Keywords beobachten, mit längerem Verlauf und Benachrichtigungen in höheren Tarifen. Buffer sagt selbst, dass es kein eigenes Social-Listening-Tool hat, und auf den offiziellen Seiten der anderen Tools hier fanden wir keine Listening-Funktion (Dezember 2026)." },
      { q: "Welcher Social-Media-Planer hat einen Posteingang für Kommentare und Nachrichten?", a: "Hootsuite beantwortet Kommentare und DMs von Facebook, Instagram, WhatsApp, LinkedIn, X und TikTok in einem Posteingang. Der Posteingang von SocialDesk sammelt Kommentare aus sechs Netzwerken sowie DMs von Instagram, Facebook und X. Community von Buffer beantwortet Kommentare in jedem Tarif, auch im Gratis-Tarif; DMs sind noch in der Beta (offizielle Seiten, Dezember 2026)." },
      { q: "Was ist der beste kostenlose Social-Media-Planer?", a: "Der kostenlose Tarif von Buffer umfasst 3 Kanäle mit je 10 geplanten Beiträgen und enthält den AI Assistant (geprüft im Dezember 2026)." },
      { q: "Buffer oder Hootsuite?", a: "Buffer ist günstiger und einfacher für die Planung. Hootsuite kostet mehr, ergänzt ab dem Standard-Tarif aber ein gemeinsames Postfach und Social Listening mit Stimmungsanalyse. Der Essentials-Tarif von Hootsuite hat beides nicht." },
      { q: "Kann KI Social-Media-Beiträge für mich planen?", a: "Ja. Buffer und Hootsuite schreiben beide Bildunterschriften mit KI, und Buffer verbindet sich mit Claude und ChatGPT, um Beiträge zu entwerfen und zu planen. Sintra und Marblism gehen weiter und veröffentlichen Inhalte für Sie." },
    ],
  },
  {
    slug: "buchhaltung-onlineshop",
    en: "ecommerce-accounting-software",
    title: "Buchhaltungssoftware für Onlineshops",
    h1: "Die beste Buchhaltungssoftware für Onlinehändler",
    description: "Buchhaltung für Shopify-, Amazon- und Multichannel-Händler: Xero, QuickBooks, Zoho Books, Synder, Dext und Sage im Vergleich. Integrationen und Preise.",
    intro: "Die Buchhaltung im E-Commerce ist schwierig, weil jede Auszahlung Umsätze, Gebühren, Erstattungen und Währungen mischt. Die meisten Händler nutzen eine Buchhaltungsplattform wie Xero, QuickBooks oder Zoho Books plus ein Sync-Tool: Synder bucht Umsätze, Gebühren und Auszahlungen von 30+ Plattformen, darunter Shopify, Amazon, Stripe und PayPal, in Ihre Buchhaltung. Dext erfasst Lieferantenrechnungen und Belege.",
    howToChoose: [
      { title: "Wählen Sie die Plattform, die Ihr Steuerberater nutzt", text: "Xero ist bei britischen Steuerberatern beliebt, QuickBooks ist für viele US-Unternehmen der Standard, und Zoho Books hat lokale Versionen für UK, die USA, die VAE und Deutschland sowie einen kostenlosen Tarif." },
      { title: "Ergänzen Sie ein Sync-Tool, wenn Sie auf mehreren Kanälen verkaufen", text: "Synder gleicht Auszahlungen von Shopify, Amazon, Stripe, PayPal und weiteren Plattformen in QuickBooks, Xero, NetSuite oder Sage Intacct ab. Es braucht zusätzlich eine Buchhaltungsplattform." },
      { title: "Prüfen Sie Umsatzsteuer und Sales Tax", text: "Wenn Sie in UK umsatzsteuerpflichtig sind, reichen Xero, Sage und Zoho Books Umsatzsteuererklärungen nach Making Tax Digital ein. Sage ist nur für das britische Steuersystem gebaut." },
    ],
    faqs: [
      { q: "Was ist die beste Buchhaltungssoftware für Shopify-Händler?", a: "Xero, QuickBooks und Zoho Books verbinden sich alle mit Shopify. Wenn Sie auf mehreren Kanälen verkaufen, ergänzen Sie Synder, damit Umsätze, Gebühren und Erstattungen jeder Auszahlung korrekt gebucht werden." },
      { q: "Gibt es kostenlose Buchhaltungssoftware für E-Commerce?", a: "Zoho Books hat einen kostenlosen Tarif für 1 Nutzer plus Ihren Steuerberater, mit Rechnungen, Ausgaben und Bankabgleich. Die Lagersynchronisierung mit Amazon, Etsy, eBay und Shopify braucht den Elite-Tarif." },
      { q: "Brauche ich Synder, wenn ich Xero oder QuickBooks nutze?", a: "Nicht bei wenigen Bestellungen. Bei vielen Bestellungen über Shopify, Amazon, Stripe oder PayPal spart Synder den manuellen Abgleich. Der Basic-Tarif umfasst 500 synchronisierte Transaktionen pro Monat." },
    ],
  },
  {
    slug: "spesenmanagement",
    en: "expense-management-software",
    title: "Spesenmanagement und Firmenkarten: Top-Tools",
    h1: "Die beste Software für Spesenmanagement und Firmenkarten",
    description: "Firmenkarten und Spesen-Tools im Vergleich: Soldo, Navan, Revolut Business, Airwallex, Mercury und Dext. Wer sich anmelden kann, Belegerfassung, Preise.",
    intro: "Spesensoftware gibt Ihrem Team Firmenkarten mit Limits, sammelt Belege und überträgt die Ausgaben in Ihre Buchhaltung. Navan ist für Unternehmen bis 300 Mitarbeitende kostenlos und enthält das Spesenmanagement für 5 Nutzer; Soldo gibt Prepaid-Karten mit Regeln pro Karte für Unternehmen aus UK und der EU aus; Revolut Business und Airwallex enthalten Karten zu ihren Geschäftskonten. Pleo startet bei 8 £ pro Nutzer und Monat für Teams in UK und der EU, Ramp hat einen kostenlosen Tarif für in den USA registrierte Unternehmen, und Dext erfasst Belege und Lieferantenrechnungen automatisch.",
    howToChoose: [
      { title: "Karten vom Geschäftskonto oder ein separates Tool?", text: "Revolut Business, Airwallex und Mercury geben Karten direkt zu Ihrem Geschäftskonto aus. Soldo arbeitet neben Ihrer Hausbank, mit Prepaid-Karten, die Sie aufladen." },
      { title: "Wer sich anmelden kann", text: "Soldo ist nur für Kapitalgesellschaften in UK oder der EU/dem EWR, Pleo für UK, die EU und die USA, Ramp und Mercury nur für in den USA registrierte Unternehmen, und Revolut und Airwallex nehmen keine in der Türkei oder den VAE registrierten Unternehmen an." },
      { title: "Viel unterwegs?", text: "Navan verbindet Reisebuchung mit Spesen, Tagespauschalen und Kilometergeld in 45+ Ländern." },
      { title: "Belege und Buchhaltung", text: "Dext liest Daten aus Belegen und Rechnungen aus und überträgt sie an Xero, QuickBooks, Sage, FreeAgent und Zoho Books." },
    ],
    faqs: [
      { q: "Was ist die beste Spesensoftware für kleine Unternehmen?", a: "Wenn Ihr Geschäftskonto bereits bei Revolut Business, Airwallex oder Mercury liegt, beginnen Sie mit deren integrierten Karten. Für Teams in UK und der EU, die Prepaid-Karten mit strengen Regeln wollen, passt Soldo; für Teams, die viel reisen, Navan." },
      { q: "Gibt es kostenlose Spesensoftware?", a: "Navan ist für Unternehmen bis 300 Mitarbeitende kostenlos; das Spesenmanagement ist für die ersten 5 Nutzer kostenlos und kostet danach 15 $ pro Spesen-Nutzer und Monat. Der kostenlose Explore-Tarif von Airwallex enthält Mehrwährungs-Firmenkarten (geprüft im Dezember 2026)." },
      { q: "Wie höre ich auf, Belegen hinterherzulaufen?", a: "Nutzen Sie ein Tool mit Belegerfassung per App, etwa Soldo, Navan oder Dext, und verbinden Sie es mit Ihrer Buchhaltungssoftware, damit Belege den Transaktionen zugeordnet werden." },
    ],
    eligibilityCta: true,
  },
  {
    slug: "landingpage-builder",
    en: "landing-page-builders",
    title: "Die besten Landingpage-Builder",
    h1: "Die besten Landingpage-Builder für kleine Unternehmen",
    description: "Landingpage-Builder im Vergleich: Leadpages, Replo, Framer, Wix und MailerLite. A/B-Tests, Seiten per KI erstellen, Gratis-Tarife und geprüfte Preise.",
    intro: "Mit einem Landingpage-Builder veröffentlichen Sie eine einzelne Seite für eine Anzeige, ein Angebot oder einen Launch ohne Entwickler. Leadpages startet bei 29 $ pro Monat mit unbegrenztem Traffic und ergänzt im Grow-Tarif A/B-Tests; Replo baut Shop-Seiten aus einer Figma-Datei, einem Screenshot oder einer Live-URL; der kostenlose Tarif von MailerLite enthält neben E-Mail auch eine Landingpage.",
    howToChoose: [
      { title: "Brauchen Sie A/B-Tests?", text: "Leadpages bietet A/B-Tests ab dem Grow-Tarif; die Tarife Pro und Business dienen nur zum Veröffentlichen. Framer Pro bietet A/B-Tests als optionale Zusatzoption." },
      { title: "Sie verkaufen über Shopify?", text: "Replo ist für Shop-Seiten gebaut und funktioniert mit 30+ Shop-Plattformen, darunter Shopify und WooCommerce, aber kostenpflichtige Tarife starten bei 99 $ pro Monat bei jährlicher Abrechnung." },
      { title: "Mit kleinem Budget", text: "Der kostenlose Tarif von MailerLite enthält eine Landingpage, Anmeldeformulare und E-Mail-Automatisierungen. Framer und Wix haben ebenfalls kostenlose Tarife, der von Framer ist aber für nicht-kommerzielle Nutzung." },
      { title: "Wohin gehen die Leads?", text: "Leadpages schickt Leads an HubSpot, Salesforce, Mailchimp und 200+ weitere Tools. Prüfen Sie vor dem Bauen, ob Ihr CRM oder E-Mail-Tool unterstützt wird." },
    ],
    faqs: [
      { q: "Was ist der beste Landingpage-Builder?", a: "Für Kampagnenseiten mit A/B-Tests und vielen Integrationen Leadpages. Für Shopify- und D2C-Shopseiten Replo. Für designorientierte Startup-Seiten Framer. Wenn Sie auch E-Mail-Marketing brauchen, ist der Builder von MailerLite kostenlos dabei." },
      { q: "Gibt es einen kostenlosen Landingpage-Builder?", a: "Der kostenlose Tarif von MailerLite enthält eine Landingpage, Wix und Framer haben kostenlose Tarife (der von Framer nur für nicht-kommerzielle Nutzung), und der kostenlose Tarif von Replo ist eine einmalige Nutzung zum Ausprobieren." },
      { q: "Was kostet ein Landingpage-Builder?", a: "Leadpages startet bei 29 $ pro Monat, Framer bei 10 $ pro Monat und Replo bei 99 $ pro Monat bei jährlicher Abrechnung; Wix startet bei etwa 17 $ pro Monat, je nach Standort (geprüft im Dezember 2026)." },
    ],
  },
  {
    slug: "terminbuchung-software",
    en: "appointment-scheduling-software",
    title: "Die beste Software für Online-Terminbuchung",
    h1: "Die beste Terminbuchungssoftware für kleine Unternehmen",
    description: "Online-Terminbuchung im Vergleich: Cal.com, Square, Wix, Fillout und Durable. Gratis-Tarife, Bezahlung bei der Buchung, Zeitzonen und geprüfte Preise.",
    intro: "Terminbuchungssoftware gibt Kunden einen Buchungslink, prüft Ihren Kalender und verschickt Erinnerungen. Cal.com ist für Einzelpersonen kostenlos, mit unbegrenzten Links und Kalendern, und erkennt Zeitzonen automatisch; Square und Wix ergänzen Buchungen in einem Shop oder auf einer Website; der kostenlose Tarif von Fillout enthält Terminplanung und Zahlungen in Formularen.",
    howToChoose: [
      { title: "Nur ein Buchungslink oder eine ganze Website?", text: "Cal.com gibt Ihnen Buchungslinks, die Sie überall teilen können. Wix, Square und Durable integrieren Buchungen samt Zahlungen in eine Website, was zu Dienstleistern passt." },
      { title: "Bezahlung bei der Buchung", text: "Cal.com nimmt Zahlungen über Stripe und PayPal an; Fillout enthält Zahlungen im kostenlosen Tarif; Square nimmt Kartenzahlungen in seinen unterstützten Ländern an." },
      { title: "Kunden in anderen Zeitzonen", text: "Cal.com erkennt die Zeitzone jedes Besuchers automatisch, ideal für Kunden im Ausland." },
      { title: "Buchungen für ein Team", text: "Round-Robin und Routing-Formulare brauchen bei Cal.com den Teams-Tarif, ab 12 $ pro Nutzer und Monat bei jährlicher Abrechnung." },
    ],
    faqs: [
      { q: "Was ist die beste kostenlose Terminbuchungssoftware?", a: "Cal.com ist für einen Nutzer dauerhaft kostenlos, mit unbegrenzten Links, Kalendern und Meetings. Der kostenlose Tarif von Fillout enthält ebenfalls Terminplanung, mit 1.000 Formularantworten pro Monat (geprüft im Dezember 2026)." },
      { q: "Können Kunden bei der Buchung bezahlen?", a: "Ja. Cal.com nimmt Stripe und PayPal an, Fillout enthält Zahlungen in jedem Tarif, und Square und Wix (ab dem Core-Tarif) nehmen Zahlungen zusammen mit Buchungen an." },
      { q: "Welches Buchungstool eignet sich für die Website eines Dienstleisters?", a: "Wix und Durable bauen beide eine Website mit integrierten Buchungen; Durable ergänzt ein CRM und Bewertungsanfragen und richtet sich an lokale Dienstleister." },
      { q: "Was ist die beste Terminbuchungssoftware für eine Website?", a: "Wenn Sie schon eine Website haben, gibt Ihnen Cal.com einen kostenlosen Buchungslink für einen Nutzer, und SimplyBook.me ergänzt Zahlungen, Anzahlungen und Kassensystem, mit einem Gratis-Tarif für 10 Buchungen pro Monat. Brauchen Sie auch die Website, enthalten Wix und Durable Buchungen direkt im Website-Baukasten." },
      { q: "Mit welcher Buchungssoftware kann ich eigene Formulare einbauen?", a: "Fillout verbindet Formulare mit Terminplanung und Zahlungen schon im Gratis-Tarif (1.000 Antworten pro Monat), sodass Kunden Ihre Fragen vor der Buchung beantworten. Die Routing-Formulare von Cal.com brauchen den Teams-Tarif, ab 12 $ pro Nutzer und Monat bei jährlicher Abrechnung." },
    ],
  },
  {
    slug: "sms-marketing",
    en: "sms-marketing-tools",
    title: "Die besten SMS-Marketing-Tools für KMU",
    h1: "Die besten SMS-Marketing-Tools für kleine Unternehmen",
    description: "SMS-Marketing im Vergleich: Omnisend, Brevo, Privy und ManyChat. In welche Länder Sie SMS senden können, wie SMS abgerechnet werden, welche Tarife sie bieten.",
    intro: "SMS-Marketing-Tools verschicken Aktionen, Warenkorb-Erinnerungen und Bestell-Updates per SMS, meist zusammen mit E-Mails. Brevo enthält E-Mail und SMS in jedem Tarif, SMS-Credits kaufen Sie separat; Omnisend berechnet SMS pro Nachricht je nach Land; Privy enthält 250 SMS-Credits pro Monat, verschickt SMS derzeit aber nur in die USA und nach Kanada.",
    howToChoose: [
      { title: "Prüfen Sie, in welche Länder Sie SMS senden können", text: "SMS-Regeln und -Preise hängen vom Land des Empfängers ab. SMS von Privy funktionieren derzeit nur in den USA und Kanada; Omnisend und Brevo berechnen SMS je nach Land." },
      { title: "E-Mail und SMS in einem Tool", text: "Omnisend, Brevo und Privy steuern E-Mail und SMS über dieselben Kontakte und Automatisierungen, sodass eine Warenkorb-Erinnerung zuerst per E-Mail und später per SMS rausgehen kann." },
      { title: "Welcher Tarif enthält SMS?", text: "Der kostenlose Tarif von Omnisend enthält keine SMS, und bei ManyChat brauchen SMS den Pro-Tarif." },
    ],
    faqs: [
      { q: "Was ist das beste SMS-Marketing-Tool für E-Commerce?", a: "Omnisend ist für Onlineshops gebaut und kombiniert E-Mail- und SMS-Automatisierungen. Privy passt zu Shops in den USA und Kanada, die Pop-ups, E-Mail und SMS zusammen wollen." },
      { q: "Was kostet SMS-Marketing?", a: "Die meisten Tools berechnen pro Nachricht, und der Preis hängt vom Land ab. Omnisend berechnet im Pro-Tarif ab 0,007 $ pro SMS; Brevo verkauft SMS-Credits separat; Privy enthält 250 SMS-Credits pro Monat, und ungenutzte Credits werden übertragen (geprüft im Dezember 2026)." },
      { q: "Brauche ich eine Einwilligung für Marketing-SMS?", a: "Ja, in den meisten Ländern brauchen Sie vor dem Versand von Marketing-SMS die Einwilligung des Empfängers und müssen eine einfache Abmeldung anbieten. Prüfen Sie die Regeln dort, wo Ihre Kunden leben." },
    ],
  },
  {
    slug: "b2b-leadgenerierung",
    en: "b2b-lead-generation-tools",
    title: "Die besten Tools für B2B-Leadgenerierung",
    h1: "Die besten Tools für B2B-Leadgenerierung",
    description: "B2B-Käufer finden und erreichen: Apollo, Snitcher, Hunter, Snov.io, Buzz.ai und N.Rich im Vergleich. Kontaktdaten, Website-Besucher, ABM und Preise.",
    intro: "Tools für B2B-Leadgenerierung finden Unternehmen, die wahrscheinlich bei Ihnen kaufen, und die passenden Ansprechpartner dort. Apollo sucht Entscheider nach Branche, Land und Position; Snitcher zeigt, welche Unternehmen Ihre Website besuchen, ab 49 $ pro Monat bei jährlicher Abrechnung; N.Rich schaltet Account-based Ads für Zielaccounts und startet bei 2.960 $ pro Monat.",
    howToChoose: [
      { title: "Outbound oder Inbound?", text: "Apollo, Hunter und Snov.io helfen Ihnen, neue Interessenten zu finden und zu kontaktieren. Snitcher macht aus Ihrem bestehenden Website-Traffic konkrete Firmennamen; das funktioniert am besten, wenn Sie schon Besucher haben." },
      { title: "Passen Sie das Tool an Ihre Deal-Größe an", text: "N.Rich ist eine ABM-Plattform mit Jahreslizenz für Vertriebsteams im Mittelstand und in Konzernen. Kleinere Teams starten meist mit Apollo, Hunter oder Snov.io." },
      { title: "Multichannel-Akquise", text: "Buzz.ai kombiniert LinkedIn, E-Mail, Anrufe und Voicemail-Drops mit einem einzigen Platz." },
      { title: "Halten Sie Ihr CRM synchron", text: "Snitcher, Apollo und Snov.io synchronisieren mit HubSpot und Pipedrive; prüfen Sie, welcher Tarif die Synchronisierung enthält." },
    ],
    faqs: [
      { q: "Was ist das beste B2B-Leadgenerierungs-Tool für kleine Unternehmen?", a: "Apollo ist ein guter Start: Es hat einen kostenlosen Tarif ohne zeitliche Begrenzung und lässt Sie Entscheider nach Branche, Land und Position suchen. Ergänzen Sie Snitcher, wenn Ihre Website bereits B2B-Traffic hat." },
      { q: "Wie sehe ich, welche Unternehmen meine Website besuchen?", a: "Ein Tool zur Besuchererkennung wie Snitcher identifiziert Unternehmen, die Ihre Website besuchen, und kann Kontakte bei diesen Accounts aufdecken. Es bietet 14 Tage zum kostenlosen Testen und keinen kostenlosen Tarif." },
      { q: "Was ist Account-based Marketing (ABM)?", a: "ABM spricht statt einer breiten Zielgruppe eine festgelegte Liste von Unternehmen mit Anzeigen und Akquise an. N.Rich verfolgt, welche Zielaccounts zu Ihrer Kategorie recherchieren, und schaltet Anzeigen für sie." },
    ],
  },
  {
    slug: "versandsoftware-onlineshop",
    en: "ecommerce-shipping-software",
    title: "Die beste Versandsoftware für Onlineshops",
    h1: "Die beste Versandsoftware für Onlineshops",
    description: "Etiketten drucken, Versanddienste vergleichen, Retouren abwickeln: Shippo, Sendcloud und GoFlow im Vergleich, plus wann ShipBob passt. Gratis-Tarife, Preise.",
    intro: "Versandsoftware verbindet Ihren Shop mit Versanddienstleistern, damit Sie mit wenigen Klicks Tarife vergleichen, Etiketten drucken und Sendungsnummern verschicken. Der kostenlose Tarif von Shippo umfasst 30 Etiketten pro Monat mit vergünstigten US-Versandtarifen; Sendcloud verbindet 170+ Versanddienstleister in UK und Europa und füllt Zolldokumente automatisch aus. Wenn Sie Bestellungen nicht selbst packen wollen, lagert und versendet ein Fulfillment-Dienstleister wie ShipBob für Sie.",
    howToChoose: [
      { title: "Von wo versenden Sie?", text: "Die vergünstigten Tarife von Shippo gelten vor allem für US-Sendungen. Sendcloud ist für Shops in UK und Europa gebaut und füllt Zolldokumente für grenzüberschreitende Pakete aus." },
      { title: "Sie verkaufen auf mehreren Marktplätzen?", text: "GoFlow synchronisiert Bestellungen und Bestände über Amazon, Walmart, eBay, Shopify und TikTok und kauft Etiketten bei großen Versanddienstleistern. Der kostenlose Core-Tarif umfasst 500 Bestellungen pro Monat." },
      { title: "Selbst versenden oder auslagern?", text: "Shippo, Sendcloud und GoFlow sind Software: Lagern und Verpacken übernehmen Sie weiterhin selbst. ShipBob lagert und versendet für Sie aus 60+ Fulfillment-Zentren." },
    ],
    faqs: [
      { q: "Was ist die beste Versandsoftware für einen kleinen Onlineshop?", a: "In den USA Shippo: Der kostenlose Tarif umfasst bis zu 30 Etiketten pro Monat mit vergünstigten Versandtarifen. In UK und der EU Sendcloud: Es hat einen kostenlosen Tarif und verbindet 170+ Versanddienstleister." },
      { q: "Was kostet Versandsoftware?", a: "Shippo Pro startet bei 17 $ pro Monat bei jährlicher Abrechnung und Sendcloud Lite bei 28 € pro Monat bei jährlicher Abrechnung plus 0,10 € pro Etikett; das Porto kommt hinzu. ShipBob nennt Preise auf Anfrage (geprüft im Dezember 2026)." },
      { q: "Kann Versandsoftware Retouren abwickeln?", a: "Ja. Shippo erstellt Retourenetiketten, die Sie nur bei Nutzung bezahlen (US-Versanddienstleister), und Sendcloud ergänzt im Growth-Tarif ein Retourenportal in Ihrem Branding." },
    ],
  },
  {
    slug: "website-uebersetzen",
    en: "website-translation-tools",
    title: "Website übersetzen: die besten Tools",
    h1: "Die besten Tools zum Übersetzen und Lokalisieren von Websites",
    description: "Website für neue Märkte übersetzen und lokalisieren: Clonable, Geo Targetly, Framer und Durable im Vergleich. Sprachen, internationales SEO und Preise.",
    intro: "Der Verkauf in einem neuen Land beginnt mit einer Website in der Landessprache und der richtigen lokalen Version für jeden Besucher. Clonable übersetzt Ihre Website in 142+ Sprachen und kümmert sich um hreflang und übersetzte URLs für internationales SEO; Geo Targetly leitet jeden Besucher zur richtigen Länderseite und kann Preise und Sprache nach Standort anpassen; Framer und Durable übersetzen Websites, die auf ihren eigenen Plattformen gebaut sind. Weglot funktioniert auf über 70 Plattformen ab 15 € pro Monat, und WPML übersetzt WordPress- und WooCommerce-Websites ab 39 € pro Jahr.",
    howToChoose: [
      { title: "Ist Ihre Website mit Framer oder Durable gebaut?", text: "Dann nutzen Sie die integrierte Übersetzung: Die Lokalisierungs-Zusatzoption von Framer umfasst bis zu 20 Sprachversionen, und der Grow-Tarif von Durable übersetzt die ganze Website samt SEO-Metadaten." },
      { title: "Jede andere Plattform", text: "Clonable arbeitet auf Ihrer bestehenden Website und hält jede Sprachversion mit dem Original synchron. E-Commerce-Installationen auf WooCommerce, Magento oder Shopware können 2–8 Wochen dauern." },
      { title: "Übersetzung oder Weiterleitung?", text: "Geo Targetly übersetzt keine Texte für Sie; es leitet Besucher zur richtigen Länderseite weiter oder tauscht Inhalte nach Standort aus. Viele Shops nutzen es zusammen mit einer übersetzten Website." },
      { title: "Vergessen Sie das internationale SEO nicht", text: "Suchmaschinen brauchen hreflang-Tags und übersetzte URLs, um in jedem Land die richtige Version anzuzeigen. Clonable richtet diese ein." },
    ],
    faqs: [
      { q: "Wie übersetzt man eine Website am besten?", a: "Nutzen Sie die Übersetzung Ihres Website-Builders, falls vorhanden (Framer, Durable). Andernfalls übersetzt Clonable jede Website in 142+ Sprachen, hält Übersetzungen synchron und kümmert sich um internationales SEO." },
      { q: "Was kostet Software zur Website-Übersetzung?", a: "Clonable hat einen kostenlosen Tarif für 20 übersetzte Seiten und kostenpflichtige Tarife ab 49 € pro Monat; Framer berechnet 20 $ pro Sprachversion; Geo Targetly startet bei 9 $ pro Monat bei jährlicher Abrechnung (geprüft im Dezember 2026)." },
      { q: "Brauche ich für jedes Land eine eigene Website?", a: "Nicht unbedingt. Sie können übersetzte Versionen auf einer Domain ausliefern oder Besucher mit Geo Targetly zu Länderseiten schicken. In beiden Fällen sollten Sie hreflang-Tags ergänzen, damit Suchmaschinen die richtige Version anzeigen." },
    ],
  },
  {
    slug: "ki-meeting-notizen",
    en: "ai-meeting-note-takers",
    title: "Die besten KI-Tools für Meeting-Notizen",
    h1: "Die besten KI-Tools für Meeting-Notizen",
    description: "KI-Meeting-Notizen im Vergleich: Granola, Fyxer und Lindy. Aufnahme ohne Bot, CRM-Anbindung, Gratis-Tarife, Datenschutz und geprüfte Preise.",
    intro: "Ein KI-Notiztool zeichnet Ihre Gespräche auf, schreibt eine Zusammenfassung und listet die vereinbarten Aufgaben. Granola nimmt das Audio Ihres Geräts ohne Meeting-Bot auf und funktioniert daher mit jeder Meeting-App und auch vor Ort; Fyxer nimmt an Zoom- und Teams-Meetings teil und sortiert zusätzlich Ihr Postfach; Lindy schreibt Notizen und übernimmt Terminplanung, Vorbereitung und Nachfassen aus Slack heraus.",
    howToChoose: [
      { title: "Mit oder ohne Bot?", text: "Granola nimmt von Ihrem Gerät auf, es tritt also kein Bot dem Gespräch bei. Fyxer nimmt an Zoom- und Teams-Meetings teil, um sie aufzuzeichnen." },
      { title: "Nur Notizen oder ein Assistent?", text: "Fyxer sortiert auch E-Mails und entwirft Antworten; Lindy führt zusätzlich Routinen und Follow-ups in Slack aus." },
      { title: "Notizen ans CRM senden", text: "Der Business-Tarif von Granola überträgt Notizen an HubSpot, Salesforce, Attio, Notion und Zapier." },
      { title: "Prüfen Sie die Datenschutzbedingungen", text: "Granola löscht Audio nach der Transkription und lässt Sie dem Modelltraining widersprechen; Fyxer speichert Daten in der EU und ist nach SOC 2 Type II und ISO 27001 zertifiziert." },
    ],
    faqs: [
      { q: "Was ist das beste KI-Tool für Meeting-Notizen?", a: "Granola für Notizen ohne Bot, die in jeder Meeting-App funktionieren; Fyxer, wenn Sie auch Hilfe beim Postfach wollen; Lindy, wenn Ihr Team in Slack arbeitet und Follow-ups automatisieren möchte." },
      { q: "Gibt es ein kostenloses KI-Notiztool?", a: "Der kostenlose Basic-Tarif von Granola speichert 30 Tage Meeting-Verlauf, und der kostenlose Tarif von Fyxer enthält 400 Credits pro Monat. Lindy gibt 50 $ kostenloses Guthaben für 7 Tage (geprüft im Dezember 2026)." },
      { q: "Muss ich anderen sagen, dass ich aufzeichne?", a: "Die Regeln für Aufnahmen unterscheiden sich je nach Land, und manche verlangen die Einwilligung aller Beteiligten. Sagen Sie den Teilnehmenden Bescheid, wenn ein Gespräch aufgezeichnet oder transkribiert wird." },
    ],
  },
  {
    slug: "ki-e-mail-assistent",
    en: "ai-email-assistants",
    title: "Die besten KI-E-Mail-Assistenten",
    h1: "Die besten KI-E-Mail-Assistenten für Ihr Postfach",
    description: "KI, die Ihr Postfach sortiert und Antworten entwirft: Fyxer, Superhuman, Lindy und Marblism im Vergleich. Funktionen, Datenschutz und geprüfte Preise.",
    intro: "Ein KI-E-Mail-Assistent sortiert eingehende Mails, entwirft Antworten in Ihrem Ton und erinnert Sie ans Nachfassen. Fyxer kennzeichnet E-Mails als To respond, FYI oder Marketing und verschickt nie etwas selbstständig; Superhuman Mail ergänzt Gmail oder Outlook um Split Inbox und automatische Entwürfe; Lindy und Marblism bündeln E-Mail-Hilfe mit weiteren KI-Assistenten.",
    howToChoose: [
      { title: "Gmail oder Outlook?", text: "Superhuman funktioniert nur mit Gmail und Outlook. Prüfen Sie vor der Anmeldung, ob Ihr E-Mail-Anbieter unterstützt wird." },
      { title: "Nur Entwürfe oder auch Versand?", text: "Fyxer verschickt nie selbstständig E-Mails, und Eva von Marblism entwirft nur E-Mails, sodass Sie jede Nachricht prüfen. Lindy bittet um Freigabe, bevor etwas mit Außenwirkung verschickt wird." },
      { title: "Nur das Postfach oder ein breiterer Assistent?", text: "Fyxer schreibt auch Meeting-Notizen; Lindy führt Routinen in Slack aus; Marblism enthält KI-Mitarbeiter für Anrufe, Leads, Social-Media-Beiträge und SEO-Artikel." },
      { title: "Preis pro Person", text: "Die meisten Assistenten berechnen pro Nutzer. Superhuman Mail selbst braucht den Business-Tarif für 33 $ pro Mitglied und Monat bei jährlicher Abrechnung." },
    ],
    faqs: [
      { q: "Was ist der beste KI-E-Mail-Assistent?", a: "Fyxer für Sortierung und Antwortentwürfe, die nach Ihnen klingen; Superhuman für die schnellste E-Mail-App auf Gmail oder Outlook; Lindy, wenn Sie einen Assistenten für E-Mail, Meetings und Slack wollen." },
      { q: "Gibt es einen kostenlosen KI-E-Mail-Assistenten?", a: "Fyxer hat einen kostenlosen Tarif mit 400 Credits pro Monat, aber Postfach-Sortierung und Antwortentwürfe brauchen einen kostenpflichtigen Tarif. Der kostenlose Tarif von Superhuman enthält Grammarly, nicht Superhuman Mail." },
      { q: "Verschickt ein KI-Assistent E-Mails, ohne mich zu fragen?", a: "Diese hier nicht. Fyxer verschickt nie selbstständig E-Mails, Eva von Marblism entwirft nur, und Lindy bittet um Freigabe, bevor etwas mit Außenwirkung verschickt wird." },
    ],
  },
  {
    slug: "zeiterfassung-software",
    en: "time-tracking-software",
    title: "Zeiterfassungssoftware für Remote-Teams",
    h1: "Die beste Zeiterfassungssoftware für Remote-Teams",
    description: "Hubstaff, Time Doctor, DeskTime, Insightful, Mera Work und ActivTrak im Vergleich: automatische Zeiterfassung, Stundenzettel und Aktivitätsberichte.",
    intro: "Zeiterfassungssoftware zeichnet auf, wer woran wie lange gearbeitet hat, damit Sie Kunden abrechnen, Löhne zahlen und Überlastung im Remote-Team erkennen. Mera Work startet bei 3 $ pro Nutzer und Monat bei jährlicher Abrechnung, Hubstaff bei 4,99 $ pro Lizenz bei jährlicher Abrechnung und DeskTime bei 6,42 $ pro Nutzer bei jährlicher Abrechnung. Time Doctor bündelt alle Funktionen in einem Tarif für 12 $ pro Nutzer bei jährlicher Abrechnung, und ActivTrak ist für bis zu 3 Mitarbeiter kostenlos.",
    howToChoose: [
      { title: "Stunden abrechnen oder Auslastung verstehen?", text: "Hubstaff, DeskTime und Time Doctor konzentrieren sich auf Stunden, Stundenzettel und Lohn. ActivTrak und Insightful konzentrieren sich auf Analysen im ganzen Team wie Arbeitslast und Kapazität." },
      { title: "Prüfen Sie, wer als bezahlte Lizenz zählt", text: "Hubstaff und Time Doctor berechnen Inhaber, Manager und Admins als Nutzer. Insightful zählt nur die Personen, deren Arbeit erfasst wird." },
      { title: "Gehen Sie offen mit Ihrem Team um", text: "Screenshots sowie App- und URL-Erfassung erfordern eine klare Information oder Einwilligung der Mitarbeiter und eine Prüfung des lokalen Rechts. Starten Sie mit den Funktionen, die Sie wirklich brauchen." },
    ],
    faqs: [
      { q: "Welche Zeiterfassung funktioniert mit Microsoft Teams?", a: "Keines dieser Tools erfasst Zeit direkt in einer Teams-App. ActivTrak schickt Warnungen in einen Teams-Kanal, und seine Power-BI-Dashboards lassen sich als Teams-Tab einbinden. Insightful zeigt in jedem Tarif die in Teams verbrachte Zeit und übernimmt Teams-Meetings aus Outlook. Time Doctor zählt Meetingzeit, solange das Mikrofon in Teams aktiv ist, und das Insights-Add-on von Hubstaff zeigt Microsoft-365-Anrufe und -Nachrichten (offizielle Seiten, Dezember 2026)." },
      { q: "Was ist die günstigste Zeiterfassungssoftware für ein Team?", a: "Mera Work startet bei 3 $ pro Nutzer und Monat bei jährlicher Abrechnung, Hubstaff bei 4,99 $ pro Lizenz bei jährlicher Abrechnung (mindestens 2 bezahlte Lizenzen). ActivTrak ist für bis zu 3 Mitarbeiter kostenlos (offizielle Websites, Dezember 2026)." },
      { q: "Welche Zeiterfassung bezahlt auch Contractors?", a: "Hubstaff hat integrierte Team-Zahlungen über PayPal, Payoneer, Wise und Bitwage, sodass Sie Contractors für erfasste Stunden bezahlen können." },
      { q: "Gibt es eine kostenlose Testphase?", a: "Hubstaff, Time Doctor und DeskTime bieten 14 Tage kostenlose Testphase ohne Karte, und Insightful bietet im Analytics-Tarif eine kostenlose Testphase ohne Karte." },
    ],
  },
  {
    slug: "umsatzsteuer-software",
    en: "sales-tax-software",
    title: "Die beste Sales-Tax- und Umsatzsteuer-Software",
    h1: "Die beste Software für Sales Tax und Umsatzsteuer-Compliance",
    description: "Quaderno, Avalara, Anrok, Fonoa und Paddle im Vergleich: Sales Tax und Umsatzsteuer berechnen, Erklärungen abgeben oder einen Merchant of Record nutzen.",
    intro: "Software für Sales Tax und Umsatzsteuer ermittelt beim Checkout die richtige Steuer, zeigt, wo Sie sich registrieren müssen, und gibt Erklärungen ab. Quaderno startet bei 24 $ pro Monat bei jährlicher Abrechnung und passt zu Onlinehändlern und Creatorn; Anrok startet bei 100 $ pro Markt und Monat für SaaS; die veröffentlichten Tarife von Avalara beginnen bei 69 $ pro Bundesstaat und Monat für US-Sales-Tax. Wenn Sie sich nicht selbst um die Steuer kümmern wollen, agiert Paddle als Merchant of Record für 5 % + 50 ¢ pro Transaktion.",
    howToChoose: [
      { title: "Software oder physische Waren?", text: "Paddle ist Merchant of Record nur für Software und digitale Produkte. Avalara, Quaderno und Anrok sind Steuersoftware, Sie bleiben also der Verkäufer." },
      { title: "US-Sales-Tax oder globale Umsatzsteuer?", text: "Die veröffentlichten Tarife von Avalara pro Bundesstaat gelten nur für US-Sales-Tax; Umsatzsteuer und E-Rechnungen brauchen ein individuelles Angebot. Anrok und Fonoa decken US-Sales-Tax und Umsatzsteuer in einer Plattform ab." },
      { title: "Achten Sie darauf, wie die Preise wachsen", text: "Anrok rechnet pro Markt ab und Avalara pro Bundesstaat, die Kosten steigen also mit jeder Registrierung. Die Tarife von Quaderno sind nach Transaktionsanzahl begrenzt." },
    ],
    faqs: [
      { q: "Welche Tools übermitteln die Formulare 1099 und 1042-S?", a: "Avalara, über Avalara 1099 & W-9: Es übermittelt die 1099-Formulare, Form 1042 und 1042-S elektronisch an den IRS und die Bundesstaaten und sammelt W-9- und W-8-Formulare ein. Zoho Books übermittelt nur 1099-NEC und 1099-MISC. Quaderno, Anrok und Fonoa decken Sales Tax und Umsatzsteuer ab, nicht 1099 oder 1042-S, und Paddle stellt Form 1099-K nur für die eigenen Verkäufer aus (offizielle Seiten, Dezember 2026)." },
      { q: "Brauche ich Software für Sales Tax?", a: "Wenn Sie an Kunden in mehreren US-Bundesstaaten oder in Ländern verkaufen, die auf Ihre Produkte Umsatzsteuer erheben, erspart Ihnen Software das eigene Ermitteln von Sätzen und Fristen. Quaderno warnt Sie außerdem, wenn Sie sich einer Steuerschwelle nähern." },
      { q: "Was ist die günstigste Software für Sales Tax?", a: "Quaderno startet bei 24 $ pro Monat bei jährlicher Abrechnung (29 $ monatlich), mit 7 Tagen kostenloser Testphase. Paddle hat keine Monatsgebühr und berechnet stattdessen 5 % + 50 ¢ pro Transaktion (geprüft im Dezember 2026)." },
      { q: "Kann ein Merchant of Record Steuersoftware ersetzen?", a: "Für Software und digitale Produkte ja: Paddle erhebt und zahlt Sales Tax und Umsatzsteuer als Verkäufer für Sie. Für physische Waren brauchen Sie Steuersoftware wie Avalara oder Quaderno." },
      { q: "Gibt es Software, die Umsatzsteuer automatisiert?", a: "Ja. Avalara berechnet die Steuer in Echtzeit für über 12.000 US-Steuergebiete und reicht Erklärungen in den Core-Tarifen automatisch ein, und Anrok deckt Überwachung, Registrierung, Berechnung, Meldung und Abführung in einer Plattform ab. Quaderno berechnet die Steuer bei jedem Verkauf und warnt Sie, bevor Sie eine Schwelle erreichen." },
      { q: "Was ist der beste Umsatzsteuer-Service für ein kleines Onlinegeschäft?", a: "Quaderno hat den niedrigsten veröffentlichten Preis, ab 24 $ pro Monat bei jährlicher Abrechnung; der Hobby-Tarif umfasst 25 Transaktionen pro Monat. Wenn Sie Software oder digitale Produkte verkaufen, übernimmt Paddle die Steuer als Merchant of Record für 5 % + 50¢ pro Transaktion, ohne Monatsgebühr." },
    ],
  },
  {
    slug: "hr-software",
    en: "hr-software",
    title: "Die beste HR-Software für kleine Unternehmen",
    h1: "Die beste HR-Software für kleine und wachsende Teams",
    description: "BambooHR, Personio, HiBob, Rippling und Gusto im Vergleich: Personalakten, Onboarding, Abwesenheiten und Lohnabrechnung. Geprüfte Preise und Lohnländer.",
    intro: "HR-Software ersetzt Tabellen für Personalakten, Onboarding und Abwesenheiten, und die besten verbinden sich mit der Lohnabrechnung. BambooHR startet bei 10 $ pro Mitarbeiter und Monat und Rippling bei 8 $ pro Mitarbeiter und Monat plus Grundgebühr; Gusto startet bei 49 $ pro Monat + 6 $ pro Person, inklusive US-Lohnabrechnung. Personio und HiBob nennen Preise auf Angebot und passen zu europäischen und internationalen Teams.",
    howToChoose: [
      { title: "Wo arbeiten Ihre Mitarbeiter?", text: "Die Lohnabrechnung von Gusto und BambooHR deckt nur die USA ab. HiBob rechnet nativ in den USA und im Vereinigten Königreich ab, Personio in Deutschland. Für Mitarbeiter in anderen Ländern kombinieren Sie HR-Software mit einem Employer of Record." },
      { title: "Nur HR oder HR und Lohn in einem?", text: "Rippling und Gusto führen HR und Lohnabrechnung über denselben Mitarbeiterdatensatz. BambooHR ergänzt US-Lohnabrechnung als Add-on, und Personio exportiert außerhalb Deutschlands Lohndaten für Ihr Steuerbüro." },
      { title: "Größe Ihres Teams", text: "Personio ist für Unternehmen ab 10 Mitarbeitern gebaut und HiBob für wachsende mittelgroße Unternehmen. Die veröffentlichten Tarife von BambooHR pro Mitarbeiter passen zu kleinen US-Teams." },
    ],
    faqs: [
      { q: "Was ist die beste HR-Software für ein kleines Unternehmen?", a: "In den USA BambooHR (ab 10 $ pro Mitarbeiter und Monat) oder Gusto, wenn Sie auch Lohnabrechnung brauchen. In Europa ist Personio für KMU gebaut, besonders in Deutschland. Für Teams in mehreren Ländern HiBob oder Rippling." },
      { q: "Welche HR-Software enthält Lohnabrechnung?", a: "Gusto und Rippling enthalten Lohnabrechnung. BambooHR verkauft US-Lohnabrechnung als Add-on, HiBob rechnet nativ in den USA und im Vereinigten Königreich ab, Personio in Deutschland." },
      { q: "Gibt es HR-Software mit öffentlichen Preisen?", a: "Ja. BambooHR veröffentlicht Core für 10 $, Pro für 17 $ und Elite für 25 $ pro Mitarbeiter und Monat, und Gusto startet bei 49 $ pro Monat + 6 $ pro Person. Personio und HiBob nennen Preise nur auf Angebot (geprüft im Dezember 2026)." },
    ],
  },
  {
    slug: "kostenlose-crm-software",
    en: "free-crm-software",
    title: "Die beste kostenlose CRM-Software",
    h1: "Die beste kostenlose CRM-Software für kleine Teams",
    description: "Welche CRMs sind wirklich kostenlos? HubSpot, Apollo und Snov.io haben Gratis-Tarife; Pipedrive, Close, Copper und monday CRM 14 Tage Test.",
    intro: "Nur wenige CRMs sind ohne Zeitlimit kostenlos. Das kostenlose CRM von HubSpot umfasst bis zu 2 Nutzer und 1.000 Kontakte, ohne Kreditkarte. Apollo hat einen kostenlosen Tarif rund um die Akquise, und der kostenlose Testtarif von Snov.io enthält 50 Credits und 100 Empfänger. Pipedrive, Close, Copper und monday CRM haben keinen kostenlosen CRM-Tarif, bieten aber jeweils 14 Tage kostenlosen Test; danach startet Close bei 9 $ pro Monat für einen Nutzer und Pipedrive bei 14 $ pro Nutzer, jeweils bei jährlicher Abrechnung.",
    howToChoose: [
      { title: "Gratis-Tarif oder kostenloser Test?", text: "Ein Gratis-Tarif läuft unbegrenzt, hat aber enge Limits bei Nutzern, Kontakten oder Credits. Ein 14-tägiger Test gibt Ihnen das volle Produkt, danach zahlen Sie. HubSpot, Apollo und Snov.io haben Gratis-Tarife; Pipedrive, Close, Copper und monday CRM nur Tests." },
      { title: "Prüfen Sie die Limits, die für Sie zählen", text: "Das kostenlose CRM von HubSpot endet bei 2 Nutzern und 1.000 Kontakten. Der Gratis-Tarif von Snov.io ist durch Credits und Empfänger begrenzt. Der Gratis-Tarif von monday gilt für Work Management, nicht für monday CRM." },
      { title: "Wissen, was Sie später zahlen", text: "Vergleichen Sie den ersten bezahlten Tarif, bevor Sie Ihre Kontakte importieren: HubSpot Starter ab 7 $ pro Platz und Monat bei jährlicher Abrechnung als Neukundenrabatt (20 $ monatlich), Copper ab 23 $ pro Platz und monday CRM ab 12 $ pro Platz bei mindestens 3 Plätzen, jeweils bei jährlicher Abrechnung." },
    ],
    faqs: [
      { q: "Gibt es ein komplett kostenloses CRM?", a: "Ja. Das kostenlose CRM von HubSpot hat kein Zeitlimit und umfasst bis zu 2 Nutzer und 1.000 Kontakte. Auch Apollo hat einen kostenlosen Tarif, ausgerichtet auf das Finden von Interessenten und Outreach (geprüft im Dezember 2026)." },
      { q: "Hat Pipedrive einen kostenlosen Tarif?", a: "Nein. Pipedrive bietet 14 Tage kostenlosen Test und startet danach bei 14 $ pro Nutzer und Monat bei jährlicher Abrechnung. Auch Close, Copper und monday CRM bieten 14-tägige Tests statt eines kostenlosen CRM-Tarifs." },
      { q: "Welches CRM ist nach dem Test am günstigsten?", a: "Close Solo kostet 9 $ pro Monat für einen Nutzer bei jährlicher Abrechnung (19 $ monatlich). Für Teams startet monday CRM bei 12 $ pro Platz (mindestens 3 Plätze) und Pipedrive bei 14 $ pro Nutzer, jeweils bei jährlicher Abrechnung." },
    ],
  },
  {
    slug: "zahlungen-aus-dem-ausland-empfangen",
    en: "receive-international-payments",
    title: "Zahlungen aus dem Ausland empfangen",
    h1: "So empfangen Sie Zahlungen von Kunden aus dem Ausland",
    description: "Zahlungen von Auslandskunden und Marktplätzen: Revolut Business, Airwallex, Wise, Payoneer, Paddle und Paysera im Vergleich. Gebühren und Länder.",
    intro: "Damit Sie bei Zahlungen aus dem Ausland kein Geld an Auslandsüberweisungen und Wechselkurse verlieren, nutzen Sie ein Konto mit lokalen Kontodaten in anderen Währungen. Wise Business hat keine Monatsgebühr und rechnet ab 0,23 % um; Airwallex hat einen kostenlosen Explore-Tarif; Revolut Business startet in UK bei 10 £ pro Monat. Payoneer ist für Auszahlungen von Marktplätzen wie Amazon, Walmart und Upwork gebaut. Wenn Sie Software verkaufen, übernimmt Paddle die Zahlung als Merchant of Record für 5 % + 50¢ pro Transaktion. Unternehmen aus der Türkei können Payoneer und Paysera nutzen, da Wise, Airwallex und Revolut sie nicht akzeptieren.",
    howToChoose: [
      { title: "Wer bezahlt Sie?", text: "Für Kunden, die Rechnungen per Überweisung zahlen, eignen sich lokale Kontodaten von Wise, Airwallex oder Revolut Business am besten. Für Auszahlungen von Amazon, Walmart, eBay oder Upwork Payoneer. Für online verkaufte Software übernimmt Paddle Checkout, Steuern und Rückbuchungen." },
      { title: "Wo ist Ihr Unternehmen registriert?", text: "Wise, Airwallex und Revolut Business akzeptieren keine Unternehmen aus der Türkei oder den VAE. Payoneer steht Unternehmen aus der Türkei, UK, der EU, den USA und den VAE offen, und Paysera führt die Türkei für Geschäftskonten." },
      { title: "Zählen Sie alle Gebühren, nicht nur den Monatspreis", text: "Vergleichen Sie Umrechnungs-, Fix- und Transaktionsgebühren. Revolut Business berechnet 0,6 % für Umtausch über das Tarifkontingent hinaus, Payoneer 29,95 $ pro Jahr, wenn Sie weniger als 6.000 $ im Jahr empfangen, und Paysera berechnet Unternehmen außerhalb von SEPA 10 € für die Eröffnung plus 5 € pro Monat." },
    ],
    faqs: [
      { q: "Was ist der günstigste Weg, Zahlungen aus dem Ausland zu empfangen?", a: "Für Überweisungen hat Wise Business keine Monatsgebühr und eine einmalige Einrichtungsgebühr (31 $ in den USA, 50 £ in UK) für Kontodaten, mit Umrechnung ab 0,23 %. Der Explore-Tarif von Airwallex ist kostenlos; Wechselkurs- und Überweisungsgebühren kommen hinzu (geprüft im Dezember 2026)." },
      { q: "Wie empfängt ein Unternehmen aus der Türkei Zahlungen aus dem Ausland?", a: "Payoneer und Paysera akzeptieren in der Türkei registrierte Unternehmen. Paysera berechnet Unternehmen außerhalb von SEPA 10 € für die Kontoeröffnung und 5 € pro Monat und gibt Ihnen eine EUR-IBAN für europäische Kunden. Wise, Airwallex und Revolut Business akzeptieren keine türkischen Unternehmen." },
      { q: "Brauche ich einen Merchant of Record, um Software ins Ausland zu verkaufen?", a: "Nicht immer, aber er erspart Ihnen die Registrierung für Umsatzsteuer in jedem Land. Paddle zieht die Steuer als Merchant of Record für Sie ein und führt sie ab, für 5 % + 50¢ pro Transaktion ohne Monatsgebühr. Das gilt nur für Software und digitale Produkte." },
    ],
  },
  {
    slug: "retourenmanagement-software",
    en: "ecommerce-returns-management",
    title: "Die beste Retourenmanagement-Software",
    h1: "So wickeln Sie Retouren im Onlinehandel ab: Software und 3PLs",
    description: "Retourenlabels, Retourenportal oder ein Lager, das Retouren für Sie annimmt: Sendcloud, Shippo, ShipBob und LondraDepo im Vergleich, mit Preisen.",
    intro: "Retouren lassen sich auf zwei Arten abwickeln: mit Software, die Kunden ein Retourenlabel oder ein Retourenportal gibt, während Sie die Pakete selbst bearbeiten, oder mit einem Lager (3PL), das Retouren für Sie annimmt und prüft. Die Retourenlabels von Shippo werden nur bezahlt, wenn der Kunde sie nutzt, bei US-Versanddienstleistern, und der kostenlose Tarif umfasst bis zu 30 Labels pro Monat. Sendcloud deckt über 170 Versanddienstleister in UK und Europa ab, ab 28 € pro Monat bei jährlicher Abrechnung, mit gebrandetem Retourenportal ab dem Growth-Tarif. ShipBob und LondraDepo lagern Ihre Ware und bearbeiten Retouren in ihren Lagern, Preise auf Anfrage.",
    howToChoose: [
      { title: "Nur Labels oder jemand, der die Pakete bearbeitet?", text: "Shippo und Sendcloud erstellen Retourenlabels und Sendungsverfolgung, aber Sie nehmen die Ware weiterhin selbst an, prüfen sie und lagern sie wieder ein. ShipBob und LondraDepo nehmen Retouren für Sie in ihren Lagern an." },
      { title: "Wohin schicken Ihre Kunden Retouren?", text: "Die Retourenlabels von Shippo gelten nur für Inlandssendungen mit USPS, UPS und FedEx. Sendcloud arbeitet mit Versanddienstleistern in UK und Europa. Für britische Kunden eines Shops im Ausland bietet LondraDepo ein Lager in UK, mit türkischsprachigem Service." },
      { title: "Prüfen Sie, welcher Tarif Retouren enthält", text: "Gebrandete Sendungsverfolgung und Retourenportal gibt es bei Sendcloud erst ab dem Growth-Tarif, nicht im kostenlosen oder Lite-Tarif. Shippo Pro startet bei 17 $ pro Monat bei jährlicher Abrechnung (19 $ monatlich), Porto extra." },
    ],
    faqs: [
      { q: "Was ist der günstigste Weg, Retourenlabels anzubieten?", a: "Shippo hat einen kostenlosen Tarif für bis zu 30 Labels pro Monat, und Retourenlabels werden nur berechnet, wenn der Kunde sie nutzt (US-Versanddienstleister). Auch Sendcloud hat einen kostenlosen Tarif, das Retourenportal braucht aber den Growth-Tarif (geprüft im Dezember 2026)." },
      { q: "Wie wickle ich Retouren britischer Kunden ab, wenn mein Shop im Ausland ist?", a: "Nutzen Sie ein Lager in UK, damit Kunden Pakete innerhalb von UK zurückschicken statt ins Ausland. LondraDepo betreibt ein Lager in Essex mit Zollunterstützung und türkischsprachigem Service; ShipBob hat Fulfillment-Center in UK, der EU, den USA, Kanada und Australien." },
      { q: "Veröffentlichen 3PLs ihre Retourenpreise?", a: "Meist nicht. ShipBob nennt Preise auf Anfrage, und LondraDepo veröffentlicht nur die Palettenlagerung (ab 4,50 £ + MwSt. pro Palette und Woche), weitere Leistungen auf Anfrage. Fragen Sie vor der Unterschrift nach den Gebühren für Retouren." },
    ],
  },
  {
    slug: "registered-agent-usa",
    en: "registered-agent-services",
    title: "Registered Agent für US-Firmen aus dem Ausland",
    h1: "Die besten Registered-Agent-Dienste für Gründer außerhalb der USA",
    description: "Jede US-LLC und Corporation braucht einen Registered Agent. Northwest, doola, Stripe Atlas und Firstbase im Vergleich: Jahresgebühren und Leistungen.",
    intro: "Jede US-LLC und Corporation muss einen Registered Agent mit Adresse in ihrem Bundesstaat haben, der rechtliche und steuerliche Post empfängt. Wenn Sie außerhalb der USA leben, brauchen Sie dafür einen Dienst. Northwest berechnet 125 $ pro Jahr und Bundesstaat ohne Gebühren pro Dokument. Stripe Atlas enthält das erste Jahr in der Einrichtungsgebühr von 500 $ und berechnet danach 100 $ pro Jahr. doola enthält einen Registered Agent im Starter-Tarif ab 297 $ pro Jahr, und Firstbase berechnet 299 $ pro Jahr und Bundesstaat zusätzlich zur Gründungsgebühr.",
    howToChoose: [
      { title: "Gründen Sie jetzt oder haben Sie schon eine Firma?", text: "Wenn Sie gründen, enthalten Stripe Atlas, doola und Firstbase einen Registered Agent oder bieten ihn dazu an. Wenn Sie schon eine Firma haben und den Agent nur ab dem zweiten Jahr brauchen, kostet ein eigenständiger Dienst wie Northwest 125 $ pro Jahr und Bundesstaat." },
      { title: "Rechnen Sie die Kosten ab dem zweiten Jahr", text: "Stripe Atlas berechnet ab dem zweiten Jahr 100 $ pro Jahr, Northwest 125 $ und Firstbase 299 $ pro Bundesstaat. Der Starter-Tarif von doola kostet 297 $ pro Jahr, Jahresberichte und Steuererklärungen brauchen aber den Tax-&-Compliance-Tarif (1.999 $/Jahr)." },
      { title: "In welchem Bundesstaat ist Ihre Firma?", text: "Stripe Atlas gründet nur in Delaware, Firstbase in Delaware oder Wyoming. Northwest und der Agent-Tarif von Firstbase decken alle US-Bundesstaaten ab, wichtig, wenn Sie in mehr als einem registriert sind." },
    ],
    faqs: [
      { q: "Brauche ich einen Registered Agent, wenn ich außerhalb der USA lebe?", a: "Ja. Jede US-LLC und Corporation muss einen Registered Agent mit physischer Adresse im Gründungsstaat benennen. Als Nicht-Ansässiger können Sie nicht Ihr eigener Agent sein und nutzen daher einen Dienst." },
      { q: "Was ist der günstigste Registered-Agent-Dienst?", a: "Stripe Atlas berechnet nach dem ersten Jahr 100 $ pro Jahr; das erste Jahr ist in der Einrichtungsgebühr von 500 $ enthalten. Northwest berechnet 125 $ pro Jahr und Bundesstaat oder 100 $ pro Bundesstaat ab fünf Bundesstaaten, ohne Gebühren pro Dokument (geprüft im Dezember 2026)." },
      { q: "Ist der Registered Agent bei der LLC-Gründung enthalten?", a: "Oft im ersten Jahr. Der Starter-Tarif von doola enthält einen Registered Agent und eine US-Adresse, Stripe Atlas das erste Jahr, während der Gründungspreis von 99 $ bei Firstbase ihn nicht enthält: Der Registered Agent kostet dort 299 $ pro Jahr und Bundesstaat." },
    ],
  },
  {
    slug: "ki-praesentation-tools",
    en: "ai-presentation-makers",
    title: "Die besten KI-Tools für Präsentationen",
    h1: "Die besten KI-Tools für Vertriebs- und Pitch-Präsentationen",
    description: "Vertriebs-, Investoren- und Händlerpräsentationen mit KI: Miro, Gamma und Gixo im Vergleich. Gratis-Tarife, PowerPoint- und Word-Export, geprüfte Preise.",
    intro: "KI-Präsentationstools machen aus einem Prompt oder einer vorhandenen Datei eine Präsentation, die Sie bearbeiten und teilen können. Gamma erstellt Präsentationen aus einem Prompt und exportiert nach PowerPoint, PDF und Google Slides, mit bezahlten Tarifen ab 9 $ pro Monat bei jährlicher Abrechnung. Gixo exportiert bearbeitbare PowerPoint- und Word-Dateien ab 4 $ pro Platz und Monat, mit 14 Tagen Test ohne Karte. Miro vereint Folien, Dokumente und Diagramme auf einer Fläche für Teams, die gemeinsam planen, ab 8 $ pro Mitglied und Monat bei jährlicher Abrechnung.",
    howToChoose: [
      { title: "Fertige Präsentation oder Team-Arbeitsfläche?", text: "Gamma und Gixo sind darauf ausgelegt, schnell eine Präsentation aus einem Prompt oder einer Datei zu erstellen. Miro passt zu Teams, die gemeinsam planen, Diagramme zeichnen und Workshops leiten und dann vom selben Board präsentieren." },
      { title: "Welche Datei müssen Sie verschicken?", text: "Gamma exportiert nach PowerPoint, PDF, PNG und Google Slides, aber nicht nach Word. Gixo exportiert bearbeitbare PowerPoint- und Word-Dateien, hilfreich, wenn Kunden oder Händler Office-Dokumente wollen." },
      { title: "Prüfen Sie die Limits des Gratis-Tarifs", text: "Der Gratis-Tarif von Gamma hat 400 Credits, die sich nicht erneuern, und zeigt Gamma-Branding. Im Gratis-Tarif von Miro bleiben nur 3 Boards bearbeitbar, und KI ist im Starter-Tarif auf 25 Credits pro Mitglied und Monat begrenzt." },
    ],
    faqs: [
      { q: "Gibt es ein kostenloses KI-Präsentationstool?", a: "Gamma hat einen Gratis-Tarif mit 400 einmaligen Credits, und Miro einen Gratis-Tarif mit 3 bearbeitbaren Boards. Gixo bietet statt eines Gratis-Tarifs 14 Tage Test ohne Karte (geprüft im Dezember 2026)." },
      { q: "Welches KI-Präsentationstool exportiert nach PowerPoint?", a: "Gamma und Gixo exportieren beide nach PowerPoint. Gixo exportiert zusätzlich bearbeitbare Word-Dateien; Gamma exportiert auch nach PDF und Google Slides, aber nicht nach Word." },
      { q: "Was ist das günstigste KI-Präsentationstool?", a: "Gixo startet bei 4 $ pro Platz und Monat (Keystone) und 5 $ pro Monat für seine anderen Produkte, Folio ab 9 $ pro Monat. Die bezahlten Tarife von Gamma starten bei 9 $ pro Monat bei jährlicher Abrechnung, Miro Starter bei 8 $ pro Mitglied und Monat bei jährlicher Abrechnung." },
    ],
  },
  {
    slug: "us-telefonnummer-aus-dem-ausland",
    en: "us-phone-number-from-abroad",
    title: "US-Telefonnummer aus dem Ausland",
    h1: "So bekommen Sie eine US-Geschäftsnummer aus dem Ausland",
    description: "Eine US-Nummer für Ihr Unternehmen außerhalb der USA: Aircall, Quo und RingCentral im Vergleich. Preise, Nummernländer und wer sich anmelden kann.",
    intro: "Mit einer US-Telefonnummer rufen amerikanische Kunden Sie zum Ortstarif an, auch wenn Ihr Unternehmen in der Türkei, in UK oder in Europa sitzt. Cloud-Telefon-Apps bringen die Nummer auf Laptop und Handy. Quo ist am einfachsten: US- oder kanadische Nummern ab 15 $ pro Nutzer und Monat bei jährlicher Abrechnung, und die Anmeldung ist aus fast jedem Land möglich. Aircall bietet Nummern in rund 40 Ländern und über 250 Integrationen, ab 30 $ pro Lizenz und Monat bei mindestens 3 Lizenzen. RingCentral startet bei 20 $ pro Nutzer und Monat bei jährlicher Zahlung, braucht aber ein unterstütztes Heimatland; die Türkei und die VAE gehören nicht dazu.",
    howToChoose: [
      { title: "Wo ist Ihr Unternehmen registriert?", text: "Quo und Aircall nehmen Unternehmen aus fast jedem Land. RingCentral braucht eine Rechnungsadresse in einem unterstützten Heimatland; die Türkei und die VAE stehen nicht auf der Liste." },
      { title: "Nur US-Nummern oder auch andere Länder?", text: "Quo bietet nur US- und kanadische Nummern. Aircall hat lokale, nationale oder gebührenfreie Nummern in rund 40 Ländern, darunter UK und die meisten EU-Länder, aber keine türkischen oder VAE-Nummern." },
      { title: "Wie groß ist Ihr Team?", text: "Quo rechnet pro Nutzer ohne Mindestanzahl ab und passt zu Gründern und kleinen Teams. Aircall braucht mindestens 3 Lizenzen und passt daher besser zu Vertriebs- und Supportteams." },
    ],
    faqs: [
      { q: "Kann ich eine US-Telefonnummer bekommen, wenn ich außerhalb der USA lebe?", a: "Ja. Quo lässt Unternehmen aus anderen Ländern seine US- und kanadischen Nummern nutzen, ab 15 $ pro Nutzer und Monat bei jährlicher Abrechnung (19 $ monatlich). Jeder Workspace durchläuft eine Prüfung mit Lichtbildausweis (quo.com, Dezember 2026)." },
      { q: "Welche App für US-Nummern funktioniert für ein Unternehmen in der Türkei?", a: "Quo und Aircall nehmen Unternehmen aus fast jedem Land, auch aus der Türkei. RingCentral nicht: Ein Konto braucht ein unterstütztes Heimatland mit Rechnungsadresse dort." },
      { q: "Was kostet eine US-Geschäftsnummer?", a: "Quo enthält eine Nummer pro Nutzer ab 15 $ pro Monat bei jährlicher Abrechnung, weitere Nummern kosten 5 $ pro Monat. Aircall kostet 30 $ pro Lizenz und Monat bei mindestens 3 Lizenzen, weitere Nummern 6 $. RingCentral startet bei 20 $ pro Nutzer und Monat bei jährlicher Zahlung." },
    ],
  },
];

export const getGuideDe = (slug: string) => guidesDe.find((g) => g.slug === slug);
export const deGuideForEn = (enSlug: string) => guidesDe.find((g) => g.en === enSlug);
