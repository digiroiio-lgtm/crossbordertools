/**
 * Checks our MCP server the way a client uses it, and optionally its directory listings.
 *   node scripts/mcp-check.mjs                 live endpoint works and runs the version in server.json
 *   node scripts/mcp-check.mjs --wait=600      same, but keep trying (a deployment may still be running)
 *   node scripts/mcp-check.mjs --listings      also check the official MCP Registry and Glama
 *   node scripts/mcp-check.mjs --url=http://localhost:3000/api/mcp
 */
import { readFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync(new URL("../server.json", import.meta.url), "utf8"));
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const url = arg("url") ?? manifest.remotes[0].url;
const deadline = Date.now() + Number(arg("wait") ?? 0) * 1000;

async function rpc(method, params) {
  const res = await fetch(url, {
    method: "POST", redirect: "error", signal: AbortSignal.timeout(20_000),
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  if (!res.ok) throw new Error(`${method}: HTTP ${res.status}`);
  const body = await res.json();
  if (body.error) throw new Error(`${method}: ${body.error.message}`);
  return body.result;
}

async function checkServer() {
  const init = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "ygt-check", version: "1" } });
  if (init.serverInfo.version !== manifest.version) throw new Error(`live version ${init.serverInfo.version}, server.json ${manifest.version}`);
  const { tools } = await rpc("tools/list", {});
  const call = await rpc("tools/call", { name: "check_business_account_eligibility", arguments: { company_country: "TR" } });
  if (call.isError || !JSON.parse(call.content[0].text).accepts.length) throw new Error("eligibility tool returned no data");
  return `${tools.length} tools, version ${manifest.version}`;
}

for (;;) {
  try { console.log(`OK  server: ${await checkServer()} (${url})`); break; }
  catch (e) {
    if (Date.now() >= deadline) { console.error(`FAIL server: ${e.message} (${url})`); process.exit(1); }
    console.log(`waiting: ${e.message}`);
    await new Promise((r) => setTimeout(r, 15_000));
  }
}

if (process.argv.includes("--listings")) {
  const get = (u) => fetch(u, { signal: AbortSignal.timeout(20_000) });
  const reg = await get(`https://registry.modelcontextprotocol.io/v0/servers/${encodeURIComponent(manifest.name)}/versions/latest`);
  const listed = reg.ok ? (await reg.json()).server?.version : `HTTP ${reg.status}`;
  if (listed !== manifest.version) { console.error(`FAIL registry: ${listed}, expected ${manifest.version}`); process.exitCode = 1; }
  else console.log(`OK  registry: ${listed}`);
  // Glama copies the registry on its own schedule; report it, but a missing page is not our failure.
  const glama = `https://glama.ai/mcp/connectors/${manifest.name}`;
  const g = await get(glama).catch(() => null);
  console.log(`${g?.ok ? "OK " : "NOTE"} glama: ${g?.status ?? "no answer"} ${glama}`);
}
