# BrishStack docs

The documentation site of the BrishStack packages, made with [`@brishstack/press`](https://github.com/BrishStack/press). It is not on the internet yet.

This repository holds only the first page, a guide to start with, and the settings. The guides of a package are in the `docs` folder of its own repository. Change them there.

## Run it

You need Node 22 or newer. The packages are not on npm yet, so their repositories must be beside this one:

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
| `npm run build` | writes the site to `dist` |
| `npm run build:check` | the same, but first checks every example with TypeScript, and stops when something is wrong |
| `npm run preview` | shows what is in `dist` |

`build:check` still finds examples to put right in the guides of `ui` and `primitives`.

## What is where

- `press.config.ts`: which guides the site has, and their order. A new guide shows by itself, at the end of its list.
- `guide/`: the first page and the guide to start with. `guide/bn/` is in Bangla.
- `examples.ts` in the `docs` folder of a package: names that its examples use without explaining them.

There are no checks on GitHub yet: they need the other repositories, which are private until their first release.

## Licence

[MIT](LICENSE)
