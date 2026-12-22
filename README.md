# Loro Docs

The Chinese documentation source for https://cn.loro.dev/.

# Development

```bash
pnpm install
pnpm dev
```

# SEO checks

```bash
pnpm test:seo
pnpm build
pnpm test:seo:build
```

The build regenerates RSS feeds, sitemaps and robots.txt. API presentation helpers
belong in `components/api-reference/`, never under `pages/`.

`lib/translated-routes.json` lists verified English/Chinese route pairs. Add a
route only when its counterpart is published at https://loro.dev/, then update
the Chinese route list in `loro-dev/loro-docs` after publishing the translation.
Keep the hreflang sets reciprocal and the canonical URL on each page's own host.
The initial list was checked against `loro-dev/loro-docs` main commit
`a9b231a1e9eba7f6dc3f37bb9fc95af8135de870` and this repository's main commit
`24c9bc9ce66e358029787f49358eebb27e3fd328` on 2026-09-30.

## Cloudflare Workers

The Chinese site runs on the `loro-docs-zh` Worker. The route in
`wrangler.toml` serves every path on `cn.loro.dev`. Keep the DNS record
proxied through Cloudflare while using this route. The Worker serves pages
and assets directly, without forwarding requests to the old origin.

Use `pnpm install --frozen-lockfile` and `pnpm deploy` with the Loro
Cloudflare account. Set `SITE_URL=https://cn.loro.dev` if your shell sets
a different default. The main-branch deployment workflow requires the
repository secrets `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`.
The token needs permission to publish the Worker and manage its route.

Check the deployment at https://cn.loro.dev/ and
https://loro-docs-zh.zx-073.workers.dev/. Verify that the sponsor logos
load and that `/api/raw-mdx?doc=js_api` returns `pages/docs/api/js.mdx`.
