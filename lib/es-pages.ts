/**
 * The Spanish pilot: a fixed set of 33 pages (30 content pages + 3 legal pages), each the translation of an English page.
 * One source for routes (generateStaticParams), the sitemap and hreflang. Add a page here only
 * when its Spanish content exists and is complete; never index machine-thin pages.
 */

/** English guide slug → Spanish slug (content in data/es/guides.ts). */
export const ES_GUIDES: Record<string, string> = {
  "sales-tax-software": "software-impuesto-sobre-ventas",
  "pay-international-contractors": "pagar-contratistas-internacionales",
  "appointment-scheduling-software": "software-de-citas",
  "ecommerce-email-marketing": "email-marketing-tienda-online",
  "business-bank-account-non-residents": "cuenta-bancaria-empresa-no-residentes",
  "receive-international-payments": "recibir-pagos-internacionales",
  "ecommerce-accounting-software": "software-contabilidad-ecommerce",
  "invoicing-software": "software-de-facturacion",
};

/** Tool pages with Spanish text (data/es/tool-text.ts). Same slug in both languages. */
export const ES_TOOLS = ["airwallex", "wise-business", "payoneer", "revolut-business", "deel", "remote", "quaderno", "quickbooks", "xero", "zoho-books", "calendly", "similarweb"] as const;

/** Comparison pages with Spanish reasons (data/es/comparisons.ts). Same slug in both languages. */
export const ES_COMPARISONS = ["airwallex-vs-wise", "airwallex-vs-payoneer", "wise-vs-payoneer"] as const;

/** Country pages: region → Spanish slug and names. */
export const ES_COUNTRIES = [
  { region: "ES", enSlug: "spain", slug: "espana", name: "España", in: "en España", flag: "🇪🇸" },
  { region: "MX", enSlug: "mexico", slug: "mexico", name: "México", in: "en México", flag: "🇲🇽" },
] as const;

export const ES_STATIC: [string, string][] = [
  ["", "/es"],
  ["/best", "/es/mejores"],
  ["/business-accounts", "/es/cuentas-empresa"],
  ["/disclosure", "/es/aviso-de-afiliados"],
  ["/about", "/es/sobre-nosotros"],
  ["/privacy", "/es/privacidad"],
  ["/cookies", "/es/cookies"],
  ["/terms", "/es/terminos"],
];

export const hasEs = (slug: string) => (ES_TOOLS as readonly string[]).includes(slug);
export const esToolHref = (slug: string) => (hasEs(slug) ? `/es/herramientas/${slug}` : `/tools/${slug}`);
export const esGuideHref = (enSlug: string) => (ES_GUIDES[enSlug] ? `/es/mejores/${ES_GUIDES[enSlug]}` : `/best/${enSlug}`);

/** Every Spanish page as [English path, Spanish path]. */
export function esPagePairs(): [string, string][] {
  return [
    ...ES_STATIC,
    ...Object.entries(ES_GUIDES).map(([en, es]): [string, string] => [`/best/${en}`, `/es/mejores/${es}`]),
    ...ES_TOOLS.map((s): [string, string] => [`/tools/${s}`, `/es/herramientas/${s}`]),
    ...ES_COMPARISONS.map((s): [string, string] => [`/compare/${s}`, `/es/comparar/${s}`]),
    ...ES_COUNTRIES.map((c): [string, string] => [`/business-accounts/${c.enSlug}`, `/es/cuentas-empresa/${c.slug}`]),
  ];
}
