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
import { guides } from "@/data/guides";
import { questions } from "@/data/questions";
import { alternativePages } from "@/lib/alternatives";
import { guidesDe } from "@/data/de/guides";
import { questionsDe } from "@/data/de/questions";
import { PLAYBOOKS_DE } from "@/data/de/playbooks";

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
    `Full text of every tool, guide and answer: ${u}/llms-full.txt`,
    "",
    "## Key pages",
    `- [Find tools for your business](${u}/find): describe your situation in your own words and get scored matches.`,
    `- [How we rank tools](${u}/methodology): the Tool Match Score, how prices and country rules are verified, and why commissions never affect rankings.`,
    `- [Build my growth stack](${u}/stack): a 4-step wizard that builds a tool stack for a business type and route.`,
    `- [MCP servers for business tools](${u}/mcp): tools with an official MCP server, plus our own free, read-only MCP server (Streamable HTTP, no sign-in): ${u}/api/mcp`,
    `- [About](${u}/about)`,
    "",
    "## Best-tool guides (ranked picks for one job)",
    ...guides.map((g) => `- [${g.title}](${u}/best/${g.slug}): ${g.description}`),
    "",
    "## Questions answered",
    ...questions.map((q) => `- [${q.question}](${u}/questions/${q.slug}): ${q.answer}`),
    "",
    "## Alternatives",
    ...alternativePages().map((a) => `- [${a.base.name} alternatives](${u}/alternatives/${a.base.slug}): ${a.alts.slice(0, 4).map((m) => m.tool.name).join(", ")}.`),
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
    "## Deutsch (German pages)",
    `- [Startseite](${u}/de): Business-Software im Vergleich, passend für Ihr Unternehmen.`,
    `- [Tool-Finder](${u}/de/finder): Situation beschreiben und passende Tools mit Tool Match Score erhalten.`,
    `- [Methodik](${u}/de/methodik): So bewerten wir Tools.`,
    ...guidesDe.map((g) => `- [${g.title}](${u}/de/beste/${g.slug}): ${g.description}`),
    ...Object.values(PLAYBOOKS_DE).map((d) => `- [${d.h1}](${u}/de/plaene/${d.slug})`),
    ...questionsDe.map((q) => `- [${q.question}](${u}/de/fragen/${q.slug}): ${q.answer}`),
    "",
    "## Optional",
    `- [Affiliate disclosure](${u}/disclosure)`,
  ];
  return new Response(lines.join("\n") + "\n", { headers: { "content-type": "text/plain; charset=utf-8" } });
}
