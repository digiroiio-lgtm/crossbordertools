import type { Region, Tool } from "@/data/types";
import { toolTextEs } from "@/data/es/tool-text";
import { toolsEs } from "@/data/es/tools";
import { profileOf } from "@/lib/match/score";

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
/** "diciembre de 2026". */
export const mesLabel = (iso: string) => `${MESES[Number(iso.slice(5, 7)) - 1]} de ${iso.slice(0, 4)}`;
/** "19 de diciembre de 2026". */
export const fechaEs = (iso: string) => `${Number(iso.slice(8, 10))} de ${mesLabel(iso)}`;

export const REGION_ES: Record<Region, string> = { TR: "Turquía", UK: "Reino Unido", US: "EE. UU.", DE: "Alemania", EU: "UE", AE: "EAU", GLOBAL: "todo el mundo", ES: "España", FR: "Francia", NL: "Países Bajos", PL: "Polonia", BR: "Brasil", IN: "India", SG: "Singapur", PK: "Pakistán", NG: "Nigeria", MX: "México" };

const SUFFIX = " | YourGrowthTools";
/** "Mejor software de facturación (2027)", without the year if it doesn't fit 70 characters. */
export const yearTitleEs = (title: string, year?: number) => (year && `${title} (${year})${SUFFIX}`.length <= 70 ? `${title} (${year})` : title);

/** Spanish "best for" list of a tool, if translated. */
export const bestForEs = (slug: string): string[] | undefined => toolTextEs[slug]?.bestFor ?? toolsEs[slug]?.bestFor;
/** Spanish verified price of a tool, only when the English price is verified and translated. */
export const priceEs = (t: Tool): string | undefined =>
  profileOf(t).verification.pricing === "verified" ? toolTextEs[t.slug]?.price ?? toolsEs[t.slug]?.price : undefined;
export const taglineEs = (t: Tool) => toolTextEs[t.slug]?.tagline;
