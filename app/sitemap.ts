import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { tools, toolsInCategory } from "@/data/tools";
import { categories } from "@/data/categories";
import { calculators } from "@/lib/calculators";
import { MIN_TOOLS_TO_INDEX } from "@/data/seo";
import { comparisons } from "@/data/comparisons";
import { guides } from "@/data/guides";
import { questions } from "@/data/questions";
import { alternativePages } from "@/lib/alternatives";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/tools", "/stack", "/calculators", "/disclosure", "/about", "/contact", "/terms", "/privacy", "/cookies",
    ...tools.map((t) => `/tools/${t.slug}`),
    ...categories.filter((c) => toolsInCategory(c.slug).length >= MIN_TOOLS_TO_INDEX).map((c) => `/categories/${c.slug}`),
    ...calculators.map((c) => `/calculators/${c.slug}`),
    "/compare", ...comparisons.map((c) => `/compare/${c.slug}`),
    "/best", ...guides.map((g) => `/best/${g.slug}`),
    "/alternatives", ...alternativePages().map((a) => `/alternatives/${a.base.slug}`),
    "/questions", ...questions.map((q) => `/questions/${q.slug}`),
    "/resources", "/methodology",
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
