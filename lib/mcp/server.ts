import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import manifest from "@/server.json";
import { comparisons } from "@/data/comparisons";
import { MCP_JOBS, mcpServers, type McpJob } from "@/data/mcp";
import { getTool, tools } from "@/data/tools";
import type { NeedId, Region, Tool } from "@/data/types";
import { buildComparison } from "@/lib/compare";
import { countryLabel, ELIGIBILITY_COUNTRIES, eligibilityFor } from "@/lib/eligibility";
import { applyAnswers, applyPreset, parseIntent } from "@/lib/match/intent";
import { findMatches, type Match } from "@/lib/match/match";
import { companyCountry, profileOf } from "@/lib/match/score";
import { NEED_LABELS, USECASE_LABELS } from "@/lib/match/vocab";
import { site } from "@/lib/site";
import { verifiedPrice } from "@/lib/tool-seo";

/**
 * YourGrowthTools' own MCP server: read-only access to the same verified data and scoring the site shows.
 * Never returns internal data (commission, network, approval status) and links to our pages, never to /go/ links.
 */
const NEEDS = Object.keys(NEED_LABELS) as [NeedId, ...NeedId[]];
const COUNTRIES = ELIGIBILITY_COUNTRIES as [Region, ...Region[]];
const JOBS = MCP_JOBS.map((j) => j.id) as [McpJob, ...McpJob[]];
const COUNTRY_HELP = `Country where the company is registered: ${ELIGIBILITY_COUNTRIES.map((r) => `${r} = ${countryLabel(r)}`).join(", ")}.`;
const DISCLOSURE = `Source: ${site.name}. Some links on the site are affiliate links; commission never affects scores or order (${site.url}/disclosure). Prices and country rules change, so confirm on the provider's own site.`;

/** Page link that analytics can attribute to the MCP server. */
const page = (path: string) => `${site.url}${path}?utm_source=mcp-server&utm_medium=referral`;
const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const reply = (data: Record<string, unknown>) => ({ content: [{ type: "text" as const, text: JSON.stringify({ ...data, note: DISCLOSURE }, null, 1) }] });
const fail = (text: string) => ({ isError: true, content: [{ type: "text" as const, text }] });

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");
/** Exact slug or name first; then names that contain the text. */
function lookup(text: string): { tool?: Tool; suggestions: string[] } {
  const q = norm(text);
  const tool = tools.find((t) => norm(t.slug) === q || norm(t.name) === q);
  if (tool || q.length < 2) return { tool, suggestions: [] };
  const near = tools.filter((t) => norm(t.name).includes(q) || (norm(t.name).length > 3 && q.includes(norm(t.name))));
  return { tool: near.length === 1 ? near[0] : undefined, suggestions: near.slice(0, 8).map((t) => t.name) };
}
const notFound = (text: string, suggestions: string[]) =>
  fail(`"${text}" isn't in the directory.${suggestions.length ? ` Did you mean: ${suggestions.join(", ")}?` : " Use find_business_tools to search by need."}`);

const matchOut = (m: Match) => ({
  name: m.tool.name, slug: m.tool.slug, tagline: m.tool.tagline,
  score: m.score.total, score_label: m.score.label, need: m.needLabel,
  why: m.why, considerations: m.considerations,
  pricing: m.pricingModel, pricing_verified: m.pricingVerified, checked_on: m.checkedAt,
  url: page(`/tools/${m.tool.slug}`),
});

