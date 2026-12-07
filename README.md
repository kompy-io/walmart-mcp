<p align="center">
  <img src="listing/banner.jpg" alt="Kompy Walmart MCP server" width="720">
</p>

# Kompy Walmart MCP Server

Live Walmart marketplace data for AI agents: products, search, sellers, reviews, price history and sales estimates, as clean JSON over MCP.

Kompy is a hosted MCP server. There is nothing to install or run: point your MCP client at the endpoint and add your API key.

| | |
|---|---|
| **Endpoint** | `https://api.kompy.io/mcp` |
| **Transport** | Streamable HTTP |
| **Auth** | `X-API-Key` header ([get a key](https://kompy.io/dashboard)) |
| **Docs** | [kompy.io/docs/mcp](https://kompy.io/docs/mcp) |

## Quick start

1. Sign in at [kompy.io](https://kompy.io/dashboard) and create an API key (keys start with `wmp_`).
2. Add the server to your client using one of the configs below.
3. Ask your agent something like *"What's the Walmart price history of the Apple AirPods Pro 2?"*

### Claude Code

```bash
claude mcp add kompy --transport http \
  https://api.kompy.io/mcp \
  --header "X-API-Key: wmp_your_api_key"
```

### Cursor

```json
// ~/.cursor/mcp.json
{
  "mcpServers": {
    "kompy": {
      "url": "https://api.kompy.io/mcp",
      "headers": { "X-API-Key": "wmp_your_api_key" }
    }
  }
}
```

### OpenClaw

```json
// ~/.openclaw/openclaw.json
{
  "mcpServers": {
    "kompy": {
      "url": "https://api.kompy.io/mcp",
      "headers": { "X-API-Key": "wmp_your_api_key" }
    }
  }
}
```

### Any MCP client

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

## Tools

| Tool | What it returns |
|---|---|
| `product` | Product details by item ID: title, price, variants, seller, availability |
| `search` | Catalog search with price and rating filters |
| `barcode` | Product lookup by UPC or EAN |
| `reviews` | Customer reviews for a product |
| `history_product` | Product-level price history |
| `history_offers` | Per-seller offer history for a product |
| `sales_estimation` | Estimated daily and monthly unit sales and revenue, with a confidence score |
| `seller_offers_b2c` | All seller offers on a product (consumer) |
| `seller_offers_b2b` | All seller offers on a product (business), with per-fulfillment stock quantities |
| `seller_page` | Seller profile page |
| `seller_catalog` | A seller's product catalog |
| `seller_featured_products` | A seller's featured products |
| `seller_statistics` | Seller catalog stats: buy box win rate, WFS rate, in-stock rate, average price |
| `departments` | All Walmart departments |
| `department` | A department's categories |
| `browse` | A category's product listing |
| `content_page` | A department landing page's product carousels |
| `brand_page` | A brand's page |

Full parameters for every tool: [kompy.io/docs/mcp](https://kompy.io/docs/mcp).

## Example prompts

- *"Find wireless earbuds under $50 rated 4.5+ on Walmart."*
- *"Who sells the Ninja AF101 air fryer on Walmart, and who holds the buy box?"*
- *"How many units a month does this product sell?"*
- *"Has this TV been cheaper in the last 90 days?"*

## Pricing

Every tool call uses credits from your Kompy plan, the same as the REST API. See [kompy.io/pricing](https://kompy.io/pricing).

## REST API

Prefer plain HTTP? Every tool is also a REST endpoint. See the [API docs](https://kompy.io/docs).

## Support

- Issues and tool requests: [open an issue](../../issues)
- Email: [support@kompy.io](mailto:support@kompy.io)

## License

This repository (docs and listing material) is MIT licensed. The Kompy service is subject to the [Kompy terms](https://kompy.io/terms) and [privacy policy](https://kompy.io/privacy).
