/**
 * Homepage "Business tool stacks by goal". Editorial order, kept here so it can change in one place.
 * Each card points at a playbook; logos, step and tool counts are computed from the playbook data.
 * The order is an editorial hypothesis (commercial intent and global relevance), not traffic data,
 * and it never changes how tools are scored inside a stack.
 */
export type StackIcon = "llc" | "hiring" | "banking" | "store" | "b2b" | "uk";

export interface FeaturedStack {
  id: string;
  playbook: string;
  icon: StackIcon;
  en: { title: string; text: string; cta: string };
  de: { title: string; text: string; cta: string };
}

export const FEATURED_STACKS: FeaturedStack[] = [
  { id: "start-us-llc", playbook: "start-a-us-llc-from-anywhere", icon: "llc",
    en: { title: "Start a US LLC from anywhere", text: "Formation, a US address, business banking, payments and bookkeeping for founders outside the US.", cta: "Explore LLC tools" },
    de: { title: "US-LLC von überall gründen", text: "Gründung, US-Adresse, Geschäftskonto, Zahlungen und Buchhaltung für Gründer außerhalb der USA.", cta: "LLC-Tools ansehen" } },
  { id: "hire-international-teams", playbook: "hire-your-first-employee-abroad", icon: "hiring",
    en: { title: "Hire & pay international teams", text: "Employer of record, contracts signed online and secure logins for your first hire abroad.", cta: "Explore hiring tools" },
    de: { title: "Internationale Teams einstellen", text: "Employer of Record, online unterschriebene Verträge und sichere Logins für die erste Einstellung im Ausland.", cta: "Hiring-Tools ansehen" } },
  { id: "global-business-account", playbook: "open-a-global-business-account", icon: "banking",
    en: { title: "Open a global business account", text: "Multi-currency accounts, client and marketplace payments, company cards and accounting sync.", cta: "Explore banking tools" },
    de: { title: "Globales Geschäftskonto eröffnen", text: "Mehrwährungskonten, Zahlungen von Kunden und Marktplätzen, Firmenkarten und Buchhaltungs-Sync.", cta: "Banking-Tools ansehen" } },
  { id: "launch-online-store", playbook: "launch-an-online-store-for-europe", icon: "store",
    en: { title: "Launch an online store", text: "Store platform, email marketing, shipping labels, accounting sync and support for selling across Europe.", cta: "Explore e-commerce tools" },
    de: { title: "Onlineshop starten", text: "Shop-System, E-Mail-Marketing, Versandlabels, Buchhaltungs-Sync und Support für den Verkauf in Europa.", cta: "E-Commerce-Tools ansehen" } },
  { id: "b2b-sales", playbook: "find-b2b-buyers-abroad", icon: "b2b",
    en: { title: "Find more B2B customers", text: "Trade data, decision-maker contacts, cold email that lands and a CRM to close deals.", cta: "Explore sales tools" },
    de: { title: "Mehr B2B-Kunden finden", text: "Handelsdaten, Kontakte von Entscheidern, Cold E-Mails, die ankommen, und ein CRM zum Abschließen.", cta: "Vertriebs-Tools ansehen" } },
  { id: "start-uk-company", playbook: "run-a-uk-company-from-abroad", icon: "uk",
    en: { title: "Start a UK limited company", text: "Registration, a business account, accounting and VAT, receipts and contracts for overseas founders.", cta: "Explore UK business tools" },
    de: { title: "UK Limited gründen", text: "Registrierung, Geschäftskonto, Buchhaltung und VAT, Belege und Verträge für Gründer im Ausland.", cta: "UK-Tools ansehen" } },
];
