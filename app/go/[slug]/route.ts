import { NextResponse, after, type NextRequest } from "next/server";
import { track } from "@/lib/analytics";
import { getTool } from "@/data/tools";

/**
 * Outbound partner redirect. Logs every click as one JSON line (visible in
 * Vercel logs / any log drain) so EPC per tool and per page can be computed
 * later. Uses the approved affiliate link when we have one, else the official site.
 */
export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return NextResponse.redirect(new URL("/tools", req.url), 302);

  const src = req.nextUrl.searchParams.get("src") ?? "direct";
  console.log(JSON.stringify({ event: "affiliate_click", tool: slug, src, ref: req.headers.get("referer"), country: req.headers.get("x-vercel-ip-country"), at: new Date().toISOString() }));

  const country = req.headers.get("x-vercel-ip-country");
  after(() => track([["click", slug], ["src", src.slice(0, 60)], ["country", country ?? "unknown"]]));

  const dest = new URL(tool.affiliateUrl || tool.officialUrl);
  if (!tool.affiliateUrl) dest.searchParams.set("utm_source", "yourgrowthtools");
  const res = NextResponse.redirect(dest, 302);
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}
