# Listing kit

Copy from here for every directory and registry submission, so Kompy is described the same way everywhere.

## Name

Walmart MCP Server by Kompy

Short form: **Kompy**

## One-liner (86 characters)

Live Walmart data for AI agents: products, search, sellers, reviews and price history.

## Short description (about 300 characters)

Kompy gives AI agents live Walmart marketplace data over MCP: product details, catalog search, barcode lookup, reviews, seller offers and stock, seller stats, full price history and sales estimates. Hosted, nothing to install: add https://api.kompy.io/mcp and sign in.

## Long description

Kompy is a hosted MCP server for Walmart marketplace data. It lets Claude, Cursor, ChatGPT and any MCP client look up products, search the catalog, read reviews, compare seller offers and see how prices have changed over time, all as clean JSON.

21 tools cover:

- **Products:** details, variants, pricing and availability by item ID, UPC or EAN
- **Search and browse:** catalog search with price and rating filters, departments, categories, brand pages
- **Product Finder:** recorded products filtered by price drop, reviews, rating, stock, brand or seller
- **Sellers:** every offer on a product, per-fulfillment stock quantities, seller catalogs and stats (buy box win rate, WFS rate)
- **History:** price, stock and seller changes per offer; reviews, rating and badges per product
- **Sales:** estimated daily and monthly unit sales and revenue

Built for Walmart sellers, e-commerce analysts, price trackers and anyone building agents that shop or research on Walmart. The same data is available as a REST API.

## Connection

- Endpoint: `https://api.kompy.io/mcp`
- Transport: Streamable HTTP
- Auth: OAuth (sign in with Google or GitHub), or an `X-API-Key` header with a key from https://kompy.io/dashboard
- Registry name: `io.kompy/walmart`

## Categories

E-commerce, Shopping, Data, Market research, Pricing

## Keywords

walmart, walmart api, walmart mcp, walmart mcp server, walmart product data, walmart price history, walmart seller data, ecommerce data, price tracking, product research, mcp server

## Links

- Website: https://kompy.io
- MCP docs: https://kompy.io/docs/mcp
- API docs: https://kompy.io/docs
- Repository: https://github.com/kompy-io/walmart-mcp
- Support: support@kompy.io
- Privacy policy: https://kompy.io/privacy
- Terms: https://kompy.io/terms

## Assets

| File | Use |
|---|---|
| `logo.svg` | Logo, vector |
| `logo.png` | Logo, 512x512 |
| `banner.jpg` | Banner / social card, 1200x630 |

Screenshots of a real agent session still to add (see the listing kit card).
