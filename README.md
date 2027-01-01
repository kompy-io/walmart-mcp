<p align="center">
  <img src="listing/banner.jpg" alt="Walmart MCP Server by Kompy" width="720">
</p>

# Walmart MCP Server by Kompy

[![CI](https://github.com/kompy-io/walmart-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/kompy-io/walmart-mcp/actions/workflows/ci.yml)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-io.kompy%2Fwalmart-blue)](https://registry.modelcontextprotocol.io/v0/servers?search=io.kompy/walmart)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=kompy&config=eyJ1cmwiOiAiaHR0cHM6Ly9hcGkua29tcHkuaW8vbWNwIn0%3D)
[![Install in VS Code](https://img.shields.io/badge/VS_Code-Install_Kompy-0098FF)](https://insiders.vscode.dev/redirect/mcp/install?name=kompy&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapi.kompy.io%2Fmcp%22%7D)

<a href="https://glama.ai/mcp/servers/kompy-io/walmart-mcp"><img width="380" height="200" src="https://glama.ai/mcp/servers/kompy-io/walmart-mcp/badge" alt="Walmart MCP Server by Kompy on Glama" /></a>

Live Walmart marketplace data for AI agents: products, search, sellers, reviews, price history and sales estimates, as clean JSON over MCP.

Kompy is a hosted MCP server, and that is the recommended way to use it: there is nothing to install or run, just point your MCP client at the endpoint and sign in. Prefer a local stdio server? See [Run locally](#run-locally-stdio).

| | |
|---|---|
| **Endpoint** | `https://api.kompy.io/mcp` |
| **Transport** | Streamable HTTP |
| **Auth** | OAuth (sign in with Google or GitHub), or an `X-API-Key` header ([get a key](https://kompy.io/dashboard)) |
| **Docs** | [kompy.io/docs/mcp](https://kompy.io/docs/mcp) |

## Quick start

1. Add `https://api.kompy.io/mcp` to your client using one of the configs below.
2. Connect and sign in with Google or GitHub when your client asks. A Kompy account is created on first sign-in, and the client gets its own API key, which you can revoke from the [dashboard](https://kompy.io/dashboard).
3. Ask your agent something like *"What's the Walmart price history of the Apple AirPods Pro 2?"*

### Claude and ChatGPT

Add a custom connector with the URL `https://api.kompy.io/mcp`, then connect and sign in.

### Claude Code

```bash
claude mcp add --transport http kompy https://api.kompy.io/mcp
```

Then run `/mcp` in Claude Code and choose **Authenticate** for kompy.

### Cursor

Use the **Add to Cursor** button above, or add this to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "kompy": {
      "url": "https://api.kompy.io/mcp"
    }
  }
}
```

Cursor opens the sign-in page the first time the server connects.

### VS Code

Use the **Install in VS Code** button above, or add this to `.vscode/mcp.json`:

```json
{
  "servers": {
    "kompy": {
      "type": "http",
      "url": "https://api.kompy.io/mcp"
    }
  }
}
```

### OpenClaw

Add this to `~/.openclaw/openclaw.json`:

```json
{
  "mcpServers": {
    "kompy": {
      "url": "https://api.kompy.io/mcp",
      "headers": { "X-API-Key": "wmp_your_api_key" }
    }
  }
}
```

### With an API key

For clients without OAuth support, create an API key at [kompy.io/dashboard](https://kompy.io/dashboard) (keys start with `wmp_`) and send it as a header:

```json
{
  "mcpServers": {
    "kompy": {
      "url": "https://api.kompy.io/mcp",
      "headers": { "X-API-Key": "wmp_your_api_key" }
    }
  }
}
```

## Run locally (stdio)

This repository also contains a small local MCP server for clients that only speak stdio. It exposes the same tools as the hosted server and calls the [Kompy REST API](https://kompy.io/docs) with your API key. Requires Node.js 20 or newer and an API key from [kompy.io/dashboard](https://kompy.io/dashboard).

Run it straight from GitHub:

```bash
KOMPY_API_KEY=wmp_your_api_key npx -y github:kompy-io/walmart-mcp
```

Or from a local clone:

```bash
git clone https://github.com/kompy-io/walmart-mcp.git
cd walmart-mcp && npm install
KOMPY_API_KEY=wmp_your_api_key node index.js
```

Claude Desktop (`claude_desktop_config.json`) or Cursor (`~/.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "kompy": {
      "command": "node",
      "args": ["/path/to/walmart-mcp/index.js"],
      "env": { "KOMPY_API_KEY": "wmp_your_api_key" }
    }
  }
}
```

To skip the clone, use `"command": "npx"` with `"args": ["-y", "github:kompy-io/walmart-mcp"]` instead.

| Variable | |
|---|---|
| `KOMPY_API_KEY` | Your Kompy API key. Required for tool calls; the server starts and lists tools without it. |
| `KOMPY_API_URL` | Optional API base URL override. Defaults to `https://api.kompy.io/api/v1`. |

`tools.json` is generated from the hosted server with `npm run sync-tools`, so both servers expose identical tools. `npm test` starts the server over stdio and checks it.

## Tools

21 read-only tools. Each successful call costs 1 credit, except `account`, which is free.

**Products**

| Tool | What it returns |
|---|---|
| `product` | One product by item ID: title, price, variants, seller, availability |
| `barcode` | The product for a UPC or EAN |
| `reviews` | Customer reviews for a product |
| `sales_estimation` | Estimated daily and monthly unit sales and revenue, with a confidence score |

**Search and browse**

| Tool | What it returns |
|---|---|
| `search` | Live catalog search with price and rating filters |
| `query_products` | Product Finder: recorded products filtered by price drop, price, reviews, rating, stock, brand, seller and more |
| `count_products` | How many recorded products match a set of Product Finder filters |
| `departments` | All Walmart departments |
| `department` | A department's categories |
| `browse` | A category's product listing |
| `content_page` | A department landing page's product carousels |
| `brand_page` | A brand's page |

**Offers and sellers**

| Tool | What it returns |
|---|---|
| `seller_offers_b2c` | Every seller's offer on a product, as shoppers see it |
| `seller_offers_b2b` | Every seller's offer on a product, with stock quantities per fulfillment option |
| `seller_page` | A seller's profile, rating and contact details |
| `seller_catalog` | A seller's product catalog |
| `seller_featured_products` | A seller's featured products |
| `seller_statistics` | Buy box win rate, WFS rate, in-stock rate and average price |

**History**

| Tool | What it returns |
|---|---|
| `history_offers` | Price, stock and seller changes over time, per offer |
| `history_product` | Reviews, rating, offer count and badges over time, with the buy box offer |

**Account**

| Tool | What it returns |
|---|---|
| `account` | Your credit balance and refill date (free) |

Parameters and response fields for every tool: [kompy.io/docs](https://kompy.io/docs).

## Example prompts

- *"Find wireless earbuds under $50 rated 4.5+ on Walmart."*
- *"Who sells the Ninja AF101 air fryer on Walmart, and who holds the buy box?"*
- *"How many units a month does this product sell?"*
- *"Has this TV been cheaper in the last 90 days?"*
- *"Which LEGO sets are at least 20% below their 90-day average price?"*

## Pricing

Tool calls use credits from your Kompy plan, the same as the REST API. See [kompy.io/pricing](https://kompy.io/pricing).

## REST API

Prefer plain HTTP? Every tool is also a REST endpoint. See the [API docs](https://kompy.io/docs).

## Support

- Issues and tool requests: [open an issue](../../issues)
- Email: [support@kompy.io](mailto:support@kompy.io)
- Vulnerabilities: see [SECURITY.md](SECURITY.md)

## License

This repository (local server, docs and listing material) is MIT licensed. The Kompy service is subject to the [Kompy terms](https://kompy.io/terms) and [privacy policy](https://kompy.io/privacy).
