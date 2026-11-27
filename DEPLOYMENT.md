# Deploying getvisor.dev

The site is a static export (`out/`) served by **Cloudflare Workers Static
Assets**: a Worker named `getvisor` with no script, only files. Every push to
`main` that passes CI deploys it. This page covers how that works, how to deploy
or roll back by hand, and the one-time setup, so it can all be rebuilt from
scratch.

## How it fits together

| Piece | Where | What it does |
|---|---|---|
| Domain registration | Namecheap | Owns `getvisor.dev`. Its nameservers point to Cloudflare. |
| DNS | Cloudflare, zone `getvisor.dev` | Nameservers `paul` and `serenity` `.ns.cloudflare.com`, with DNSSEC on |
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

## One-time setup

This is how it was set up, done on 2026-11-27. Repeat it only to rebuild from
scratch, for example in a new Cloudflare account.

### 1. Move DNS to Cloudflare (done)

1. In Cloudflare, **Add a site** › **Connect a domain**: `getvisor.dev`, Free
   plan.
2. In the AI settings, allow **Search**, **Training** and **Agents**, and turn
   **Bot Preference Sync** off. Sync would add Cloudflare's lines to the top of
   our `robots.txt`.
3. Delete the imported records: Namecheap's parking (`A` and `www` CNAME) and
   its email forwarding (the `eforward` MX records and the SPF TXT).
4. At Namecheap, **Domain List** › **Manage** › **Nameservers**: choose
   **Custom DNS** and enter Cloudflare's two nameservers.
5. Wait for Cloudflare's "now active" email. `dig +short NS getvisor.dev` shows
   the Cloudflare names.
6. DNSSEC: Cloudflare › **DNS** › **Settings** › **Enable DNSSEC**, then copy
   the DS record into Namecheap › **Advanced DNS** › **DNSSEC**.
   `dig +short DS getvisor.dev` shows it once the registry has it.

The domain sends no mail, so the zone says so, which stops spoofed
`@getvisor.dev` mail:

| Type | Name | Content |
|---|---|---|
| MX | `@` | `.`, priority 0 |
| TXT | `@` | `v=spf1 -all` |
| TXT | `_dmarc` | `v=DMARC1; p=reject;` |

Delete these three before setting up Email Routing.

Moving the registration itself to Cloudflare is possible from 2 January 2027 (60
days after registration). Cloudflare Registrar needs the nameservers already on
Cloudflare, which they are.

### 2. First deploy (done)

From a full clone, with `npx wrangler@4.165.0 login` done, run the commands in
"Deploy by hand". The first `deploy` creates the `getvisor` Worker and both
custom domains, with their DNS records and certificates. Custom domains need
the hostname to have no other A, AAAA or CNAME record.

### 3. Auto-deploy from GitHub Actions

1. Cloudflare › **My Profile** › **API Tokens** › **Create Token** › template
   **Edit Cloudflare Workers**. Keep the template's permissions, and narrow
   where they apply:
   - **Zone policy** (pencil): **Workers Routes Write** on the specific zone
     `getvisor.dev` only;
   - **Account policy** (pencil): your own account only;
   - **User policy**: leave as it is;
   - **Token expiration**: 1 year, with a reminder to replace it;
   - **Client IP address filtering**: leave empty, because GitHub's runners
     change IP addresses;
   - then **Continue to summary** › **Create Token**, and copy the token.
     It's shown only once.
2. Save it as a repo secret. Paste the token when asked:

   ```sh
   gh secret set CLOUDFLARE_API_TOKEN --repo touhidurabir/getvisor.dev
   ```

3. Push to `main` and watch the `deploy` job.

If the deploy fails with an authentication error on the custom domains, edit
the token and add **Zone › DNS › Edit** for `getvisor.dev`. To replace the
token, create a new one, run step 2 again, then delete the old token.

The account ID is in `wrangler.jsonc` (`account_id`). It isn't a secret.

### 4. Redirect www to the apex

`www.getvisor.dev` is a custom domain on the same Worker, so it has DNS and a
certificate. A Redirect Rule sends it to `getvisor.dev` before the Worker runs:

1. Cloudflare › `getvisor.dev` › **Rules** › **Overview** › **Create rule** ›
   **Redirect Rule**.
2. Pick the template **Redirect from WWW to root**. It matches
   `https://www.*` and redirects to `https://${1}` with a 301; `${1}` is
   everything after `www.`, path included. Tick **Preserve query string**
   (it's off by default), so links keep parameters such as `?utm_source=`.
3. **Deploy**. Cloudflare warns *This rule may not apply to your traffic*,
   because it doesn't count the Worker's own DNS record as proxied. Choose
   **Ignore and deploy rule anyway**. Don't create a new proxied DNS record: it
   would clash with the custom domain.
4. Check it: `curl -sI https://www.getvisor.dev/docs/` shows
   `301` and `location: https://getvisor.dev/docs/`.

Until the rule exists, `www` serves the site too. The canonical links keep
search engines on `getvisor.dev`.

Then turn on **Always Use HTTPS**: `getvisor.dev` › **SSL/TLS** › **Edge
Certificates** › **Always Use HTTPS**. Browsers already use HTTPS for every
`.dev` site, but scripts and some crawlers ask for `http://`, and without this
they get the site unencrypted, with a 200. Check:
`curl -sI http://getvisor.dev/` shows a `301` to `https://getvisor.dev/`.

### 5. After launch

- **Web Analytics** (no cookies, no banner): Cloudflare › **Analytics & Logs** ›
  **Web Analytics** › add `getvisor.dev` with automatic setup.
- **Crawler Hints** (tells Bing and others through IndexNow when pages change):
  `getvisor.dev` › **Caching** › **Configuration** › **Crawler Hints** on.
- **Google Search Console**: add a **Domain** property for `getvisor.dev`. Add
  its TXT record in Cloudflare DNS, verify, then submit
  `https://getvisor.dev/sitemap.xml`.
- **Bing Webmaster Tools**: import the site from Search Console. Bing feeds
  ChatGPT search, Copilot and DuckDuckGo.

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
  token is missing, has expired or lacks a permission. See step 3.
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
