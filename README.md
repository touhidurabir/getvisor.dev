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
```

`npm run start` serves `out/` the way a static host would, so check the built
site with it before shipping. The 404 page is `out/404.html`.

## Layout

- `src/app/`: pages, the root layout, the inline theme script and the fonts
- `src/styles/tokens.css`: the "Pulse Night" colour tokens, dark and light
- `src/components/`: the shared shell (nav, footer, theme switch, Pulse mark)
- `src/components/landing/`: the landing page sections and the drawn app mockups
- `src/site.config.ts`: the download links, the version and the other links
  that are not live yet. They stay `null` until the first beta; a `null`
  download shows as "Coming with the beta"

## Theme

The site follows the visitor's system light or dark setting until they pick a
theme with the toggle. The choice is kept in `localStorage`, and a small inline
script in `<head>` applies it before the first paint.

## Deployment

Not set up yet; it comes later. For now the site is built and checked locally.
