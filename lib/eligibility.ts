import { tools } from "@/data/tools";
import type { Region, UseCase } from "@/data/types";
import { companyCountry, profileOf } from "@/lib/match/score";
import { REGION_LABELS } from "@/lib/match/vocab";
import { toolsDe } from "@/data/de/tools";
import { toolsEs } from "@/data/es/tools";
import { toolTextEs } from "@/data/es/tool-text";

/** Countries a user can pick (company registration country). */
export const ELIGIBILITY_COUNTRIES: Region[] = ["TR", "UK", "US", "DE", "EU", "AE", "ES", "FR", "NL", "PL", "BR", "IN", "SG", "PK", "NG", "MX"];
const ACCOUNT_USES: UseCase[] = ["business-account", "multi-currency", "receive-payments", "marketplace-payouts", "payouts"];

export type Status = "accepts" | "not-accepted" | "unverified";
export interface EligibilityRow { slug: string; name: string; status: Status; price?: string; jobs: string[] }

const JOB_DE: Partial<Record<UseCase, string>> = {
  "business-account": "Geschäftskonto", "multi-currency": "Mehrere Währungen", "receive-payments": "Zahlungen empfangen",
  "marketplace-payouts": "Marktplatz-Auszahlungen", payouts: "Lieferanten & Freelancer bezahlen",
};
const JOB_ES: Partial<Record<UseCase, string>> = {
  "business-account": "Cuenta de empresa", "multi-currency": "Multidivisa", "receive-payments": "Recibir pagos",
  "marketplace-payouts": "Cobros de marketplaces", payouts: "Pagar a proveedores y freelancers",
};
const JOB: Partial<Record<UseCase, string>> = {
  "business-account": "Business account", "multi-currency": "Multi-currency", "receive-payments": "Receive payments",
  "marketplace-payouts": "Marketplace payouts", payouts: "Pay suppliers & freelancers",
};

/** Business-account and payment tools grouped by whether they take companies registered in `country`. Verified data only. */
export function eligibilityFor(country: Region, locale: "en" | "de" | "es" = "en"): EligibilityRow[] {
  return tools
    .filter((t) => ["business-banking", "international-payments"].includes(t.category) || profileOf(t).useCases.includes("business-account"))
    .map((t) => {
      const p = profileOf(t);
      const c = companyCountry(t, country);
      const status: Status = c.status === "blocked" && c.verified ? "not-accepted" : c.status === "accepts" ? "accepts" : "unverified";
      return {
        slug: t.slug, name: t.name, status,
        price: p.verification.pricing !== "verified" ? undefined : locale === "de" ? toolsDe[t.slug]?.price : locale === "es" ? toolTextEs[t.slug]?.price ?? toolsEs[t.slug]?.price : p.pricing.note,
        jobs: p.useCases.filter((u) => ACCOUNT_USES.includes(u)).map((u) => (locale === "de" ? JOB_DE : locale === "es" ? JOB_ES : JOB)[u]!),
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export const countryLabel = (r: Region) => REGION_LABELS[r].replace(/^the /, "");
