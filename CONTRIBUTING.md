# Contributing to getvisor.dev

This repository is the website for Visor: the landing page, the docs and the
supervisord guides. The app itself lives in
[touhidurabir/visor](https://github.com/touhidurabir/visor). Report a bug in
the app, or ask for a feature, there.

Fixes to the site are welcome here: a wrong step in the docs, a broken link, a
typo, a guide that no longer matches supervisord, or a page that looks wrong on
your screen.

## Before you start

For anything bigger than a small fix, such as a new guide or a change to how a
page looks, open an issue first and say what you have in mind. It saves you
writing something that doesn't fit.

## Set it up

You need Node 24 (see `.nvmrc`) and npm. Then:

```sh
npm install
npm run dev
```

The site runs at http://localhost:3000. README.md has the rest of the commands
and explains where everything lives.

## Writing docs and guides

- The docs describe the app as it is on `main` in the Visor repo. Check a
  button, menu item or message in the app before you write about it, and copy
  its wording letter for letter.
- Write short, plain sentences that say what the reader sees and does.
  **Bold** names something on screen and *italics* quote text Visor shows.
- Guides are about supervisord itself. Check what they say about supervisord
  against its source or its docs, and say which version you checked.
- Screenshots are real Visor windows, never mockups. README.md → Docs says how
  they are taken.

## Before you open a pull request

Run these and make sure they all pass:

```sh
npm run lint
npm run typecheck
npm run check:contrast
npm test
```

`npm test` builds the site and checks the links, the accessibility and the
layout at phone width, so a red test means something real is broken. The first
time, run `npm run test:install` to download the browser the tests use.

Keep a pull request to one change, and say in it what you changed and why.

## Licence

By contributing, you agree that your code is licensed under the MIT License,
and your writing for the docs and guides under CC BY 4.0, like the rest of this
repository. README.md → Licence says which covers what.
