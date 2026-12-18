import { NextResponse, type NextRequest } from "next/server";
import { track } from "@/lib/analytics";

/**
 * "Was this helpful?" votes. Anonymous: place + yes/no, and an optional short note
 * with emails, URLs and long numbers removed. Nothing ties a vote to a person.
 */
const scrub = (s: string) => s.replace(/\S+@\S+/g, "[email]").replace(/https?:\/\/\S+/g, "[link]").replace(/\d{5,}/g, "[number]").slice(0, 120);

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null) as { place?: string; vote?: string; note?: string } | null;
  const place = String(body?.place ?? "").replace(/[^a-z0-9:-]/gi, "").slice(0, 80);
  const vote = body?.vote === "yes" ? "yes" : body?.vote === "no" ? "no" : null;
  if (!place || !vote) return NextResponse.json({ ok: false }, { status: 400 });
  const note = body?.note ? scrub(String(body.note)).trim() : "";
  await track([["helpful", `${place}:${vote}`], ["missing", note ? `${place}: ${note}` : null]]);
  return NextResponse.json({ ok: true });
}
