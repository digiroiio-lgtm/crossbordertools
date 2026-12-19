import { categories } from "@/data/categories";
import { tools } from "@/data/tools";
import { guides } from "@/data/guides";
import { questions } from "@/data/questions";
import { comparisons, getComparison } from "@/data/comparisons";
import { playbooks } from "@/data/playbooks";
import { buildComparison } from "@/lib/compare";
import { rankPlaybook } from "@/lib/playbooks";
import { verifiedPrice } from "@/lib/tool-seo";
import { profileOf, WEIGHTS } from "@/lib/match/score";
import { countryLabel } from "@/lib/eligibility";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const catName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? slug;
const toolName = (slug: string) => tools.find((t) => t.slug === slug)?.name ?? slug;

/** Market and company-country facts, only where they were verified on the official site. */
function countries(slug: string): string {
  const t = tools.find((x) => x.slug === slug)!;
  const p = profileOf(t);
  if (p.verification.countries !== "verified") return "Not verified; check the official site.";
  const no = p.notForCompaniesIn ?? [];
  const markets = t.regions.map((r) => (r === "GLOBAL" ? "worldwide" : countryLabel(r))).join(", ");
  return `Markets served: ${markets}.${no.length ? ` Does not accept companies registered in: ${no.map(countryLabel).join(", ")}.` : ""}`;
}

/** llms-full.txt: the full verified content of the site in one plain-text file for AI assistants. */
export function GET() {
  const u = site.url;
  const L: string[] = [
    `# ${site.name}: full content`,
    "",
    `> ${site.tagline} Independent comparisons of business software for small businesses and cross-border sellers. Index: ${u}/llms.txt`,
    "",
    "## How tools are ranked",
    `Each tool gets a 100-point Tool Match Score for the user's situation: ${Object.entries(WEIGHTS).map(([k, w]) => `${k} ${w}`).join(", ")}. Affiliate commissions are never an input to the score or the order of results; an automated test checks this on every release. Prices, supported countries and integrations are checked on each provider's official website and the check date is shown. An unverified price never counts as fitting a budget. Details: ${u}/methodology`,
    "",
    "## Tools",
  ];
  for (const t of [...tools].sort((a, b) => a.name.localeCompare(b.name))) {
    const vp = verifiedPrice(t);
    L.push("", `### ${t.name}`, `URL: ${u}/tools/${t.slug}`, `Category: ${catName(t.category)}`, t.description,
      `Best for: ${t.bestFor.join("; ")}.`,
      `Pricing: ${vp ? `${vp.text} (checked ${vp.checked})` : "Not verified; check the official site."}`,
      `Countries: ${countries(t.slug)}`);
  }
  L.push("", "## Best-tool guides");
  for (const g of guides) {
    L.push("", `### ${g.title}`, `URL: ${u}/best/${g.slug}`, g.intro, `Tools covered: ${g.tools.map(toolName).join(", ")}.`,
      ...g.howToChoose.map((h) => `- ${h.title}: ${h.text}`), ...g.faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`));
  }
  L.push("", "## Questions answered");
  for (const q of questions) {
    L.push("", `### ${q.question}`, `URL: ${u}/questions/${q.slug}`, q.answer, ...q.sections.map((s) => `${s.h}: ${s.p}`));
  }
  L.push("", "## Head-to-head comparisons");
  for (const c of comparisons) {
    const v = buildComparison(getComparison(c.slug)!);
    if (v) L.push(`- ${v.a.tool.name} vs ${v.b.tool.name} (${u}/compare/${c.slug}): ${v.verdict}`);
  }
  L.push("", "## Playbooks");
  for (const p of playbooks) {
    L.push("", `### ${p.h1}`, `URL: ${u}/playbooks/${p.slug}`, `For: ${p.who}`,
      ...rankPlaybook(p).filter((s) => s.ranked[0]).map((s) => `- ${s.step.title}: ${s.ranked[0].tool.name}`));
  }
  return new Response(L.join("\n") + "\n", { headers: { "content-type": "text/plain; charset=utf-8" } });
}
