import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { createMcpServer } from "@/lib/mcp/server";

/**
 * Public, read-only MCP endpoint (Streamable HTTP, stateless, no sign-in).
 * Data and tools live in lib/mcp/server.ts; the public listing is server.json.
 */
const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "POST, OPTIONS",
  "access-control-allow-headers": "content-type, accept, mcp-protocol-version, mcp-session-id",
};
const MAX_BYTES = 32_000;
const rpcError = (status: number, code: number, message: string, headers = {}) =>
  Response.json({ jsonrpc: "2.0", error: { code, message }, id: null }, { status, headers: { ...CORS, ...headers } });

export async function POST(req: Request) {
  const text = await req.text();
  if (text.length > MAX_BYTES) return rpcError(413, -32600, "Request too large");
  let body: unknown;
  try { body = JSON.parse(text); } catch { return rpcError(400, -32700, "Parse error"); }

  const server = createMcpServer();
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  await server.connect(transport);
  const res = await transport.handleRequest(new Request(req.url, { method: "POST", headers: req.headers }), { parsedBody: body });

  // Tool name only: never the question, so nothing personal reaches the logs.
  const call = body as { method?: string; params?: { name?: unknown } } | null;
  if (call?.method === "tools/call") console.log(JSON.stringify({ event: "mcp_call", tool: String(call.params?.name ?? "").slice(0, 60) }));

  const headers = new Headers(res.headers);
  for (const [k, v] of Object.entries(CORS)) headers.set(k, v);
  return new Response(res.body, { status: res.status, headers });
}

export const OPTIONS = () => new Response(null, { status: 204, headers: CORS });
/** Stateless server: no event stream to open. The MCP spec asks for 405 here. */
export const GET = () => rpcError(405, -32000, "Method not allowed. Send MCP requests with POST.", { allow: "POST, OPTIONS" });
