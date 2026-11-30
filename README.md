# getvisor.dev

The website for [Visor](https://github.com/touhidurabir/visor), a free menu-bar
app for macOS and Linux that manages supervisord. It has the landing page, the
docs and the supervisord guides.

It's a Next.js static export: `npm run build` writes plain files to `out/`, and
there is no server code.

## Run it

You need Node 24 (`.nvmrc`) and npm.

```sh
npm install
npm run dev                       # http://localhost:3000, with hot reload
npm run build && npm run start    # build out/ and serve it like the live site
```

Before a pull request, all four must pass:

```sh
npm run lint
npm run typecheck
npm run check:contrast            # colour tokens meet WCAG AA in both themes
npm test                          # builds, then runs the Playwright tests
```

- Run `npm run test:install` once, to download the WebKit browser.
- The tests check every page loads with one h1, has no horizontal scroll at
  390 px, has no axe violations in either theme, and has no broken links or
  anchors. They also check search results and the SEO tags.
- CI runs the same on every pull request. A push to `main` that passes also
  deploys the site.

## Where things are

- `src/site.config.ts`: the release version, download links, GitHub links and
  the author.
- `src/docs/nav.ts`: every docs page and guide, with its order, title and
  description. The sidebar, the routes, search and the sitemap all read it.
- `src/docs/content/<slug>.mdx`: the text of each docs page and guide.
- `src/app/`: the pages, including `docs/` and `guides/`, plus the sitemap,
  `robots.txt`, `llms.txt` and the share images.
- `src/components/`: the nav, footer and landing sections; `docs/` holds the
  docs frame, search, code blocks and the guide header.
- `src/styles/tokens.css`: every colour, dark and light.
- `public/docs/shots/`: the app screenshots, one light and one dark each.
- `tests/`: the Playwright tests.

## Docs

To add a page, write `src/docs/content/<slug>.mdx` and list it in
`src/docs/nav.ts`: in `docGroups` for a docs page, in `guides` for a guide.

- Start with the opening paragraph. The h1 comes from `nav.ts`.
- Use `##` and `###` headings, each unique on its page: they become the ids
  and the "On this page" list.
- **Bold** is for something on screen in Visor, *italics* for text Visor shows.
- Fence commands as `sh` and config files as `ini`.
- `<Note>`, `<Table>` and `<Shot>` work without an import.
- The docs describe the app as it is on `main` in the Visor repo, in its exact
  wording.

Screenshots are real Visor windows, never mockups:

- They're taken from the Visor repo's Playwright build against its sample
  processes, at 2× and in both themes.
- After retaking them, run `npm run shots:thumbs` (needs `cwebp`) and
  `scripts/guide-covers.sh` (macOS) to remake the thumbnails and the guide
  covers.

## Releases and deploys

- **A new Visor release:** update `version`, the four download URLs and
  `links.release` in `src/site.config.ts`, then merge to `main`.
- **Deploys:** every green push to `main` goes live on Cloudflare Workers.
  [DEPLOYMENT.md](DEPLOYMENT.md) covers deploying by hand and rolling back.

## Licence

- **The code:** [MIT](LICENSE).
- **The docs and guides text, and the screenshots:**
  [CC BY 4.0](LICENSE-docs). Reuse them with credit to Touhidur Rahman and a
  link to the page, for example: *From "Celery under supervisord" by Touhidur
  Rahman, https://getvisor.dev/guides/celery/, CC BY 4.0.*
- **The code examples in the docs and guides:** free to copy, no credit
  needed ([MIT No Attribution](LICENSE-examples)).
- **The name Visor and its logo** aren't covered by any of these. Don't use
  them in a way that suggests your project is Visor or made by its author.
- **The fonts** in `src/lib/og-fonts/` keep their own SIL Open Font License.
