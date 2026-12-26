# BrishStack docs

The documentation site of the BrishStack packages, made with [`@brishstack/press`](https://github.com/BrishStack/press). It is not on the internet yet.

This repository holds only the first page, a guide to start with, and the settings. The guides of a package are in the `docs` folder of its own repository. Change them there.

## Run it

You need Node 22.12 or newer. The packages are not on npm yet, so their repositories must be beside this one:

```text
js  css  icons  primitives  ui  router  press  docs
```

Build them first, in that order, with `npm ci && npm run build` in each. Then, here:

```sh
npm ci
npm run dev
```

| Command | Does |
| --- | --- |
| `npm run dev` | shows the site while you write |
| `npm run build` | checks every example with TypeScript, stops when something is wrong, and writes the site to `dist` |
| `npm run preview` | shows what is in `dist` |
| `npm test` | tries the playground of `dist` in three browsers. Once before: `npx playwright install` |

## What is where

- `press.config.ts`: which guides the site has, and their order. A new guide shows by itself, at the end of its list.
- `guide/`: the first page and the guide to start with. `guide/bn/` is in Bangla.
- `playground/`: the page where people write code and see what it makes. `npm run build` puts it into the page that `guide/playground.md` makes, and adds "Open in playground" to the live examples. `npm run dev` does not show it: use `build` and `preview`.
- `theme/`: the BrishStack code theme, light and dark, as VS Code and Shiki read it. The guides and the playground have their colours from there. Change `theme/make.mjs`, then run `npm run theme`.
- `examples.ts` in the `docs` folder of a package: names that its examples use without explaining them.

The code of the playground runs in a locked frame, which cannot reach the site. On a server with a strict `Content-Security-Policy`, `/playground/` and `/bn/playground/` need one of their own:

```text
default-src 'self'; script-src 'self' 'unsafe-inline' blob:; style-src 'self' 'unsafe-inline'
```

There are no checks on GitHub yet: they need the other repositories, which are private until their first release.

## Licence

[MIT](LICENSE)
