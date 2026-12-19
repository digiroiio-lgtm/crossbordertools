import { tools } from "@/data/tools";
import { guides } from "@/data/guides";
import { questions } from "@/data/questions";
import { playbooks } from "@/data/playbooks";
import { profileOf } from "@/lib/match/score";

/** Latest date any listed fact was checked or reviewed (ISO yyyy-mm-dd). Drives dateModified and "Last updated". */
export function siteLastUpdated(): string {
  const dates = [
    ...tools.map((t) => profileOf(t).verification.checkedAt),
    ...guides.map((g) => g.reviewedAt),
    ...questions.map((q) => q.reviewedAt),
    ...playbooks.map((p) => p.reviewedAt),
  ].filter((d): d is string => Boolean(d));
  return dates.sort().at(-1)!;
}

export const longDate = (iso: string, locale: "en" | "de") =>
  new Date(iso + "T00:00:00Z").toLocaleDateString(locale === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
