// Starts the server over stdio and checks initialize, tools/list and a
// tools/call with a placeholder key (expects a clean tool error, not a crash).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const expected = JSON.parse(readFileSync(new URL("../tools.json", import.meta.url)));

async function connect(env) {
  const client = new Client({ name: "smoke", version: "1.0.0" });
  await client.connect(new StdioClientTransport({
    command: process.execPath,
    args: [new URL("../index.js", import.meta.url).pathname],
    env: { PATH: process.env.PATH, ...env },
  }));
  return client;
}

const client = await connect({ KOMPY_API_KEY: "wmp_placeholder" });
assert.equal(client.getInstructions(), expected.instructions);
const { tools } = await client.listTools();
assert.deepEqual(tools, expected.tools);
console.log(`tools/list: ${tools.length} tools`);

const res = await client.callTool({ name: "product", arguments: { id: "14513064851" } });
assert.equal(res.isError, true);
console.log(`placeholder key: ${res.content[0].text}`);
await client.close();

const noKey = await connect({});
const res2 = await noKey.callTool({ name: "account", arguments: {} });
assert.equal(res2.isError, true);
assert.match(res2.content[0].text, /KOMPY_API_KEY is not set/);
console.log(`no key: ${res2.content[0].text}`);
await noKey.close();
console.log("ok");
