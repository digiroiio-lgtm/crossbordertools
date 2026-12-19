import { sitemapIndex } from "@/lib/sitemap-xml";

export const dynamic = "force-static";
export const GET = () => sitemapIndex();
