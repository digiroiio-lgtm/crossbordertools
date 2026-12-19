import sitemap from "@/app/sitemap";
import { sitemapXml } from "@/lib/sitemap-xml";

export const dynamic = "force-static";
export const GET = () => sitemapXml(sitemap(), "de");
