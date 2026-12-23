import { COUNTRY_CHECKS } from "@/data/country-checks";
import { getTool } from "@/data/tools";
import type { Region, Tool } from "@/data/types";
import { toolsDe } from "@/data/de/tools";
import { toolsEs } from "@/data/es/tools";
import { parseIntent } from "@/lib/match/intent";
import { companyCountry, matchScore, profileOf } from "@/lib/match/score";
import { eligibilityFor } from "@/lib/eligibility";

/**
 * Country pages: which business-account and payment providers accept companies registered in one country.
 * Everything comes from verified data (data/country-checks.ts and the tool profiles); nothing is written per page.
 */
export interface CountryMeta { region: Region; en: string; enSlug: string; de: string; deSlug: string; /** German "in …" form. */ deIn: string; flag: string }

export const COUNTRY_PAGES: CountryMeta[] = [
  { region: "ES", en: "Spain", enSlug: "spain", de: "Spanien", deSlug: "spanien", deIn: "in Spanien", flag: "🇪🇸" },
  { region: "FR", en: "France", enSlug: "france", de: "Frankreich", deSlug: "frankreich", deIn: "in Frankreich", flag: "🇫🇷" },
  { region: "NL", en: "the Netherlands", enSlug: "netherlands", de: "Niederlande", deSlug: "niederlande", deIn: "in den Niederlanden", flag: "🇳🇱" },
  { region: "PL", en: "Poland", enSlug: "poland", de: "Polen", deSlug: "polen", deIn: "in Polen", flag: "🇵🇱" },
  { region: "BR", en: "Brazil", enSlug: "brazil", de: "Brasilien", deSlug: "brasilien", deIn: "in Brasilien", flag: "🇧🇷" },
  { region: "IN", en: "India", enSlug: "india", de: "Indien", deSlug: "indien", deIn: "in Indien", flag: "🇮🇳" },
  { region: "SG", en: "Singapore", enSlug: "singapore", de: "Singapur", deSlug: "singapur", deIn: "in Singapur", flag: "🇸🇬" },
  { region: "PK", en: "Pakistan", enSlug: "pakistan", de: "Pakistan", deSlug: "pakistan", deIn: "in Pakistan", flag: "🇵🇰" },
  { region: "NG", en: "Nigeria", enSlug: "nigeria", de: "Nigeria", deSlug: "nigeria", deIn: "in Nigeria", flag: "🇳🇬" },
  { region: "MX", en: "Mexico", enSlug: "mexico", de: "Mexiko", deSlug: "mexiko", deIn: "in Mexiko", flag: "🇲🇽" },
];

export const countryByEnSlug = (s: string) => COUNTRY_PAGES.find((c) => c.enSlug === s);
export const countryByDeSlug = (s: string) => COUNTRY_PAGES.find((c) => c.deSlug === s);
/** "the Netherlands" → "The Netherlands" at the start of a sentence or title. */
export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export interface CountryRow {
  tool: Tool;
  jobs: string[];
  price?: string;
  checkedAt?: string;
  source?: string;
  score?: number;
}

export interface CountryData {
  meta: CountryMeta;
  accepts: CountryRow[];
  rejects: CountryRow[];
  unverified: CountryRow[];
  /** US formation services that accept founders from this country. */
  formation: CountryRow[];
  checkedAt: string;
  total: number;
}

const FORMATION = ["doola", "firstbase", "stripe-atlas"];

function row(t: Tool, region: Region, jobs: string[], price?: string): CountryRow {
  const check = COUNTRY_CHECKS[t.slug];
  const p = profileOf(t);
  const own = check && (check.accepts.includes(region) || check.rejects.includes(region));
  return {
    tool: t, jobs, price,
    checkedAt: own ? check.checkedAt : p.verification.checkedAt,
    source: (own && check.sources[0]) || p.verification.sources?.[0],
  };
}

export function countryData(meta: CountryMeta, locale: "en" | "de" | "es" = "en"): CountryData {
  const region = meta.region;
  // Ranked by Tool Match Score for "business account + receiving payments" with this company country. No commission input.
  const intent = { ...parseIntent(""), needs: ["banking" as const], specificNeeds: ["banking" as const], useCases: ["business-account" as const, "multi-currency" as const, "receive-payments" as const], origin: region };
  const rows = eligibilityFor(region, locale).map((e) => {
    const t = getTool(e.slug)!;
    return { status: e.status, row: { ...row(t, region, e.jobs, e.price), score: matchScore(t, intent, "banking").total } };
  });
  const by = (s: string) => rows.filter((r) => r.status === s).map((r) => r.row);
  const accepts = by("accepts").sort((a, b) => (b.score ?? 0) - (a.score ?? 0) || a.tool.name.localeCompare(b.tool.name));
  const formation = FORMATION.map(getTool).filter((t): t is Tool => !!t && companyCountry(t, region).status === "accepts")
    .map((t) => row(t, region, [], profileOf(t).verification.pricing === "verified" ? (locale === "de" ? toolsDe[t.slug]?.price : locale === "es" ? toolsEs[t.slug]?.price : profileOf(t).pricing.note) : undefined));
  const dates = [...accepts, ...by("not-accepted"), ...formation].map((r) => r.checkedAt ?? "").filter(Boolean).sort();
  return { meta, accepts, rejects: by("not-accepted"), unverified: by("unverified"), formation, checkedAt: dates.at(-1) ?? "", total: rows.length };
}

/** Plain list: "A, B and C" / "A, B und C". */
export const andList = (xs: string[], and = "and") => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} ${and} ${xs.at(-1)}`);
