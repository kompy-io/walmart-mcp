#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";

const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url)));
const { instructions, apiUrl, tools, routes } = JSON.parse(readFileSync(new URL("./tools.json", import.meta.url)));
const API_URL = (process.env.KOMPY_API_URL || apiUrl).replace(/\/+$/, "");
const KEY_HINT = "Get a Kompy API key (starts with wmp_) at https://kompy.io/dashboard and set it as KOMPY_API_KEY.";

const error = (text) => ({ isError: true, content: [{ type: "text", text }] });

async function callTool(name, args = {}, apiKey = process.env.KOMPY_API_KEY) {
  const route = routes[name];
  if (!route) return error(`Unknown tool: ${name}`);
  if (!apiKey) return error(`KOMPY_API_KEY is not set. ${KEY_HINT}`);

  let path = route.path;
  const query = new URLSearchParams();
  for (const [k, v] of Object.entries(args)) {
    if (k === "raw" || v === undefined || v === null) continue;
    if (path.includes(`{${k}}`)) path = path.replace(`{${k}}`, encodeURIComponent(String(v)));
    else query.set(k, String(v));
  }
  const missing = path.match(/\{(\w+)\}/);
  if (missing) return error(`Missing required argument: ${missing[1]}`);
  // Agents get the trimmed, documented response shape, as on the hosted server.
  if (route.raw) query.set("raw", "false");

  let res, body;
  try {
    res = await fetch(`${API_URL}${path}${query.size ? `?${query}` : ""}`, {
      headers: { "X-API-Key": apiKey, Accept: "application/json", "User-Agent": `kompy-walmart-mcp/${version}` },
      signal: AbortSignal.timeout(90_000),
    });
    body = await res.text();
  } catch (e) {
    return error(`Kompy API request failed: ${e.message}`);
  }

  if (!res.ok) {
    let msg = body;
    try { msg = JSON.parse(body).error ?? body; } catch {}
    const hint = res.status === 401 || res.status === 403 ? ` ${KEY_HINT}` : "";
    return error(`Kompy API error ${res.status}: ${typeof msg === "string" ? msg : JSON.stringify(msg)}.${hint}`);
  }
  return { content: [{ type: "text", text: withoutSponsored(body) }] };
}

// Walmart's paid placements are dropped from tool results, as on the hosted server.
function withoutSponsored(body) {
  try {
    const env = JSON.parse(body);
    if (!env?.data || typeof env.data !== "object" || !("sponsored_items" in env.data)) return body;
    delete env.data.sponsored_items;
    return JSON.stringify(env);
  } catch {
    return body;
  }
}

const server = new Server({ name: "kompy", title: "Walmart MCP Server by Kompy", version }, { capabilities: { tools: {} }, instructions });
server.setRequestHandler(ListToolsRequestSchema, () => ({ tools }));
server.setRequestHandler(CallToolRequestSchema, (req) => callTool(req.params.name, req.params.arguments));

await server.connect(new StdioServerTransport());
