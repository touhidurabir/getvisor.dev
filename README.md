# getvisor.dev

The website for **Visor**, a free menu-bar app for macOS and Linux that manages
supervisord: it watches your processes, follows their logs and explains their
configs in plain English.

The site is a static export of a Next.js (App Router) and TypeScript app. There
is no server code: `npm run build` writes plain HTML, CSS and JavaScript to
`out/`, and any static host can serve that folder.

## Requirements

- Node 24 (see `.nvmrc`; with nvm, run `nvm use`)
- npm, which comes with Node

## Commands

```sh
npm install                       # install the pinned dependencies from package-lock.json
npm run dev                       # dev server with hot reload at http://localhost:3000
npm run build && npm run start    # build the static export into out/ and serve it at http://localhost:3000
npm run lint                      # ESLint with Next's config
npm run typecheck                 # generate route types, then run tsc in strict mode
npm run check:contrast            # check the colour tokens meet WCAG AA in both themes
npm run test:install              # once: download the WebKit browser Playwright uses
npm test                          # build, then run the Playwright tests against out/
```

`npm run start` serves `out/` the way a static host would, so check the built
site with it before shipping. The 404 page is `out/404.html`.

## Tests

`npm test` runs `next build` and then the Playwright tests in `tests/`, in
WebKit, against `out/` served by `npm run start` on port 4173 (set `PORT` to
change it). To run them again without rebuilding, use `npx playwright test`;
they read `out/`, so build first after any change. The suite checks:

- every route in the sitemap returns 200 and has one h1;
- no route scrolls sideways at 390 px;
- axe finds no WCAG 2.2 AA violation on any route, in dark and light;
- the theme toggle switches and the choice survives a reload;
- the docs search finds "Doctor", works from the keyboard and closes with Escape;
- every internal link and `#anchor` in `out/` points at something that exists.

A failed run leaves a trace in `test-results/`
(`npx playwright show-trace <file>`).

CI (`.github/workflows/ci.yml`) runs on every pull request and on pushes to
`main`, on an Ubuntu runner: lint, typecheck, the contrast check, then the
build and the Playwright tests in WebKit. A failed run uploads its traces.

## Layout

- `src/app/`: pages, the root layout, the inline theme script and the fonts
- `src/styles/tokens.css`: the "Pulse Night" colour tokens, dark and light
- `src/components/`: the shared shell (nav, footer, theme switch, Pulse mark)
- `src/components/landing/`: the landing page sections, shown with real Visor screens
- `src/site.config.ts`: the version, the download links and the GitHub
  links (see Releases below)
- `src/docs/nav.ts`: the docs groups, page order and titles; the sidebar,
  Previous / Next, the docs home, the routes and the search index all read it
- The guides at `/guides/`: supervisord how-tos, apart from the docs about the
  app. `guides` in `src/docs/nav.ts` lists them, their `.mdx` files sit with the
  docs' in `src/docs/content/`, and `src/app/guides/` renders them and the
  guides home
- `src/docs/content/<slug>.mdx`: one file per docs page, rendered by
  `src/app/docs/[slug]/page.tsx` with the components in `src/mdx-components.tsx`
  (`<Note>` callouts, `<Table>` and `<Shot>` are available without an import)
- `src/docs/shots.ts` and `public/docs/shots/`: the app screenshots, a light and
  a dark file each; `<Shot name="dashboard" alt="…" />` shows the one that
  matches the theme
- `src/components/docs/`: the docs frame, the code block with its Copy button,
  the "On this page" rail and the search dialog
