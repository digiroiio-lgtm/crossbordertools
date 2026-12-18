/**
 * Monthly German translation batch for tool text.
 *
 *   npm run de:missing                 → writes de-missing.json: English text of every tool without German text
 *   npm run de:merge -- translated.json → adds the translated tools to data/de/tool-text.ts
 *
 * Translate de-missing.json keeping the same keys and array lengths (German number format:
 * "29,95 $", "6.000 $", "0,23 %"). After merging, run `npm test`: it checks every amount
 * in the German text against the English data.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { tools } from "../data/tools";
import { profileOf } from "../lib/match/score";
import { toolTextDe, type ToolTextDe } from "../data/de/tool-text";

const FILE = "data/de/tool-text.ts";
const [cmd, arg] = process.argv.slice(2);

if (cmd === "missing") {
  const out: Record<string, unknown> = {};
  for (const t of tools) {
    if (toolTextDe[t.slug]) continue;
    const p = profileOf(t);
    out[t.slug] = {
      tagline: t.tagline, bestFor: t.bestFor, benefits: p.benefits, limitations: p.limitations, ctaLabel: p.ctaLabel,
      ...(p.verification.pricing === "verified" && p.pricing.note ? { price: p.pricing.note } : {}),
    };
  }
  writeFileSync("de-missing.json", JSON.stringify(out, null, 1) + "\n");
  console.log(`${Object.keys(out).length} tool(s) need German text → de-missing.json`);
} else if (cmd === "merge" && arg) {
  const add = JSON.parse(readFileSync(arg, "utf8")) as Record<string, ToolTextDe>;
  const known = new Set(tools.map((t) => t.slug));
  const merged = { ...toolTextDe };
  for (const [slug, d] of Object.entries(add)) {
    if (!known.has(slug)) throw new Error(`Unknown tool: ${slug}`);
    if (typeof d.tagline !== "string" || !Array.isArray(d.benefits) || !Array.isArray(d.limitations) || !Array.isArray(d.bestFor) || typeof d.ctaLabel !== "string") throw new Error(`Bad shape: ${slug}`);
    merged[slug] = { tagline: d.tagline, bestFor: d.bestFor, benefits: d.benefits, limitations: d.limitations, ctaLabel: d.ctaLabel, ...(d.price ? { price: d.price } : {}) };
  }
  const sorted = Object.fromEntries(Object.entries(merged).sort(([a], [b]) => a.localeCompare(b)));
  const src = readFileSync(FILE, "utf8");
  const head = src.slice(0, src.indexOf("export const toolTextDe"));
  writeFileSync(FILE, `${head}export const toolTextDe: Record<string, ToolTextDe> = ${JSON.stringify(sorted, null, 1)};\n`);
  console.log(`Merged ${Object.keys(add).length} tool(s) into ${FILE}. Now run: npm test`);
} else {
  console.log("Usage: npm run de:missing | npm run de:merge -- translated.json");
  process.exit(1);
}
