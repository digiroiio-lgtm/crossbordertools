import { NextResponse } from "next/server";
import { getTool } from "@/data/tools";
import { FORMSPREE_FORM_ID, site } from "@/lib/site";
import { toolTextDe } from "@/data/de/tool-text";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Only known tool slugs go into the email, so the form can't be used to send arbitrary text. */
function planEmail(slugs: unknown, extras: unknown, de = false) {
  const pick = (v: unknown) => (Array.isArray(v) ? v : []).map((s) => (typeof s === "string" ? getTool(s) : undefined)).filter((t) => !!t).slice(0, 8);
  const main = pick(slugs), more = pick(extras);
  const row = (t: NonNullable<ReturnType<typeof getTool>>) =>
    `<li style="margin:0 0 12px"><a href="${site.url}/tools/${t.slug}"><strong>${esc(t.name)}</strong></a><br><span style="color:#475569">${esc(de ? toolTextDe[t.slug]?.tagline ?? t.description : t.description)}</span></li>`;
  const html = de ? `<div style="font-family:system-ui,sans-serif;max-width:560px">
<h2>Ihr Plan für Business-Software</h2>
<p>Diese Tools passen laut ${esc(site.name)} zu Ihrem Unternehmen:</p>
<ul style="padding-left:18px">${main.map(row).join("")}</ul>
${more.length ? `<p>Optional, passt gut dazu:</p><ul style="padding-left:18px">${more.map(row).join("")}</ul>` : ""}
<p>Preise und Länderregeln ändern sich oft. Prüfen Sie daher vor der Anmeldung die Website des Anbieters. Den Tool-Finder können Sie jederzeit erneut nutzen: <a href="${site.url}/de/finder">${site.url}/de/finder</a></p>
<p style="color:#64748b;font-size:12px">Sie haben diese E-Mail auf ${esc(site.domain)} angefordert. Wir tragen Sie in keine Liste ein. Einige Links auf unserer Website sind Affiliate-Links; siehe ${site.url}/disclosure. ${esc(site.legal.entity)}.</p>
</div>` : `<div style="font-family:system-ui,sans-serif;max-width:560px">
<h2>Your business tool plan</h2>
<p>Here are the tools you matched with on ${esc(site.name)}:</p>
<ul style="padding-left:18px">${main.map(row).join("")}</ul>
${more.length ? `<p>Optional, works well alongside:</p><ul style="padding-left:18px">${more.map(row).join("")}</ul>` : ""}
<p>Prices and country rules change often, so check each provider's site before you sign up. Run the matcher again any time: <a href="${site.url}/find">${site.url}/find</a></p>
<p style="color:#64748b;font-size:12px">You asked for this email on ${esc(site.domain)}. We don't add you to any list. Some links on our site are affiliate links; see ${site.url}/disclosure. ${esc(site.legal.entity)}.</p>
</div>`;
  return { html, count: main.length + more.length };
}

/** "Email me my plan": sends the plan via Resend when RESEND_API_KEY is set. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return NextResponse.json({ ok: false, error: "Please enter a valid email." }, { status: 400 });
  const de = body?.locale === "de";
  const { html, count } = planEmail(body?.stack?.tools, body?.stack?.extras, de);
  if (!count) return NextResponse.json({ ok: false, error: "No plan to send." }, { status: 400 });

  // Every request also reaches the owner's inbox through Formspree, so no lead is lost.
  const tools = [body?.stack?.tools, body?.stack?.extras].flatMap((v) => (Array.isArray(v) ? v : []))
    .map((s) => (typeof s === "string" ? getTool(s)?.name : undefined)).filter(Boolean).join(", ");
  const notified = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
    method: "POST",
    headers: { accept: "application/json", "content-type": "application/json" },
    body: JSON.stringify({ email, _subject: "New plan request on YourGrowthTools", source: "Email me my plan", tools }),
  }).then((r) => r.ok).catch(() => false);
  if (!notified) console.error(JSON.stringify({ event: "lead_notify_failed" }));

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (!notified) return NextResponse.json({ ok: false, error: "We couldn't save your request. Please try again later." }, { status: 502 });
    return NextResponse.json({ ok: true, sent: false });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({ from: `${site.name} <plans@yourgrowthtools.com>`, to: [email], reply_to: site.legal.email, subject: de ? "Ihr Plan für Business-Software" : "Your business tool plan", html }),
  }).catch(() => null);
  if (!res?.ok) {
    console.error(JSON.stringify({ event: "lead_send_failed", status: res?.status ?? null }));
    return NextResponse.json({ ok: false, error: "We couldn't send the email. Please try again later." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, sent: true });
}
