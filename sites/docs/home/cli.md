# One CLI for the ecosystem

`@brishstack/cli` gives you one interactive entry point — `brishstack` (short alias: `bstack`) — to create projects, run a live dev hub, add packages and UI components, search icons, tune themes, run diagnostics, and upgrade in lockstep.

> [!NOTE]
> It is not on npm yet. Until the first release, the commands on this page find nothing. [Start](start.md) shows how to build the packages yourself.

## Start a new project

```sh tab=npm
npm create brishstack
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

The wizard lets you choose a starter template (`app`, `minimal`, `docs`, `html`, or `library`), toggle extras (`router`, `ui`, `primitives`, `icons`, `store`), pick a starter theme color and radius, detect your package manager automatically, install dependencies, and initialize git.

In CI or scripts, pass flags directly:

```sh
npx @brishstack/cli create my-app --template minimal --no-install --no-git --yes
```

## Live interactive dev hub

Run `brishstack dev` inside a BrishStack app, docs site, or CSS project. It detects your project type (Vite, `bspress dev`, or `bscss --watch`) and keeps your ecosystem tools one keystroke away:

| Key | Action |
| --- | --- |
| `o` | open in browser |
| `a` | add a `@brishstack/*` package or `ui` component |
| `t` | open theme actions or the visual Theme Builder |
| `i` | search the 304 icons and 32 brand logos |
| `d` | run `doctor` health checks |
| `c` | inspect compiled CSS classes |
| `r` | restart the dev server |
| `?` | show shortcut help |
| `q` | quit cleanly (restores terminal state) |

In non-TTY environments (such as CI), `dev` streams child output directly without enabling raw keyboard mode.

## Commands at a glance

| Command | What it does |
| --- | --- |
| `brishstack create [dir]` | Scaffold a new project with the interactive wizard |
| `brishstack add [names...]` | Add `@brishstack/*` packages or `ui` components and wire `tsconfig.json`, `vite.config.*`, and CSS |
| `brishstack dev` | Start the interactive dev hub |
| `brishstack doctor [--fix]` | Check version alignment, JSX config, Vite plugins, CSS markers, and Node/Vite versions |
| `brishstack upgrade [--check]` | Plan or run lockstep upgrades across installed `@brishstack/*` packages |
| `brishstack icons [query]` | Search all 304 icons and 32 brand logos, inspect SVG paths, or copy imports |
| `brishstack theme [action]` | Run `init`, `apply`, `import`, or open the visual Theme Builder |
| `brishstack info` | Print installed `@brishstack/*` versions, detected package manager, and CLI availability |

Every command supports `--json` for structured output and `--yes` for non-interactive runs.

## Standalone package CLIs

The individual package binaries stay available and lightweight — `brishstack` delegates to their programmatic `runCli()` entry points with zero duplicated logic:

| Standalone bin | Package | Via `brishstack` |
| --- | --- | --- |
| `bsc` | `@brishstack/compiler` | `brishstack compile <src> --out-dir <dir>` |
| `bscss` | `@brishstack/css` | `brishstack css <build\|list>` |
| `bsui` | `@brishstack/ui` | `brishstack ui <init\|apply\|import\|add>` |
| `bspress` | `@brishstack/press` | `brishstack press <init\|dev\|build\|check\|preview>` |

If you only use one package (for example `@brishstack/css` in an existing project), you never have to install `@brishstack/cli`.
