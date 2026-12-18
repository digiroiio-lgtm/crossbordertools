import type { Region } from "@/data/types";

const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
export const monatLabel = (iso: string) => `${MONATE[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

export const REGION_DE: Record<Region, string> = { TR: "Türkei", UK: "Vereinigtes Königreich", US: "USA", DE: "Deutschland", EU: "EU", AE: "VAE", GLOBAL: "weltweit" };
/** "in der Türkei", "in den USA" … */
export const REGION_IN_DE: Record<Region, string> = { TR: "in der Türkei", UK: "im Vereinigten Königreich", US: "in den USA", DE: "in Deutschland", EU: "in der EU", AE: "in den VAE", GLOBAL: "weltweit" };

const SUFFIX = " | YourGrowthTools";
/** "Die besten Rechnungsprogramme für KMU 2027", without the year if it doesn't fit 70 characters. */
export const yearTitleDe = (title: string, year?: number) => (year && `${title} ${year}${SUFFIX}`.length <= 70 ? `${title} ${year}` : title);
