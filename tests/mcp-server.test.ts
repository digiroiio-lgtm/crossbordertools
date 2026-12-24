import { beforeEach, describe, expect, it, vi } from "vitest";
import manifest from "@/server.json";
import { GET, POST } from "@/app/api/mcp/route";
import { tools } from "@/data/tools";
import { site } from "@/lib/site";

const post = (body: string) => POST(new Request("https://x.test/api/mcp", {
  method: "POST", body, headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
}));
const rpc = async (method: string, params: object = {}) => (await post(JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }))).json();
const call = async (name: string, args: object) => {
  const { result } = await rpc("tools/call", { name, arguments: args });
  return { isError: !!result.isError, text: result.content[0].text as string, data: result.isError ? null : JSON.parse(result.content[0].text) };
};

describe("our MCP server", () => {
  beforeEach(() => { vi.spyOn(console, "log").mockImplementation(() => {}); });

  it("introduces itself with the published version and only read-only tools", async () => {
    const init = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "t", version: "1" } });
    expect(init.result.serverInfo).toMatchObject({ name: "yourgrowthtools", version: manifest.version });
    const list = await rpc("tools/list");
    expect(list.result.tools.map((t: { name: string }) => t.name).sort()).toEqual(["check_business_account_eligibility", "compare_tools", "find_business_tools", "get_tool", "list_official_mcp_servers"]);
    for (const t of list.result.tools) expect(t.annotations.readOnlyHint, t.name).toBe(true);
  });

  it("has a valid public listing", () => {
    expect(manifest.description.length).toBeLessThanOrEqual(100);
    expect(manifest.name).toMatch(/^io\.github\.digiroiio-lgtm\/[a-z0-9-]+$/);
    expect(manifest.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(manifest.remotes[0].url).toBe("https://www.yourgrowthtools.com/api/mcp");
  });

  it("never recommends an account that refuses the company's country", async () => {
    const { data } = await call("find_business_tools", { query: "business bank account", company_country: "TR", limit: 5 });
    expect(data.results.length).toBeGreaterThan(0);
    expect(data.does_not_accept_company_country).toContain("Wise Business");
    for (const r of data.results) expect(data.does_not_accept_company_country).not.toContain(r.name);
    const el = (await call("check_business_account_eligibility", { company_country: "TR" })).data;
    expect(el.accepts.map((r: { name: string }) => r.name)).toContain("Payoneer");
    expect(el.refuses).toContain("Wise Business");
  });

  it("uses a stated need, budget and team size", async () => {
    const { data } = await call("find_business_tools", { query: "fatura kesmek istiyorum", need: "accounting", monthly_budget_usd: 30, team_size: 2 });
    expect(data.understood_as).toMatchObject({ needs: expect.arrayContaining(["Accounting & tax"]), monthly_budget_usd: 30, team_size: 2 });
    expect(data.results).toHaveLength(3);
  });

  it("asks for the need instead of guessing", async () => {
    const r = await call("find_business_tools", { query: "zzz qqq" });
    expect(r.isError).toBe(true);
    expect(r.text).toContain("banking");
  });

  it("compares two tools in either order and says when they aren't alternatives", async () => {
    const a = (await call("compare_tools", { first: "Wise Business", second: "airwallex" })).data;
    const b = (await call("compare_tools", { first: "airwallex", second: "wise-business" })).data;
    expect(a.url).toBeTruthy();
    expect(b.url).toBe(a.url);
    expect((await call("compare_tools", { first: "wise-business", second: "Wise Business" })).isError).toBe(true);
    expect((await call("compare_tools", { first: "payoneer", second: "calendly" })).data.verdict).toContain("different jobs");
  });

  it("answers for every tool without leaking internal data or affiliate links", async () => {
    for (const t of tools) {
      const r = await call("get_tool", { tool: t.slug });
      expect(r.isError, t.slug).toBe(false);
      expect(r.data.url).toContain(`${site.url}/tools/${t.slug}?`);
      expect(r.text, t.slug).not.toMatch(/\/go\/|"commission"|affiliateUrl|"network"|RevShare|undefined/);
      if (t.affiliateUrl && t.affiliateUrl !== t.officialUrl) expect(r.text.includes(`"${t.affiliateUrl}"`), t.slug).toBe(false);
    }
  });

  it("rejects bad requests and logs no question text", async () => {
    expect((await post("{")).status).toBe(400);
    expect((await post(JSON.stringify("x".repeat(40_000)))).status).toBe(413);
    expect(GET().status).toBe(405);
    expect((await call("get_tool", { tool: "no-such-tool" })).isError).toBe(true);
    const log = vi.mocked(console.log);
    log.mockClear();
    await call("find_business_tools", { query: "crm for jane@example.com" });
    expect(log.mock.calls.flat().join()).toContain("mcp_call");
    expect(log.mock.calls.flat().join()).not.toContain("jane");
  });
});
