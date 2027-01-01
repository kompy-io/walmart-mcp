<p align="center">
  <img src="listing/banner.jpg" alt="Walmart MCP Server by Kompy" width="720">
</p>

# Walmart MCP Server by Kompy

[![CI](https://github.com/kompy-io/walmart-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/kompy-io/walmart-mcp/actions/workflows/ci.yml)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-io.kompy%2Fwalmart-blue)](https://registry.modelcontextprotocol.io/v0/servers?search=io.kompy/walmart)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Ask your AI agent about any Walmart product: prices, sellers, stock, reviews, price history and sales estimates.

It is a hosted server, so there is nothing to install. Add this URL to your MCP client and sign in with Google or GitHub:

```
https://api.kompy.io/mcp
```

## Connect

[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=kompy&config=eyJ1cmwiOiAiaHR0cHM6Ly9hcGkua29tcHkuaW8vbWNwIn0%3D)
[![Install in VS Code](https://img.shields.io/badge/VS_Code-Install_Kompy-0098FF)](https://insiders.vscode.dev/redirect/mcp/install?name=kompy&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapi.kompy.io%2Fmcp%22%7D)

**Claude and ChatGPT:** add a custom connector with the URL above.

**Claude Code:** run this, then `/mcp` to sign in.

```bash
claude mcp add --transport http kompy https://api.kompy.io/mcp
```

**Any other client:** create an [API key](https://kompy.io/dashboard/api-keys) and send it as a header.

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

## Ask

- *"Find wireless earbuds under $50 rated 4.5+ on Walmart."*
- *"Who sells the Ninja AF101 air fryer on Walmart, and who holds the buy box?"*
- *"Has this TV been cheaper in the last 90 days?"*
- *"Which LEGO sets are at least 20% below their 90-day average price?"*

## Tools

Every tool only reads data. A successful call costs 1 credit from your [Kompy plan](https://kompy.io/pricing); `account` is free.

| | Tools |
|---|---|
| **Products** | `product`, `barcode`, `reviews`, `sales_estimation` |
| **Search** | `search` (live), `query_products` and `count_products` (recorded products, by price drop, rating, stock, brand and more) |
| **Categories** | `departments`, `department`, `browse`, `content_page`, `brand_page` |
| **Offers and stock** | `seller_offers_b2c`, `seller_offers_b2b` (with stock counts) |
| **Sellers** | `seller_page`, `seller_catalog`, `seller_featured_products`, `seller_statistics` |
| **History** | `history_offers` (price, stock, sellers), `history_product` (reviews, rating, badges) |
| **Account** | `account` |

Parameters and response fields: [kompy.io/docs](https://kompy.io/docs). Every data tool is also a REST endpoint.

## Run locally

For clients that only support stdio. Needs Node.js 20 or newer and an [API key](https://kompy.io/dashboard/api-keys).

```json
{
  "mcpServers": {
    "kompy": {
      "command": "npx",
      "args": ["-y", "github:kompy-io/walmart-mcp"],
      "env": { "KOMPY_API_KEY": "wmp_your_api_key" }
    }
  }
}
```

## Help

[Open an issue](https://github.com/kompy-io/walmart-mcp/issues) or email [support@kompy.io](mailto:support@kompy.io). See also [CONTRIBUTING](CONTRIBUTING.md) and [SECURITY](SECURITY.md).

This repository is MIT licensed. The Kompy service has its own [terms](https://kompy.io/terms) and [privacy policy](https://kompy.io/privacy). Kompy is not affiliated with or endorsed by Walmart Inc.

<a href="https://glama.ai/mcp/servers/kompy-io/walmart-mcp"><img width="380" height="200" src="https://glama.ai/mcp/servers/kompy-io/walmart-mcp/badge" alt="Walmart MCP Server by Kompy on Glama" /></a>
