import type { NeedId, Region, UseCase } from "@/data/types";

/** German labels for the matcher's vocabulary (client-safe: no data imports). */
export const NEED_LABELS_DE: Record<NeedId, string> = {
  formation: "Firmengründung",
  banking: "Geschäftskonto",
  payments: "Internationale Zahlungen",
  hiring: "Internationale Einstellung & Lohnabrechnung",
  accounting: "Buchhaltung & Steuern",
  logistics: "Lager, Fulfillment & Versand",
  leads: "Neukundengewinnung",
  crm: "CRM & Vertriebspipeline",
  marketing: "Marketing-Automatisierung",
  ai: "KI-Tools",
  support: "Kundensupport",
  ecommerce: "E-Commerce-Betrieb",
  website: "Website",
  productivity: "Produktivität & Sicherheit",
};

export const USECASE_LABELS_DE: Record<UseCase, string> = {
  "us-llc": "US-Firma gründen", "uk-ltd": "UK-Firma gründen", "registered-agent": "Registered Agent & Geschäftsadresse", compliance: "Laufende Compliance",
  "business-account": "Geschäftskonto", "multi-currency": "Mehrwährungskonten", "corporate-cards": "Firmenkarten",
  "receive-payments": "Internationale Zahlungen empfangen", payouts: "Lieferanten & Auftragnehmer im Ausland bezahlen", "marketplace-payouts": "Marktplatz-Auszahlungen",
  eor: "Mitarbeiter im Ausland einstellen (EOR)", payroll: "Internationale Lohnabrechnung", contractors: "Auftragnehmer bezahlen", freelancers: "Freelancer finden",
  bookkeeping: "Buchhaltung", invoicing: "Rechnungen schreiben", receipts: "Belege & Rechnungseingang erfassen", "ecommerce-sync": "Shop-Umsätze in die Buchhaltung übertragen", "vat-tax": "Umsatzsteuer", consolidation: "Konsolidierung mehrerer Gesellschaften",
  warehousing: "Lagerhaltung", fulfilment: "Auftragsabwicklung (Fulfillment)", "b2b-pallets": "B2B-Palettenversand", "shipping-labels": "Günstigere Versandetiketten", returns: "Retourenabwicklung",
  "find-buyers": "Neue Käufer finden", "trade-data": "Import-/Exportdaten", "contact-data": "Kontakte von Entscheidern", "email-outreach": "E-Mail-Akquise",
  "market-research": "Marktforschung", "competitor-intel": "Wettbewerbsanalyse", "visitor-id": "Website-Besucher identifizieren",
  "sales-crm": "Deals im CRM verwalten", "pipeline-automation": "Nachfassen automatisieren", calling: "Telefonvertrieb",
  "email-marketing": "E-Mail-Marketing", sms: "SMS-Marketing", whatsapp: "WhatsApp-Nachrichten", "social-dm": "Instagram-/Facebook-Nachrichten", chatbot: "Chatbot", seo: "SEO", "social-media": "Social-Media-Planung",
  "ai-voice": "KI-Sprachaufnahmen", "ai-dubbing": "KI-Videosynchronisation", "ai-presentations": "KI-Präsentationen", "ai-ads": "KI-Werbemittel", "ai-general": "KI-Produktivität", "ai-agents": "KI-Agenten & Assistenten", "meeting-notes": "KI-Besprechungsnotizen",
  "live-chat": "Live-Chat auf der Website", helpdesk: "Support-Helpdesk",
  "print-on-demand": "Print-on-Demand", "dropshipping-suppliers": "Dropshipping-Lieferanten", "multichannel-inventory": "Multichannel-Bestandsverwaltung", "price-monitoring": "Preisbeobachtung der Konkurrenz",
  website: "Website erstellen", "landing-pages": "Landingpages", localization: "Website übersetzen", scheduling: "Online-Terminbuchung", "e-signature": "E-Signaturen", "project-management": "Projektmanagement", "password-manager": "Passwortverwaltung", travel: "Geschäftsreisen",
  recruiting: "Recruiting & Bewerbermanagement", abm: "Account-based Marketing", "product-demos": "Interaktive Produktdemos", "ab-testing": "A/B-Tests & Conversion-Optimierung", "time-tracking": "Zeiterfassung & Workforce-Analysen", "email-deliverability": "E-Mail-Zustellbarkeit & Listenbereinigung", "lead-quizzes": "Lead-Quiz & Bewertungen", "web-analytics": "Webanalyse & Heatmaps", "email-signatures": "E-Mail-Signaturen", "text-snippets": "Textbausteine & Vorlagen", reviews: "Kundenbewertungen", webinars: "Webinare", "uptime-monitoring": "Uptime-Monitoring", "vulnerability-scanning": "Schwachstellen-Scans", "referral-programs": "Partner- & Empfehlungsprogramme", hosting: "Domains & Webhosting", "virtual-address": "Virtuelle Adresse & Postfach", "marketplace-selling": "Verkauf auf Amazon & Marktplätzen", "virtual-numbers": "Geschäftliche Telefonnummern",
  aso: "App-Store-Optimierung (ASO)", "app-intelligence": "App-Markt- & Wettbewerbsanalyse", "app-analytics": "Mobile-App-Analyse", "mobile-attribution": "Mobile Attribution & Deep Linking", "app-subscriptions": "In-App-Abos & Paywalls", "push-notifications": "Push-Benachrichtigungen & In-App-Nachrichten", "app-screenshots": "App-Store-Screenshots & Creatives",
};

/** "Unternehmen aus …" */
export const REGION_AUS_DE: Record<Region, string> = {
  TR: "der Türkei", UK: "dem Vereinigten Königreich", US: "den USA", DE: "Deutschland", EU: "der EU", AE: "den VAE", GLOBAL: "aller Welt", ES: "Spanien", FR: "Frankreich", NL: "den Niederlande", PL: "Polen", BR: "Brasilien", IN: "Indien", SG: "Singapur", PK: "Pakistan", NG: "Nigeria", MX: "Mexiko",
};
/** Short place names for chips. */
export const REGION_SHORT_DE: Record<Region, string> = { TR: "Türkei", UK: "UK", US: "USA", DE: "Deutschland", EU: "Europa", AE: "VAE", GLOBAL: "Weltweit", ES: "Spanien", FR: "Frankreich", NL: "Niederlande", PL: "Polen", BR: "Brasilien", IN: "Indien", SG: "Singapur", PK: "Pakistan", NG: "Nigeria", MX: "Mexiko" };

export const MATCH_LABEL_DE: Record<string, string> = {
  "Exceptional Match": "Außergewöhnliche Übereinstimmung", "Excellent Match": "Hervorragende Übereinstimmung", "Strong Match": "Starke Übereinstimmung",
  "Good Match": "Gute Übereinstimmung", "Partial Match": "Teilweise Übereinstimmung", "Low Match": "Geringe Übereinstimmung",
};
