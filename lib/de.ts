import type { Region } from "@/data/types";
import { toolTextDe } from "@/data/de/tool-text";

const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
export const monatLabel = (iso: string) => `${MONATE[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

export const REGION_DE: Record<Region, string> = { TR: "Türkei", UK: "Vereinigtes Königreich", US: "USA", DE: "Deutschland", EU: "EU", AE: "VAE", GLOBAL: "weltweit", ES: "Spanien", FR: "Frankreich", NL: "Niederlande", PL: "Polen", BR: "Brasilien", IN: "Indien", SG: "Singapur", PK: "Pakistan", NG: "Nigeria", MX: "Mexiko" };
/** "in der Türkei", "in den USA" … */
export const REGION_IN_DE: Record<Region, string> = { TR: "in der Türkei", UK: "im Vereinigten Königreich", US: "in den USA", DE: "in Deutschland", EU: "in der EU", AE: "in den VAE", GLOBAL: "weltweit", ES: "in Spanien", FR: "in Frankreich", NL: "in den Niederlande", PL: "in Polen", BR: "in Brasilien", IN: "in Indien", SG: "in Singapur", PK: "in Pakistan", NG: "in Nigeria", MX: "in Mexiko" };

const SUFFIX = " | YourGrowthTools";
/** "Die besten Rechnungsprogramme für KMU 2027", without the year if it doesn't fit 70 characters. */
export const yearTitleDe = (title: string, year?: number) => (year && `${title} ${year}${SUFFIX}`.length <= 70 ? `${title} ${year}` : title);

/** German category names (data/categories.ts). */
export const CATEGORY_DE: Record<string, string> = {
  "company-formation": "Firmengründung", "business-banking": "Geschäftskonten", "international-payments": "Internationale Zahlungen",
  "global-hiring": "Einstellen im Ausland & EOR", "accounting-tax": "Buchhaltung & Steuern", "logistics-fulfilment": "Logistik & Fulfillment",
  "trade-intelligence": "Export- & Handelsdaten", "crm-sales": "CRM & Vertrieb", ecommerce: "E-Commerce", "marketing-automation": "Marketing-Automatisierung",
  "seo-social": "SEO & Social Media", "app-growth": "App-Growth & Marketing", "ai-tools": "KI-Tools für Unternehmen", "website-no-code": "Website & No-Code", "customer-support": "Kundenservice",
  productivity: "Produktivität", "security-compliance": "Sicherheit & Compliance", "business-travel": "Geschäftsreisen", "creator-digital-products": "Creator & digitale Produkte", "domains-hosting": "Domains & Hosting", "marketplace-seller-tools": "Amazon- & Marktplatz-Tools", "business-phone": "Business-Telefonie & virtuelle Nummern",
  "lead-data": "Lead-Daten & Anreicherung", "cold-email-deliverability": "Cold E-Mail & Zustellbarkeit", "linkedin-automation": "LinkedIn-Automatisierung & Social Selling", "ai-search-visibility": "KI-Sichtbarkeit (GEO & AEO)", "website-translation": "Website-Übersetzung & Lokalisierung", "employee-monitoring": "Mitarbeiter-Monitoring & Workforce Analytics", "spend-management": "Ausgabenmanagement & Firmenkarten", "sales-tax-vat": "Umsatzsteuer & Merchant of Record", "payroll-hr": "Lohnabrechnung & HR-Software",
};

/** German date, e.g. "19. Dezember 2026". */
export const datumDe = (iso: string) => `${Number(iso.slice(8, 10))}. ${MONATE[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

/** Link to a tool's page in the reader's language. */
/** Falls back to the English page when a tool has no German page yet, so a link never 404s. */
export const toolHref = (slug: string, locale: "en" | "de" = "en") => (locale === "de" && toolTextDe[slug] ? `/de/tools/${slug}` : `/tools/${slug}`);