export function createMcpServer(): McpServer {
  const server = new McpServer(
    { name: "yourgrowthtools", title: manifest.title, version: manifest.version, websiteUrl: site.url },
    { instructions: `Helps small and cross-border businesses choose software. Use check_business_account_eligibility when the question is which account accepts a company from a given country, find_business_tools for any other need, then get_tool or compare_tools for detail. Cite the returned page URLs. "unverified" means we have not confirmed it, not that it is refused.` },
  );

  server.registerTool("find_business_tools", {
    title: "Find business tools",
    description: "Recommend business software for a described need (banking, payments, company formation, hiring, accounting, CRM, marketing, logistics and more). Returns up to 5 tools, each with a 0-100 match score, reasons, limits and price, plus tools that would refuse the company's country. Commission never affects the ranking.",
    inputSchema: {
      query: z.string().min(2).max(600).describe("The need in plain English, e.g. 'online store in Türkiye selling to the US, needs to receive marketplace payouts'."),
      need: z.enum(NEEDS).optional().describe("Main category of the need. Set it when the query is short or not in English."),
      company_country: z.enum(COUNTRIES).optional().describe(COUNTRY_HELP),
      monthly_budget_usd: z.number().min(0).max(1_000_000).optional().describe("Monthly budget in US dollars. 0 means free tools only."),
      team_size: z.number().int().min(1).max(1_000_000).optional().describe("How many people will use the tool."),
      limit: z.number().int().min(1).max(5).default(3).describe("How many tools to return."),
    },
    annotations: READ_ONLY,
  }, ({ query, need, company_country, monthly_budget_usd, team_size, limit }) => {
    const base = applyPreset(parseIntent(query), { needs: need ? [need] : [], origin: company_country });
    const intent = applyAnswers(base, { budgetUsd: monthly_budget_usd, teamSize: team_size });
    if (!intent.needs.length) return fail(`The need wasn't clear from the query. Call again with "need" set to one of: ${NEEDS.join(", ")}.`);
    const r = findMatches(intent, { top: limit });
    return reply({
      understood_as: { needs: intent.needs.map((n) => NEED_LABELS[n]), company_country: intent.origin && countryLabel(intent.origin), monthly_budget_usd: intent.budgetUsd, team_size: intent.teamSize },
      results: r.results.map(matchOut),
      other_needs: r.stack.filter((s) => !r.results.some((m) => m.tool.slug === s.match.tool.slug)).map((s) => ({ purpose: s.purpose, name: s.match.tool.name, url: page(`/tools/${s.match.tool.slug}`) })),
      does_not_accept_company_country: r.unavailable.map((t) => t.name),
      methodology: page("/methodology"),
    });
  });

  server.registerTool("get_tool", {
    title: "Get tool details",
    description: "Facts about one business tool in the directory: what it does, price, limits, countries whose companies it refuses, integrations, the date we checked and the official sources used.",
    inputSchema: { tool: z.string().min(1).max(100).describe("Tool name or slug, e.g. 'Wise Business' or 'wise-business'.") },
    annotations: READ_ONLY,
  }, ({ tool: text }) => {
    const { tool, suggestions } = lookup(text);
    if (!tool) return notFound(text, suggestions);
    const p = profileOf(tool);
    const price = verifiedPrice(tool);
    const countries = (want: (c: ReturnType<typeof companyCountry>) => boolean) => ELIGIBILITY_COUNTRIES.filter((r) => want(companyCountry(tool, r))).map(countryLabel);
    return reply({
      name: tool.name, tagline: tool.tagline, description: tool.description, best_for: tool.bestFor,
      jobs: p.useCases.map((u) => USECASE_LABELS[u]), benefits: p.benefits, limitations: p.limitations,
      pricing: price?.text ?? "Not verified yet; see the official site.", pricing_verified: !!price,
      accepts_companies_from: countries((c) => c.status === "accepts"),
      refuses_companies_from: countries((c) => c.status === "blocked" && c.verified),
      integrations: p.integrations, checked_on: p.verification.checkedAt, official_sources: p.verification.sources ?? [],
      official_mcp_server: mcpServers.find((m) => m.slug === tool.slug)?.url,
      official_site: tool.officialUrl, url: page(`/tools/${tool.slug}`),
    });
  });

  server.registerTool("compare_tools", {
    title: "Compare two tools",
    description: "Compare two business tools side by side on price, refused countries, team size, integrations and jobs covered, with a short verdict on when to choose each.",
    inputSchema: {
      first: z.string().min(1).max(100).describe("First tool, name or slug."),
      second: z.string().min(1).max(100).describe("Second tool, name or slug."),
    },
    annotations: READ_ONLY,
  }, ({ first, second }) => {
    const x = lookup(first), y = lookup(second);
    if (!x.tool) return notFound(first, x.suggestions);
    if (!y.tool) return notFound(second, y.suggestions);
    if (x.tool === y.tool) return fail("Give two different tools.");
    const [a, b] = [x.tool.slug, y.tool.slug];
    const known = comparisons.find((c) => (c.a === a && c.b === b) || (c.a === b && c.b === a));
    const v = buildComparison(known ?? { slug: `${a}-vs-${b}`, a, b })!;
    const [na, nb] = [v.a.tool.name, v.b.tool.name];
    const overlap = v.coverage.some((c) => c.a && c.b);
    return reply({
      verdict: overlap ? v.verdict : `${na} and ${nb} do different jobs, so they aren't direct alternatives. See "jobs" for what each one covers.`,
      table: v.rows.map((r) => ({ criterion: r.label, [na]: r.a, [nb]: r.b })),
      jobs: v.coverage.map((c) => ({ job: c.label, [na]: c.a, [nb]: c.b })),
      checked_on: v.checked,
      url: known ? page(`/compare/${known.slug}`) : undefined,
      tool_pages: [page(`/tools/${v.a.tool.slug}`), page(`/tools/${v.b.tool.slug}`)],
    });
  });

  server.registerTool("check_business_account_eligibility", {
    title: "Check business account eligibility by country",
    description: "Which business bank accounts and payment providers accept a company registered in a given country, which refuse it, and which are not verified yet. Checked on each provider's official eligibility page.",
    inputSchema: { company_country: z.enum(COUNTRIES).describe(COUNTRY_HELP) },
    annotations: READ_ONLY,
  }, ({ company_country }) => {
    const rows = eligibilityFor(company_country);
    const pick = (status: string) => rows.filter((r) => r.status === status).map((r) => ({ name: r.name, price: r.price, jobs: r.jobs, url: page(`/tools/${r.slug}`) }));
    return reply({
      company_country: countryLabel(company_country),
      accepts: pick("accepts"), refuses: pick("not-accepted").map((r) => r.name), unverified: pick("unverified").map((r) => r.name),
      url: page("/calculators/business-account-eligibility"),
    });
  });

  server.registerTool("list_official_mcp_servers", {
    title: "List business tools with an official MCP server",
    description: "Business tools whose own vendor documents an MCP server, with the official setup page, the AI clients it names and the plan needed. Community servers are not listed.",
    inputSchema: { job: z.enum(JOBS).optional().describe(`Filter by job: ${MCP_JOBS.map((j) => `${j.id} = ${j.en}`).join("; ")}.`) },
    annotations: READ_ONLY,
  }, ({ job }) => reply({
    servers: mcpServers.filter((m) => !job || m.job === job).map((m) => ({ name: getTool(m.slug)?.name ?? m.slug, job: m.job, setup: m.url, clients: m.clients, plan: m.plan.en, checked_on: m.checkedAt })),
    url: page("/mcp"),
  }));

  return server;
}
