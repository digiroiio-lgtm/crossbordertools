/**
 * Syncs Dub Partners program states and links into data/partner-tools.ts.
 *
 *   npx tsx scripts/dub-sync.ts --from dub-states.json [--dry]
 *
 * Dub's public API covers the program (vendor) side only, so the input is read by hand
 * (or by the browser assistant) from partners.dub.co > Programs:
 *   [{ "name": "Framer", "state": "enrolled", "link": "https://framer.link/yourgrowthtools" },
 *    { "name": "beehiiv", "state": "pending" }, ...]
 *
 * States (as shown in Dub):
 * - enrolled / approved -> status "approved", affiliateUrl set from "link" (required)
 * - pending / applied   -> status "pending" (never downgrades an approved tool)
 * - rejected / declined / deactivated / banned -> status "not-applied", affiliateUrl cleared
 * Only tools with "network": "Dub" are touched. Unmatched programs are listed for review.
 */
import { readFileSync, writeFileSync } from "node:fs";

const DRY = process.argv.includes("--dry");
const FILE = "data/partner-tools.ts";

/** Dub program name -> our slug, where the names differ. */
const NAME_TO_SLUG: Record<string, string> = {
  "Cal.com": "cal-com",
  "Viktor.com": "viktor",
};

export const norm = (s: string) => s.toLowerCase().replace(/\.(ai|io|co|com|app|so)$/, "").replace(/[^a-z0-9]/g, "");

export type DubProgram = { name: string; state: string; link?: string };

const APPROVED = new Set(["enrolled", "approved", "active"]);
const PENDING = new Set(["pending", "applied", "invited"]);
const REMOVED = new Set(["rejected", "declined", "deactivated", "banned", "archived"]);

function blockBounds(s: string, slug: string, end: number): [number, number] | null {
  const i = s.indexOf(`"slug": "${slug}"`);
  if (i === -1 || i > end) return null;
  const a = Math.max(s.lastIndexOf("\n{", i), s.lastIndexOf("\n {", i));
  const b = Math.min(...[s.indexOf("\n}", i), s.indexOf("\n }", i)].filter((x) => x !== -1));
  return [a, b];
}

export function applyDubStates(src: string, programs: DubProgram[]) {
  let s = src;
  const end = s.indexOf("export const partnerProfiles") === -1 ? s.length : s.indexOf("export const partnerProfiles");
  const slugs = [...s.slice(0, end).matchAll(/"slug": "([^"]+)"/g)].map((m) => m[1]);
  const names = new Map<string, string>();
  for (const slug of slugs) {
    const [a, b] = blockBounds(s, slug, end)!;
    const blk = s.slice(a, b);
    if (!/"network": "Dub"/.test(blk)) continue;
    const name = blk.match(/"name": "([^"]*)"/)?.[1] ?? slug;
    names.set(norm(name), slug);
    names.set(norm(slug), slug);
  }

  const report: string[] = [];
  const unmatched: string[] = [];
  const errors: string[] = [];

  for (const p of programs) {
    const state = p.state.toLowerCase();
    const slug = NAME_TO_SLUG[p.name] ?? names.get(norm(p.name));
    if (!slug || ![...names.values()].includes(slug)) { unmatched.push(`${p.name} (${state})`); continue; }
    const end2 = s.indexOf("export const partnerProfiles") === -1 ? s.length : s.indexOf("export const partnerProfiles");
    const [a, b] = blockBounds(s, slug, end2)!;
    let blk = s.slice(a, b);
    const status = blk.match(/"status": "([^"]*)"/)?.[1];
    const url = blk.match(/"affiliateUrl": "([^"]*)"/)?.[1] ?? "";

    if (APPROVED.has(state)) {
      const link = (p.link ?? "").trim();
      if (!/^https:\/\/\S+$/.test(link)) { errors.push(`${p.name}: enrolled but no valid https link given — skipped`); continue; }
      if (status !== "approved" || url !== link) {
        blk = blk.replace(/"status": "[^"]*"/, `"status": "approved"`).replace(/"affiliateUrl": "[^"]*"/, `"affiliateUrl": "${link}"`);
        report.push(`APPROVED  ${slug} -> ${link}`);
      }
    } else if (PENDING.has(state)) {
      if (status !== "approved" && status !== "pending") {
        blk = blk.replace(/"status": "[^"]*"/, `"status": "pending"`);
        report.push(`PENDING   ${slug}`);
      }
    } else if (REMOVED.has(state)) {
      if (status !== "not-applied" || url) {
        blk = blk.replace(/"status": "[^"]*"/, `"status": "not-applied"`).replace(/"affiliateUrl": "[^"]*"/, `"affiliateUrl": ""`);
        report.push(`${state.toUpperCase()}  ${slug} (link removed)`);
      }
    } else {
      errors.push(`${p.name}: unknown state "${p.state}" — skipped`);
    }
    s = s.slice(0, a) + blk + s.slice(b);
  }
  return { out: s, report, unmatched, errors };
}

function main() {
  const fromIdx = process.argv.indexOf("--from");
  if (fromIdx === -1) throw new Error("Pass --from dub-states.json (read from partners.dub.co > Programs)");
  const programs: DubProgram[] = JSON.parse(readFileSync(process.argv[fromIdx + 1], "utf8"));
  const { out, report, unmatched, errors } = applyDubStates(readFileSync(FILE, "utf8"), programs);
  console.log(`Dub programs: ${programs.length}`);
  console.log(report.length ? report.join("\n") : "No changes.");
  if (errors.length) console.log(`\nSkipped:\n- ${errors.join("\n- ")}`);
  if (unmatched.length) console.log(`\nNot on the site yet (review and add):\n- ${unmatched.join("\n- ")}`);
  if (report.length && !DRY) writeFileSync(FILE, out);
}

if (process.argv[1]?.endsWith("dub-sync.ts")) {
  try { main(); } catch (e: any) { console.error(e.message); process.exit(1); }
}
