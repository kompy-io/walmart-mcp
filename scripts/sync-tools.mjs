// Regenerates tools.json from the hosted Kompy MCP server (tool list and
// instructions) and the public OpenAPI spec (REST route per tool).
// Usage: node scripts/sync-tools.mjs
import { writeFileSync } from "node:fs";

const MCP_URL = "https://api.kompy.io/mcp";
const SPEC_URL = "https://api.kompy.io/api/docs/openapi.json";

const headers = {
  "Content-Type": "application/json",
  Accept: "application/json, text/event-stream",
  "X-API-Key": "wmp_dummy",
};

async function rpc(id, method, params) {
  const res = await fetch(MCP_URL, { method: "POST", headers, body: JSON.stringify({ jsonrpc: "2.0", id, method, params }) });
  if (!res.ok) throw new Error(`${method}: HTTP ${res.status}`);
  const session = res.headers.get("mcp-session-id");
  if (session) headers["Mcp-Session-Id"] = session;
  const text = await res.text();
  const line = text.split("\n").find((l) => l.startsWith("data:"));
  const msg = JSON.parse(line ? line.slice(5) : text);
  if (msg.error) throw new Error(`${method}: ${msg.error.message}`);
  return msg.result;
}

const init = await rpc(1, "initialize", {
  protocolVersion: "2025-06-18",
  capabilities: {},
  clientInfo: { name: "kompy-sync-tools", version: "1.0.0" },
});
headers["Mcp-Protocol-Version"] = init.protocolVersion;
const { tools } = await rpc(2, "tools/list", {});

// operationId "getSalesEstimation" -> tool name "sales_estimation"
const toolName = (opId) => opId.replace(/^get(?=[A-Z])/, "").replace(/[A-Z]/g, (c) => "_" + c.toLowerCase()).replace(/^_/, "");

const spec = await (await fetch(SPEC_URL)).json();
const routes = {};
for (const [path, item] of Object.entries(spec.paths)) {
  const op = item.get;
  if (!op?.operationId) continue;
  routes[toolName(op.operationId)] = {
    path,
    raw: (op.parameters ?? []).some((p) => p.name === "raw"),
  };
}

const out = { instructions: init.instructions, apiUrl: spec.servers[0].url, tools, routes: {} };
for (const t of tools) {
  if (!routes[t.name]) throw new Error(`no REST route for tool ${t.name}`);
  out.routes[t.name] = routes[t.name];
}
writeFileSync(new URL("../tools.json", import.meta.url), JSON.stringify(out, null, 2) + "\n");
console.log(`wrote ${tools.length} tools`);
