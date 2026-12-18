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
    intro: "Eine Plattform für Auftragnehmer übernimmt Verträge, Rechnungen und Auszahlungen in der Währung des Auftragnehmers. Remote und Oyster starten bei 29 $ pro Monat und Auftragnehmer, Deel bei 49 $; die Auftragnehmer-Verwaltung von Papaya Global startet bei 5 $ pro Monat und Auftragnehmer. Wenn Sie über einen Marktplatz beauftragen, berechnet Upwork im Basic-Tarif statt einer Monatsgebühr 5 % pro Zahlung.",
    howToChoose: [
      { title: "Auftragnehmer oder Angestellter?", text: "Wer nur für Sie und nach Ihrem Zeitplan arbeitet, kann in seinem Land rechtlich als Angestellter gelten. Dann ist ein Employer of Record (EOR) die richtige Wahl; alle Plattformen hier außer Upwork und Gusto bieten auch EOR an." },
      { title: "Vergleichen Sie die Kosten pro aktivem Auftragnehmer", text: "Remote berechnet nur Auftragnehmer, die im Monat aktiv waren, und Oyster ist die ersten 30 Tage kostenlos. Upwork berechnet einen Prozentsatz jeder Zahlung statt einer Monatsgebühr." },
      { title: "Prüfen Sie, wo Ihr Unternehmen registriert ist", text: "Gusto ist nur für in den USA registrierte Unternehmen mit US-Girokonto. Die anderen Plattformen nehmen Unternehmen aus den meisten Ländern an." },
      { title: "Schutz bei Scheinselbstständigkeit", text: "Remote Contractor Management Plus bietet eine Absicherung gegen Fehlklassifizierung von bis zu 100.000 $ pro Auftragnehmer." },
    ],
    faqs: [
      { q: "Was ist der günstigste Weg, Auftragnehmer im Ausland zu bezahlen?", a: "Die Auftragnehmer-Verwaltung von Papaya Global startet bei 5 $ pro Monat und Auftragnehmer, Remote und Oyster bei 29 $. Gusto hat für internationale Zahlungen keine monatliche Gebühr pro Auftragnehmer, ist aber nur für US-Unternehmen (geprüft im Dezember 2026)." },
      { q: "Deel oder Remote für Auftragnehmer?", a: "Remote startet bei 29 $ pro Monat und Auftragnehmer und berechnet nur aktive Auftragnehmer; Deel startet bei 49 $ und ist monatlich kündbar. Beide bieten auch Employer of Record, falls ein Auftragnehmer zum Angestellten wird." },
      { q: "Kann ich Auftragnehmer auch über ein Geschäftskonto bezahlen?", a: "Ja. Ein Mehrwährungskonto wie Wise Business kann Auftragnehmer direkt mit niedrigen Wechselkursgebühren bezahlen, aber Verträge, Rechnungen und Compliance übernehmen Sie dann selbst." },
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
];

export const getGuideDe = (slug: string) => guidesDe.find((g) => g.slug === slug);
export const deGuideForEn = (enSlug: string) => guidesDe.find((g) => g.en === enSlug);
