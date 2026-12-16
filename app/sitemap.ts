import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { tools, toolsInCategory } from "@/data/tools";
import { categories } from "@/data/categories";
import { calculators } from "@/lib/calculators";
import { MIN_TOOLS_TO_INDEX } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/tools", "/stack", "/calculators", "/disclosure",
    ...tools.map((t) => `/tools/${t.slug}`),
    ...categories.filter((c) => toolsInCategory(c.slug).length >= MIN_TOOLS_TO_INDEX).map((c) => `/categories/${c.slug}`),
    ...calculators.map((c) => `/calculators/${c.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
