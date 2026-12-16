import { NextResponse } from "next/server";

/** Captures "email me my stack" leads. MVP: logged only; connect Resend/HubSpot later. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ ok: false, error: "Please enter a valid email." }, { status: 400 });
  console.log(JSON.stringify({ event: "lead", email, stack: body?.stack ?? null, at: new Date().toISOString() }));
  return NextResponse.json({ ok: true });
}
