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
- `src/components/landing/`: the landing page sections and the drawn app mockups
- `src/site.config.ts`: the download links, the version and the other links
  that are not live yet. They stay `null` until the first beta; a `null`
  download shows as "Coming with the beta"
- `src/docs/nav.ts`: the docs groups, page order and titles; the sidebar,
  Previous / Next, the docs home, the routes and the search index all read it
- `src/docs/content/<slug>.mdx`: one file per docs page, rendered by
  `src/app/docs/[slug]/page.tsx` with the components in `src/mdx-components.tsx`
  (`<Note>` callouts, `<Table>` and `<Shot>` are available without an import)
- `src/docs/shots.ts` and `public/docs/shots/`: the app screenshots, a light and
  a dark file each; `<Shot name="dashboard" alt="…" />` shows the one that
  matches the theme
- `src/components/docs/`: the docs frame, the code block with its Copy button,
  the "On this page" rail and the search dialog
- `src/lib/metadata.ts`: the canonical link and share cards each page uses;
  `src/app/og.png/` draws the share image and `src/app/apple-touch-icon.png/`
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
`src/docs/nav.ts`. Start the file with the lede paragraph (the h1 comes from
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
`public/docs/shots/thumbs/` that the docs home's cards show.

The search index is built with the site at `/docs/search-index.json`; the
dialog in the header (⌘K or Ctrl+K) loads it the first time it opens.

## Theme

The site follows the visitor's system light or dark setting until they pick a
theme with the toggle. The choice is kept in `localStorage`, and a small inline
script in `<head>` applies it before the first paint.

## Before launch

These are still placeholders in `src/site.config.ts`:

- `version` is `null`, so the nav chip reads "beta" and file names in the docs
  show `[VERSION]` (for example `Visor-[VERSION]-universal.dmg`);
- every download (`macDmg`, `linuxAppImage`, `linuxDeb`, `linuxRpm`) is
  `null`, so the download buttons read "Coming with the beta";
- `url` is `https://getvisor.dev`; it feeds the canonical links, the share
  cards, the sitemap and `robots.txt`, so change it if the site moves.

The links in `src/site.config.ts` point to the Visor repository on GitHub: the
header's GitHub link (it opens in a new tab), and the footer's Changelog,
Report a problem, Security and Contribute. The repository is still private, so
they only open for collaborators until it goes public. The copy still says
"Open source soon", and the Linux docs say the Linux build arrives with the
beta.

## Deployment

Not set up yet; it comes later. For now the site is built and checked locally.
