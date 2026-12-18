import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { tools, toolsInCategory, getTool } from "@/data/tools";
import { categories } from "@/data/categories";
import { calculators } from "@/lib/calculators";
import { MIN_TOOLS_TO_INDEX } from "@/data/seo";
import { comparisons } from "@/data/comparisons";
import { guides } from "@/data/guides";
import { questions } from "@/data/questions";
import { alternativePages } from "@/lib/alternatives";
import { profileOf } from "@/lib/match/score";

/** Last significant content change of the site's static pages (update when they change). */
const SITE_UPDATED = "2026-12-18";

/** Newest verification date among the given tools — the page content changes when their data does. */
const latest = (slugs: string[]) =>
  slugs.map((s) => getTool(s)).filter((t) => !!t).map((t) => profileOf(t!).verification.checkedAt ?? "").sort().at(-1) || SITE_UPDATED;

export default function sitemap(): MetadataRoute.Sitemap {
  const all = tools.map((t) => t.slug);
  const entries: [string, string][] = [
    ...["", "/tools", "/stack", "/calculators", "/compare", "/best", "/alternatives", "/questions", "/resources", "/methodology"].map((p): [string, string] => [p, latest(all)]),
    ...["/disclosure", "/about", "/contact", "/terms", "/privacy", "/cookies"].map((p): [string, string] => [p, SITE_UPDATED]),
    ...tools.map((t): [string, string] => [`/tools/${t.slug}`, profileOf(t).verification.checkedAt ?? SITE_UPDATED]),
    ...categories.filter((c) => toolsInCategory(c.slug).length >= MIN_TOOLS_TO_INDEX).map((c): [string, string] => [`/categories/${c.slug}`, latest(toolsInCategory(c.slug).map((t) => t.slug))]),
    ...calculators.map((c): [string, string] => [`/calculators/${c.slug}`, latest(c.partners)]),
    ["/calculators/business-account-eligibility", SITE_UPDATED],
    ...comparisons.map((c): [string, string] => [`/compare/${c.slug}`, latest([c.a, c.b])]),
    ...guides.map((g): [string, string] => [`/best/${g.slug}`, g.reviewedAt]),
    ...alternativePages().map((a): [string, string] => [`/alternatives/${a.base.slug}`, latest([a.base.slug, ...a.alts.map((m) => m.tool.slug)])]),
    ...questions.map((q): [string, string] => [`/questions/${q.slug}`, q.reviewedAt]),
  ];
  return entries.map(([p, d]) => ({ url: `${site.url}${p}`, lastModified: d }));
}
