import { badgeAwards, badgeSvg, getBadge } from "@/lib/badges";

export const dynamicParams = true;
export function generateStaticParams() {
  return badgeAwards().map((b) => ({ id: `${b.id}.svg` }));
}

/** Badge image: /badges/<award id>.svg. An award that is no longer held falls back to a neutral badge. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!id.endsWith(".svg")) return new Response("Not found", { status: 404 });
  return new Response(badgeSvg(getBadge(id.slice(0, -4))), {
    headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=86400, s-maxage=86400", "X-Robots-Tag": "noindex" },
  });
}
