import type { Metadata } from "next";
import Link from "next/link";
import { seo } from "@/lib/seo/meta";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { MCP_JOBS, mcpServers } from "@/data/mcp";
import { getTool } from "@/data/tools";
import { McpExplorer } from "@/components/McpExplorer";
import { OwnMcpServer } from "@/components/OwnMcpServer";

const title = "MCP Servers for Business Tools: Claude & ChatGPT";
export const metadata: Metadata = seo("en", {
  title,
  description: "Business tools with an official MCP server, so Claude, ChatGPT and other AI assistants can use your data and apps. Checked on each vendor's own site.",
  alternates: { canonical: "/mcp", languages: { en: "/mcp", de: "/de/mcp", "x-default": "/mcp" } },
});

const faqs = [
  { q: "What is an MCP server?", a: "MCP (Model Context Protocol) is an open standard that lets AI assistants such as Claude and ChatGPT use tools and data from other apps. A vendor's MCP server is the connector: once you add it to your assistant and sign in, the assistant can read data or take actions in that app on your behalf." },
  { q: "Do I need a paid plan to use these MCP servers?", a: "It depends on the tool. Make's MCP server is included in every plan, Free included, and Apify works with a free account. Others need a paid plan or API access, such as Similarweb (API, Business or Enterprise plan). We list the plan rule for each tool from its official page." },
  { q: "How do you choose which tools to list?", a: "We only list tools whose own website documents an MCP server they build and host, and we link to that official setup page. Community or third-party servers are not listed. Affiliate commission never decides which tools appear or their order; tools are listed by job, then alphabetically." },
  { q: "Is it safe to connect business data to an AI assistant?", a: "You sign in with your own account, and the assistant gets the same access you grant. Start with read-only access where the tool offers it, connect only the accounts you need, and check each vendor's security and data pages before you connect company data." },
];

export default function McpPage() {
  const items = mcpServers
    .map((m) => ({ m, t: getTool(m.slug) }))
    .filter((x) => !!x.t)
    .sort((a, b) => a.t!.name.localeCompare(b.t!.name))
    .map(({ m, t }) => ({ slug: m.slug, name: t!.name, tagline: t!.tagline, job: m.job, url: m.url, clients: m.clients, plan: m.plan.en, toolHref: `/tools/${m.slug}` }));
  return (
    <div className="container-page py-12">
      <JsonLd locale="en" data={[breadcrumbLd([{ name: "MCP servers", path: "/mcp" }]), faqLd(faqs)]} />
      <h1 className="text-3xl font-extrabold">MCP servers for business tools</h1>
      <p className="mt-3 max-w-3xl text-slate-700">These business tools have an official MCP server, so Claude, ChatGPT, Cursor and other AI assistants can work with your data and apps: pull a report, run an automation, verify an email list or check your spend. Every entry links to the vendor&apos;s own setup guide, checked on its website ({mcpServers.length} tools, December 2026).</p>
      <div className="mt-10 max-w-4xl"><McpExplorer locale="en" items={items} jobs={MCP_JOBS.map((j) => ({ id: j.id, label: j.en, keywords: j.keywords }))} /></div>
      <OwnMcpServer locale="en" />
      <section className="mt-14 max-w-3xl">
        <h2 className="text-xl font-bold">Not sure which tool you need?</h2>
        <p className="mt-2 text-slate-700">Describe your business in your own words and the <Link href="/find" className="font-semibold text-brand-700 underline">tool finder</Link> scores every tool for your need, budget and country. Or browse <Link href="/categories/ai-tools" className="font-semibold text-brand-700 underline">AI tools for businesses</Link>.</p>
      </section>
      <div className="max-w-3xl"><FaqSection title="Frequently asked questions" faqs={faqs} /></div>
      <p className="mt-10 max-w-3xl text-xs text-slate-500">Some links are affiliate links: we may earn a commission at no extra cost to you. It never changes which tools we list or their order. <Link href="/disclosure" className="underline">Disclosure</Link></p>
    </div>
  );
}
