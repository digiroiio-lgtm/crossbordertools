/**
 * Syncs Reditus partnership states into data/partner-tools.ts.
 *
 *   REDITUS_API_KEY=... npx tsx scripts/reditus-sync.ts [--dry]
 *
 * - accepted  -> status "approved"; affiliateUrl is filled when empty
 *               (LINK_OVERRIDES, else <official origin>/?red=werris)
 * - pending   -> status "pending" (never downgrades an approved tool)
 * - declined / terminated -> status "not-applied", affiliateUrl cleared
 * Programs we have no tool for are listed so they can be reviewed and added by hand.
 * The API does not return affiliate links, so check new links once in Reditus > Links.
 */
import { readFileSync, writeFileSync } from "node:fs";

const KEY = process.env.REDITUS_API_KEY;
const DRY = process.argv.includes("--dry");
const FILE = "data/partner-tools.ts";
const REF = "werris";

/** Reditus program name -> our slug, where the names differ. */
const NAME_TO_SLUG: Record<string, string> = {
  "Superside": "superside-pro",
  "Woodpecker.co": "woodpecker",
  "Positive Signitic": "signitic",
  "Positive User": "user-com",
  "Positive noCRM": "nocrm",
  "Positive rapidmail": "rapidmail",
  "Billing Now": "billingnow",
  "Eurekaa.io": "eurekaa",
  "Convert Insights": "convert",
  "Geo Targetly": "geo-targetly",
  "WarmupInbox": "warmupinbox",
  "AltText.ai": "alttext-ai",
  "Simplybook.me": "simplybook",
};

/** Links that do not follow the <origin>/?red=werris pattern or use a different host. */
const LINK_OVERRIDES: Record<string, string> = {
  joiin: "https://joiin.co/?red=werris&utm_source=werris&utm_medium=revshare&utm_affiliate_network=reditus",
  "grape-leads": "https://grapeleads.com/?gr_pk=wqma",
  "superside-pro": "https://www.superads.ai/?red=werris",
};

const norm = (s: string) => s.toLowerCase().replace(/^positive\s+/, "").replace(/\.(ai|io|co|me|com)$/, "").replace(/[^a-z0-9]/g, "");

type Program = { name: string; state: string };

async function fetchPrograms(): Promise<Program[]> {
  const out: Program[] = [];
  for (let page = 1; page < 50; page++) {
    const res = await fetch(`https://api.getreditus.com/api/v1/affiliate/programs?page=${page}&per_page=50`, {
      headers: { Authorization: `Bearer ${KEY}`, Accept: "application/json" },
    });
    if (!res.ok) throw new Error(`Reditus API ${res.status}: ${(await res.text()).slice(0, 200)}`);
    const json: any = await res.json();
    for (const d of json.data ?? []) out.push({ name: d.attributes.name, state: d.attributes.state });
    if (!json.meta?.pagination?.has_more) break;
  }
  return out;
}

function blockBounds(s: string, slug: string, end: number): [number, number] | null {
  const i = s.indexOf(`"slug": "${slug}"`);
  if (i === -1 || i > end) return null;
  const a = Math.max(s.lastIndexOf("\n{", i), s.lastIndexOf("\n {", i));
  const b = Math.min(...[s.indexOf("\n}", i), s.indexOf("\n }", i)].filter((x) => x !== -1));
  return [a, b];
}

async function main() {
  const fromIdx = process.argv.indexOf("--from");
  if (!KEY && fromIdx === -1) throw new Error("REDITUS_API_KEY is not set (or pass --from states.json)");
  let s = readFileSync(FILE, "utf8");
  const end = s.indexOf("export const partnerProfiles");
  const slugs = [...s.slice(0, end).matchAll(/"slug": "([^"]+)"/g)].map((m) => m[1]);
  const names = new Map<string, string>();
  for (const slug of slugs) {
    const bb = blockBounds(s, slug, end)!;
    const name = s.slice(bb[0], bb[1]).match(/"name": "([^"]*)"/)?.[1] ?? slug;
    names.set(norm(name), slug);
    names.set(norm(slug), slug);
  }

  // --from states.json: [{ "name": "Compass", "state": "accepted" }, ...] read from Reditus > My Partnerships
  const programs: Program[] = fromIdx !== -1 ? JSON.parse(readFileSync(process.argv[fromIdx + 1], "utf8")) : await fetchPrograms();
  const report: string[] = [];
  const unmatched: string[] = [];

  for (const p of programs) {
    const slug = NAME_TO_SLUG[p.name] ?? names.get(norm(p.name));
    if (!slug || !slugs.includes(slug)) { unmatched.push(`${p.name} (${p.state})`); continue; }
    const end2 = s.indexOf("export const partnerProfiles");
    const [a, b] = blockBounds(s, slug, end2)!;
    let blk = s.slice(a, b);
    const status = blk.match(/"status": "([^"]*)"/)?.[1];
    const url = blk.match(/"affiliateUrl": "([^"]*)"/)?.[1] ?? "";
    const official = blk.match(/"officialUrl": "([^"]*)"/)?.[1] ?? "";

    if (p.state === "accepted") {
      const link = url || LINK_OVERRIDES[slug] || `${new URL(official).origin}/?red=${REF}`;
      if (status !== "approved" || url !== link) {
        blk = blk.replace(/"status": "[^"]*"/, `"status": "approved"`).replace(/"affiliateUrl": "[^"]*"/, `"affiliateUrl": "${link}"`);
        report.push(`APPROVED  ${slug} -> ${link}${url ? "" : "  (new link: confirm in Reditus > Links)"}`);
      }
    } else if (p.state === "pending") {
      if (status !== "approved" && status !== "pending") {
        blk = blk.replace(/"status": "[^"]*"/, `"status": "pending"`);
        report.push(`PENDING   ${slug}`);
      }
    } else if (p.state === "declined" || p.state === "terminated") {
      if (status !== "not-applied" || url) {
        blk = blk.replace(/"status": "[^"]*"/, `"status": "not-applied"`).replace(/"affiliateUrl": "[^"]*"/, `"affiliateUrl": ""`);
        report.push(`${p.state.toUpperCase()}  ${slug} (link removed)`);
      }
    }
    s = s.slice(0, a) + blk + s.slice(b);
  }

  console.log(`Reditus programs: ${programs.length}`);
  console.log(report.length ? report.join("\n") : "No changes.");
  if (unmatched.length) console.log(`\nNot on the site yet (review and add):\n- ${unmatched.join("\n- ")}`);
  if (report.length && !DRY) writeFileSync(FILE, s);
}

main().catch((e) => { console.error(e.message); process.exit(1); });
