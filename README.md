<img src="https://raw.githubusercontent.com/BrishStack/docs/main/logo/docs-icon.svg" alt="" width="72" height="72">

# BrishStack docs

The documentation site of the BrishStack packages, made with [`@brishstack/press`](https://github.com/BrishStack/press). You can read it at [docs.brishstack.com](https://docs.brishstack.com).

This repository holds only the first page, a guide to start with, and the settings. The guides of a package are in the `docs` folder of its own repository. Change them there.

## Run it

You need Node 22.18 or newer. The packages come from npm. Their guides and logos come from their repositories, which must be beside this one:

```text
js  css  icons  primitives  ui  router  press  editor  cli  docs
```

Two of them need a step of their own:

- `primitives`: `npm ci`, because its site reads the types from the source.
- `ui`: `npm ci && npm run builder:build`, for the Theme Builder on its site.

Then, here:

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

## The sites of the packages

Each package gets a site of its own in `sites/`. They are at `https://<name>.brishstack.com`.

| Command | Does |
| --- | --- |
| `npm run sites -- dev css` | shows a site while you write, at the port in `sites/kit/sites.ts` |
| `npm run sites -- build` | checks and builds all of them, or those that are named |
| `npm run sites -- preview css` | shows what was built |
| `npm run test:sites` | tries what was built in three browsers |

- `sites/kit/`: what they share: header, footer with its rain, logos, letters, fonts and style.
- `sites/<name>/`: the settings, the first page, the colour, and pages that only the site has. The guides stay in the repository of the package.

Links between the sites lead to ports of this computer. With `ONLINE=1` they lead to `https://<name>.brishstack.com`.

## Put online

`.github/workflows/sites.yml` builds and tests all sites. On `main` it also puts them online, all at the same moment, with [deploy-kit](https://github.com/aminbabu/deploy-kit). Once a day it looks whether a guide in one of the other repositories changed. To start it by hand: Actions, Sites, Run workflow.

It needs an environment called `production` that only `main` may use, with these secrets:

| Secret | What it is |
| --- | --- |
| `SSH_KEY` | a private key made only for this, without a passphrase |
| `SSH_CONFIG` | the server's part of `~/.ssh/config`: `Host`, `HostName`, `Port`, `User` |
| `SSH_KNOWN_HOSTS` | the server's line in `~/.ssh/known_hosts` |
| `SITES_CONF` | the settings of `sites.sh` |

## What is where

- `press.config.ts`: which guides the site has, and their order. A new guide shows by itself, at the end of its list.
- `guide/`: the first page and the guide to start with. `guide/bn/` is in Bangla.
- `examples/`: whole apps: the office of a tea shop, and the shop. `npm run sites -- build docs` puts them beside the page about them. `npm run test:examples` tries them.
- `playground/`: the page where people write code and see what it makes. `npm run build` puts it into the page that `guide/playground.md` makes, and adds "Open in playground" to the live examples. `npm run dev` does not show it: use `build` and `preview`.
- `theme/`: the BrishStack code theme, light and dark, as VS Code and Shiki read it. The guides and the playground have their colours from there. Change `theme/make.mjs`, then run `npm run theme`.
- `examples.ts` in the `docs` folder of a package: names that its examples use without explaining them.

The code of the playground runs in a locked frame, which cannot reach the site. On a server with a strict `Content-Security-Policy`, `/playground/` and `/bn/playground/` need one of their own:

```text
default-src 'self'; script-src 'self' 'unsafe-inline' blob:; style-src 'self' 'unsafe-inline'
```

There are no checks on GitHub yet, so run them here before you push.

## Licence

[MIT](LICENSE)
