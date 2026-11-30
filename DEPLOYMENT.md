# Deploying getvisor.dev

The site is a static export (`out/`) served by **Cloudflare Workers Static
Assets**: a Worker named `getvisor` with no script, only files. Every push to
`main` that passes CI deploys it. This page covers how that works and how to
deploy or roll back by hand.

## How it fits together

| Piece | Where | What it does |
|---|---|---|
| DNS | Cloudflare | The `getvisor.dev` zone, with DNSSEC on |
| The Worker | Cloudflare, Workers & Pages › `getvisor` | Serves `out/` on `getvisor.dev` and `www.getvisor.dev` |
| Config | `wrangler.jsonc` | The Worker's name, account, the `out/` folder, the 404 page and the two domains |
| Response headers | `public/_headers` | Security headers and cache rules, copied into `out/` by the build |
| Auto-deploy | `.github/workflows/ci.yml`, job `deploy` | After lint, typecheck, contrast and tests pass on `main`: build, then `wrangler deploy` |
| Deploy credentials | GitHub › Settings › Secrets › Actions | `CLOUDFLARE_API_TOKEN` |

There's no `*.workers.dev` address and no preview URL (`workers_dev` and
`preview_urls` are off in `wrangler.jsonc`), so only `getvisor.dev` serves the
site.

## Everyday: push to main

1. Merge a PR into `main` (or push to it).
2. CI runs the `check` job: lint, typecheck, the contrast check, the build and
   the Playwright tests.
3. If they pass, the `deploy` job builds again with the full git history and
   runs `wrangler deploy`. The site is live about a minute later.

Watch it under the repo's **Actions** tab. A red `check` means nothing was
deployed. Pull requests run `check` only; they never deploy.

## Deploy by hand

Use this for a first deploy, a fix while CI is broken, or to try a config change.

```sh
npx wrangler@4.165.0 login        # once per computer; opens the browser
npm run build                     # writes out/
npx wrangler@4.165.0 deploy       # uploads out/ and goes live
```

Build from a full clone (not `--depth 1`), or the sitemap loses its `lastmod`
dates.

## Roll back

Each deploy is a version. To go back to the one before:

```sh
npx wrangler@4.165.0 deployments list    # recent deploys, newest first
npx wrangler@4.165.0 rollback            # back to the previous version
```

`rollback <version-id>` picks a specific version. In the dashboard, the same
is under Workers & Pages › `getvisor` › Deployments. The next push to `main`
deploys again, so fix `main` too.

## Check the live site

```sh
for u in / /docs/ /docs/doctor/index.md /robots.txt /sitemap.xml /llms.txt /.well-known/security.txt /nope/; do
  printf "%-28s " "$u"; curl -s -o /dev/null -w "%{http_code} %{content_type}\n" "https://getvisor.dev$u"
done
curl -s https://getvisor.dev/robots.txt          # must be ours: Content-Signal: search=yes, ai-input=yes
curl -s https://getvisor.dev/sitemap.xml | grep -c "<lastmod>"   # one per page, not 0
curl -sI https://www.getvisor.dev/ | head -3     # 301 to https://getvisor.dev/
```

Every path returns 200, except `/nope/`, which returns the site's 404 page. A
docs path without its slash (`/docs/doctor`) redirects to `/docs/doctor/`.

## Changing things

- **A new Visor release**: update `version`, the four download URLs and
  `links.release` in `src/site.config.ts`, then merge. The deploy follows.
- **Headers or caching**: edit `public/_headers`. The `/*` block applies to every
  response; more specific paths add to it. See Cloudflare's
  [headers docs](https://developers.cloudflare.com/workers/static-assets/headers/).
- **Wrangler's version** is pinned in two places: `ci.yml` and the commands on
  this page. Change both together.
- **Moving the site to another domain**: change `url` in `src/site.config.ts`
  (canonical links, sitemap, `robots.txt`) and the `routes` in
  `wrangler.jsonc`.

## Troubleshooting

- **The deploy job fails with "Authentication error" or code 10000**: the
  token is missing, has expired or lacks a permission. The token needs the
  **Edit Cloudflare Workers** permissions on the account and the
  `getvisor.dev` zone. Replace it with `gh secret set CLOUDFLARE_API_TOKEN`.
- **"Hostname already has externally managed DNS records"**: a custom domain
  needs its hostname free. Delete the old A, AAAA or CNAME record for it, then
  deploy again.
- **`robots.txt` has lines we didn't write**: Bot Preference Sync (or a managed
  `robots.txt`) got turned on. Turn it off under the zone's **AI Crawl Control**
  or **Bots** settings.
- **The sitemap has no `lastmod`**: the build ran on a shallow clone. CI uses
  `fetch-depth: 0`; a hand deploy needs a full clone.
- **An old page still shows**: HTML is served with `max-age=0, must-revalidate`,
  so a reload fetches the new one. Screenshots cache for a day (`/docs/shots/*`
  in `_headers`).
