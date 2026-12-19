/**
 * German labels for the situation guides, used by the finder's "next steps" plan.
 * Step titles follow the order of `steps` in data/playbooks.ts (a test checks the counts).
 * The guide pages themselves are English only for now.
 */
export const PLAYBOOKS_DE: Record<string, { h1: string; steps: string[] }> = {
  "run-a-uk-company-from-abroad": {
    h1: "Eine UK-Ltd aus dem Ausland führen: die Tools, die Sie brauchen",
    steps: ["Firma registrieren", "Geschäftskonto eröffnen", "Buchhaltung und Umsatzsteuer einrichten", "Belege und Rechnungen erfassen", "Verträge online unterschreiben"],
  },
  "sell-to-the-us-from-turkiye": {
    h1: "Aus der Türkei in die USA verkaufen: Firma, Konto und Zahlungen",
    steps: ["US-Firma (LLC) gründen", "US-Geschäftskonto eröffnen", "Zahlungen von Marktplätzen und Kunden erhalten", "US-taugliche Buchhaltung führen"],
  },
  "launch-an-online-store-for-europe": {
    h1: "Einen Onlineshop starten, der in ganz Europa verkauft",
    steps: ["Shop aufbauen", "E-Mail-Marketing", "Versandetiketten", "Verkäufe in die Buchhaltung übertragen", "Kundenservice"],
  },
  "hire-your-first-employee-abroad": {
    h1: "Den ersten Mitarbeiter in einem anderen Land einstellen",
    steps: ["Über einen Employer of Record einstellen", "Angebote und Verträge unterschreiben", "Zugänge sicher teilen"],
  },
  "find-b2b-buyers-abroad": {
    h1: "B2B-Käufer im Ausland finden: Daten, Ansprache und CRM",
    steps: ["Firmen finden, die Ihr Produkt bereits kaufen", "Kontakte der Entscheider finden", "Dafür sorgen, dass Ihre E-Mails ankommen", "Kalt-E-Mails versenden", "Deals im CRM verfolgen"],
  },
  "get-paid-by-international-clients": {
    h1: "Als Freelancer oder Agentur von Kunden im Ausland bezahlt werden",
    steps: ["Zahlungen in anderen Währungen empfangen", "Rechnungen schreiben und Zahlungseingänge verfolgen", "Zuerst die Vereinbarung unterschreiben"],
  },
};
