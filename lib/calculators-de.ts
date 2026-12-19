/**
 * German text for the cost calculators in lib/calculators.ts. Only labels change:
 * the fields, defaults and formulas are the English definitions'.
 */
export interface CalculatorDe {
  slug: string;
  en: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  note: string;
  fields: Record<string, { label: string; suffix?: string }>;
  /** English line label → German line label. */
  lines: Record<string, string>;
}

export const calculatorsDe: CalculatorDe[] = [
  {
    slug: "eor-kosten",
    en: "eor-cost",
    title: "Employer-of-Record-Kostenrechner (EOR)",
    seoTitle: "EOR-Kostenrechner: Mitarbeiter im Ausland anstellen",
    seoDescription: "Schätzen Sie die Jahreskosten einer Anstellung im Ausland über einen Employer of Record: Gehalt, Arbeitgeberkosten und EOR-Gebühren. Kostenlos, ohne Anmeldung.",
    intro: "Schätzen Sie die Jahreskosten, wenn Sie einen Mitarbeiter im Ausland über einen Employer of Record (EOR) anstellen.",
    note: "Die Arbeitgeberkosten unterscheiden sich stark je nach Land (etwa 10–45 %). Die EOR-Gebühren hängen von Anbieter und Tarif ab.",
    fields: {
      salary: { label: "Bruttojahresgehalt" },
      oncost: { label: "Arbeitgeberabgaben & Zusatzleistungen", suffix: "% vom Gehalt" },
      fee: { label: "EOR-Plattformgebühr", suffix: "pro Monat" },
    },
    lines: { "Salary": "Gehalt", "Employer taxes & benefits": "Arbeitgeberabgaben & Zusatzleistungen", "EOR fees (12 months)": "EOR-Gebühren (12 Monate)", "Estimated annual cost": "Geschätzte Jahreskosten" },
  },
  {
    slug: "uk-ltd-kosten",
    en: "uk-ltd-cost",
    title: "Kostenrechner: UK Limited gründen",
    seoTitle: "UK Ltd gründen: Kostenrechner fürs erste Jahr",
    seoDescription: "Was kostet eine britische Limited, die Sie aus dem Ausland gründen? Schätzen Sie Gründung, Geschäftsadresse, Meldungen und Buchhaltung im ersten Jahr.",
    intro: "Schätzen Sie die Kosten im ersten Jahr, wenn Sie eine britische Limited Company aus dem Ausland gründen und führen.",
    note: "Behördengebühren ändern sich; prüfen Sie die aktuellen Gebühren auf gov.uk bzw. bei Companies House. Ohne Umsatzsteuer-Registrierung und Bankgebühren.",
    fields: {
      incorp: { label: "Gründungsgebühr bei Companies House" },
      office: { label: "Service für die eingetragene Geschäftsadresse", suffix: "pro Jahr" },
      confirm: { label: "Gebühr für das Confirmation Statement", suffix: "pro Jahr" },
      accountant: { label: "Steuerberater / Buchhaltung", suffix: "pro Monat" },
      software: { label: "Buchhaltungssoftware", suffix: "pro Monat" },
    },
    lines: { "Incorporation": "Gründung", "Registered office": "Geschäftsadresse", "Confirmation statement": "Confirmation Statement", "Accountant (12 months)": "Steuerberater (12 Monate)", "Software (12 months)": "Software (12 Monate)", "Estimated first-year cost": "Geschätzte Kosten im ersten Jahr" },
  },
  {
    slug: "3pl-kosten",
    en: "3pl-cost",
    title: "3PL-Kostenrechner: Fulfillment-Gebühren schätzen",
    seoTitle: "3PL-Kostenrechner: Fulfillment-Kosten schätzen",
    seoDescription: "Schätzen Sie Ihre monatliche 3PL-Rechnung – Lagerung, Pick & Pack und Versand –, bevor Sie Angebote bei Fulfillment-Lagern anfragen.",
    intro: "Schätzen Sie Ihre monatlichen Lager- und Fulfillment-Kosten, bevor Sie einen 3PL-Dienstleister wählen.",
    note: "Die Sätze sind Beispielwerte. Fragen Sie Anbieter nach einem Angebot für Ihre Artikel, Größen und Zielländer.",
    fields: {
      orders: { label: "Bestellungen pro Monat" },
      pallets: { label: "Gelagerte Paletten" },
      storage: { label: "Lagerkosten", suffix: "pro Palette / Woche" },
      pick: { label: "Pick-&-Pack-Gebühr", suffix: "pro Bestellung" },
      packaging: { label: "Verpackung", suffix: "pro Bestellung" },
      postage: { label: "Durchschnittliches Porto", suffix: "pro Bestellung" },
    },
    lines: { "Storage (4.33 weeks)": "Lagerung (4,33 Wochen)", "Pick & pack": "Pick & Pack", "Packaging": "Verpackung", "Postage": "Porto", "Cost per order": "Kosten pro Bestellung", "Estimated monthly cost": "Geschätzte Monatskosten" },
  },
];

export const calculatorDeByEn = (en: string) => calculatorsDe.find((c) => c.en === en);
export const getCalculatorDe = (slug: string) => calculatorsDe.find((c) => c.slug === slug);
