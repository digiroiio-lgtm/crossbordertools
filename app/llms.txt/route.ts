import { categories } from "@/data/categories";
import { tools, toolsInCategory } from "@/data/tools";
import { MIN_TOOLS_TO_INDEX, seoForCategory } from "@/data/seo";
import { calculators } from "@/lib/calculators";
import { site } from "@/lib/site";
import { verifiedPrice } from "@/lib/tool-seo";
import { comparisons, getComparison } from "@/data/comparisons";
import { buildComparison } from "@/lib/compare";
import { playbooks } from "@/data/playbooks";
import { rankPlaybook } from "@/lib/playbooks";

export const dynamic = "force-static";

/** llms.txt — a plain-language map of the site for AI assistants and answer engines. */
export function GET() {
  const u = site.url;
  const cats = categories.filter((c) => toolsInCategory(c.slug).length >= MIN_TOOLS_TO_INDEX);
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.tagline} ${site.description}`,
    "",
    "YourGrowthTools helps small businesses and cross-border sellers choose business software. Users describe their business in plain English or Turkish; each tool gets a 100-point Tool Match Score (core need 30, budget 15, country & market 15, features 10, company size 10, integrations 5, ease 5, scalability 5, support 5). Affiliate commissions are never used in the score or ranking. Prices, supported countries and integrations are checked on each provider's official website, and pages show the date checked.",
    "",
    "## Playbooks (step-by-step tool plans for one situation)",
    ...playbooks.map((p) => `- [${p.h1}](${u}/playbooks/${p.slug}): ${p.who} Picks: ${rankPlaybook(p).filter((s) => s.ranked[0]).map((s) => `${s.step.title}: ${s.ranked[0].tool.name}`).join("; ")}.`),
    "",
    "## Comparisons",
    ...cats.map((c) => { const s = seoForCategory(c.slug, c.name, c.description, []); return `- [${s.h1}](${u}/categories/${c.slug}): ${s.intro}`; }),
    "",
    "## Head-to-head comparisons",
    ...comparisons.map((c) => { const v = buildComparison(getComparison(c.slug)!)!; return `- [${v.a.tool.name} vs ${v.b.tool.name}](${u}/compare/${c.slug}): ${v.verdict}`; }),
    "",
    "## Tools",
    ...tools.map((t) => { const vp = verifiedPrice(t); return `- [${t.name}](${u}/tools/${t.slug}): ${t.tagline}${vp ? ` Pricing: ${vp.text} (checked ${vp.checked}).` : ""}`; }),
    "",
    "## Calculators",
    ...calculators.map((c) => `- [${c.title}](${u}/calculators/${c.slug}): ${c.intro}`),
    "",
    "## Optional",
    `- [Find tools for your business](${u}/find): describe your challenge and get scored matches.`,
    `- [Affiliate disclosure](${u}/disclosure)`,
  ];
  return new Response(lines.join("\n") + "\n", { headers: { "content-type": "text/plain; charset=utf-8" } });
}
