import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/go/", "/api/", "/admin"] }], sitemap: [`${site.url}/sitemap.xml`, `${site.url}/sitemap-en.xml`, `${site.url}/sitemap-de.xml`] };
}
