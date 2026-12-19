import { NextResponse } from "next/server";
import { parseIntent } from "@/lib/match/intent";
import { findMatches } from "@/lib/match/match";
import { previewOf } from "@/lib/match/preview";

/** Live preview for the homepage score card while someone types.
 *  Rule-based only: no AI call, no logging, no analytics. The full search happens on the finder page. */
export function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const q = (params.get("q") ?? "").trim().slice(0, 300);
  const locale = params.get("locale") === "de" ? "de" : "en";
  const headers = { "cache-control": "no-store" };
  if (q.length < 8) return NextResponse.json({ match: null }, { headers });
  const intent = parseIntent(q);
  const top = intent.needs.length ? findMatches(intent).results[0] : undefined;
  return NextResponse.json({ match: top ? previewOf(top, locale) : null }, { headers });
}
