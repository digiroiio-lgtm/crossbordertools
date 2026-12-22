import { describe, expect, it } from "vitest";
import { mcpServers, MCP_JOBS } from "@/data/mcp";
import { getTool } from "@/data/tools";

describe("MCP servers", () => {
  it("only lists tools on the site, once, with an official https source and a known job", () => {
    const seen = new Set<string>();
    for (const m of mcpServers) {
      expect(getTool(m.slug), m.slug).toBeTruthy();
      expect(seen.has(m.slug), m.slug).toBe(false);
      seen.add(m.slug);
      expect(m.url.startsWith("https://"), m.slug).toBe(true);
      const host = new URL(m.url).hostname.replace(/^(www|docs|help|developer|developers|support|apidocs)\./, "");
      const site = new URL(getTool(m.slug)!.officialUrl).hostname.replace(/^www\./, "");
      expect(host.endsWith(site.split(".").slice(-2).join(".")), `${m.slug}: ${host} vs ${site}`).toBe(true);
      expect(MCP_JOBS.some((j) => j.id === m.job), m.slug).toBe(true);
      expect(m.checkedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