- `src/lib/metadata.ts`: the canonical link and share cards each page uses;
  `src/lib/og.tsx` draws the share cards: `src/app/og.png/` for the home page
  (with the real popover; `popover-dark.png` beside it is a PNG copy, since the
  card can't draw WebP) and `src/app/docs/[slug]/og.png/` for each docs page;
  `src/app/apple-touch-icon.png/` draws
  the home-screen icon at build time; `sitemap.ts` and `robots.txt/` sit next
  to them
- For AI tools: `/llms.txt` (a map of the docs), `/llms-full.txt` (every page
  in one file) and `/docs/<slug>/index.md` (each page as Markdown, linked from
  its head), all built from the `.mdx` files by `src/docs/markdown.ts`
- `/.well-known/security.txt` (RFC 9116): where to report a security problem;
  its expiry is a year from the build, so every deploy renews it
- `tests/`: the Playwright tests

## Docs

To add a page, write `src/docs/content/<slug>.mdx` and add it to
`src/docs/nav.ts`: to `docGroups` for a docs page, or to `guides` for a guide. Start the file with the lede paragraph (the h1 comes from
`nav.ts`), use `##` for sections and `###` below them, and keep each heading's
text unique on its page: the ids and the "On this page" rail come from the
heading text, and the build fails on a duplicate. Fence commands as ```` ```sh ````
(they get a `$` prompt that is never copied) and files as ```` ```ini ````.
`[VERSION]` in code becomes the version from `site.config.ts` once it is set.

**Bold** names something you see in Visor (a button, a menu item, a setting)
and shows as a tinted label; *italics* quote text Visor shows. Use a
screenshot only where seeing the screen explains more than the words do.

Screenshots are real Visor windows, taken from the Visor repo's Playwright
server-mode build against its sample sandbox, at 2× and in both themes. Retake
them when the screen they show changes, then run `npm run shots:thumbs` (it
needs `cwebp`, from `brew install webp`) to remake the small copies in
`public/docs/shots/thumbs/` that the docs home's cards show. When the popover changes, also remake the share
card's copy: `sips -s format png public/docs/shots/popover-dark.webp --out src/app/og.png/popover-dark.png`.
Each guide's cover, which is also its share card, shows a crop of a real Visor
screen: `scripts/guide-covers.sh` cuts them into `src/lib/og-covers/`, so run it
after retaking the screenshots, and add a line to it for a new guide.

The search index is built with the site at `/docs/search-index.json`; the
dialog in the header (⌘K or Ctrl+K) loads it the first time it opens.

## Theme

The site follows the visitor's system light or dark setting until they pick a
theme with the toggle. The choice is kept in `localStorage`, and a small inline
script in `<head>` applies it before the first paint.

## Releases

`src/site.config.ts` holds the release the site offers: `version` (the nav
chip, and `[VERSION]` in the docs' file names), the four download URLs and
`links.release`. They all name the version, so update them together for each
Visor release, using the file names on the release page. `url` is
`https://getvisor.dev`; it feeds the canonical links, the share cards, the
sitemap and `robots.txt`.

The downloads and the header and footer links point to the Visor repository on
GitHub. Until that repository is public they return 404 for anyone but its
collaborators; the URLs don't change when it goes public.

## Deployment

The site runs on Cloudflare Workers at https://getvisor.dev. Every push to
`main` that passes CI deploys it. [DEPLOYMENT.md](DEPLOYMENT.md) has the setup,
deploying and rolling back by hand, and the live-site checks.

## Licence

The site has two licences, one for its code and one for its writing.

- **The code** (everything except what the next point lists) is under the
  [MIT License](LICENSE).
- **The text of the docs and guides** (`src/docs/content/`) and the
  screenshots (`public/docs/shots/`) are under
  [Creative Commons Attribution 4.0](LICENSE-docs) (CC BY 4.0). You can share
  and adapt them, also commercially, as long as you credit Touhidur Rahman,
  link to the page you used and say if you changed it. For example: *From
  "Celery under supervisord" by Touhidur Rahman, https://getvisor.dev/guides/celery/, CC BY 4.0.*
- **The code examples in the docs and guides**, such as config files and
  commands, are free to copy into your own work with no conditions and no
  credit needed (MIT No Attribution):

  > Permission is hereby granted, free of charge, to any person obtaining a
  > copy of this software and associated documentation files (the
  > "Software"), to deal in the Software without restriction, including
  > without limitation the rights to use, copy, modify, merge, publish,
  > distribute, sublicense, and/or sell copies of the Software, and to permit
  > persons to whom the Software is furnished to do so.
  >
  > THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  > IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  > FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  > AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  > LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
  > FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER
  > DEALINGS IN THE SOFTWARE.

The name Visor and the Visor logo (`src/app/icon.svg` and the marks drawn from
it) are not covered by any of these licences. Don't use them in a way that
suggests your project is Visor or is made by its author.

The fonts in `src/lib/og-fonts/` keep their own licence, the SIL Open Font
License 1.1, in the same folder.
