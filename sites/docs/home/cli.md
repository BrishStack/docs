# One CLI for the ecosystem

`@brishstack/cli` gives you one interactive entry point — `brishstack` (short alias: `bstack`) — to create projects, run a live dev hub, add packages and UI components, search icons, tune themes, run diagnostics, and upgrade in lockstep.

> [!NOTE]
> It is not on npm yet. Until the first release, the commands on this page find nothing. [Start](start.md) shows how to build the packages yourself.

## Start a new project

```sh tab=npm
npm create brishstack@latest
```

```sh tab=pnpm
pnpm create brishstack
```

```sh tab=yarn
yarn create brishstack
```

```sh tab=bun
bun create brishstack
```

The wizard lets you choose a starter template (`app`, `minimal`, `docs`, `html`, or `library`), add extras to an app (`router`, `ui`, `primitives`, `icons`, `store`), and pick the corners and, with `ui`, the colour. It then installs everything with your package manager and starts a git repository.

In CI or scripts, pass flags directly:

```sh
npx @brishstack/cli create my-app --template app --extras router,ui --theme-color jade --yes
```

## Live interactive dev hub

Run `brishstack dev` inside a BrishStack app, docs site, or CSS project. It detects your project type (Vite, `bspress dev`, or `bscss build --watch`) and keeps your ecosystem tools one keystroke away:

| Key | Action |
| --- | --- |
| `o` | open in browser |
| `a` | add a `@brishstack/*` package or `ui` component |
| `t` | open theme actions or the visual Theme Builder |
| `i` | list icons, from the installed `icons` |
| `d` | run `doctor` health checks |
| `c` | list the component classes of `css` |
| `r` | restart the dev server |
| `?` | show shortcut help |
| `q` | quit cleanly (restores terminal state) |

Without a terminal, as in CI, `dev` only runs the server.

## Commands at a glance

| Command | What it does |
| --- | --- |
| `brishstack create [dir]` | Scaffold a new project with the interactive wizard |
| `brishstack add [names...]` | Add `@brishstack/*` packages or `ui` components and set up `tsconfig.json`, `vite.config.*`, and CSS. In a React, Preact, Vue, Solid, Svelte or Angular project it leaves their JSX settings alone |
| `brishstack dev` | Start the interactive dev hub |
| `brishstack doctor [--fix]` | Check version alignment, JSX config, Vite plugins, CSS markers, and Node/Vite versions |
| `brishstack upgrade [--check]` | Plan or run lockstep upgrades across installed `@brishstack/*` packages |
| `brishstack icons [query]` | Search the 304 icons and 32 brand logos, and copy an import. Needs `icons` in the project |
| `brishstack theme [action]` | Run `init`, `apply`, `import`, or open the visual Theme Builder |
| `brishstack info` | Print installed `@brishstack/*` versions, detected package manager, and CLI availability |

`create`, `add`, `dev`, `doctor`, `upgrade`, `icons`, `theme` and `info` take `--json` for scripts. `create`, `add` and `upgrade` take `--yes` to go on without asking.

## Standalone package CLIs

Each package has its own command, and `brishstack` runs the one that your project has installed:

| Standalone bin | Package | Via `brishstack` |
| --- | --- | --- |
| `bsc` | `@brishstack/compiler` | `brishstack compile <src> --out-dir <dir>` |
| `bscss` | `@brishstack/css` | `brishstack css <build\|list>` |
| `bsui` | `@brishstack/ui` | `brishstack ui <init\|apply\|import\|add>` |
| `bspress` | `@brishstack/press` | `brishstack press <init\|dev\|build\|check\|preview>` |

If you only use one package (for example `@brishstack/css` in an existing project), you never have to install `@brishstack/cli`.

> [!WARNING]
> Run `npx bscss` and `npx bsc` only where our packages are installed. Elsewhere npm fetches packages of other people with those names. `brishstack css` and `brishstack compile` never do.
