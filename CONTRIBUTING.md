# Contributing

Bug reports and tool requests are welcome as [issues](https://github.com/kompy-io/walmart-mcp/issues).

This repository holds the local stdio server, the docs and the listing kit. The hosted server is developed separately, so a change to a tool's parameters or results starts with an issue, not a pull request.

For changes to the local server:

```bash
npm ci
npm test
```

Do not edit `tools.json` by hand. `npm run sync-tools` regenerates it from the hosted server.
