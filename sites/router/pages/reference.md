# API reference map

A compact map of `@brishstack/router` entry points, route options, and helpers.

## Entry points

| Import | Use for |
| --- | --- |
| `@brishstack/router` | `@brishstack/js` apps (`RouterView`, `Link`, `Outlet`, `createRouter`, `route`) |
| `@brishstack/router/core` | Any framework or plain JS (`createRouter`, `route`, `redirect`, `browser`, `hash`, `memory`, `afterMove`) |

## History adapters

| Helper | Where it works |
| --- | --- |
| `browser()` | Standard history API paths (`/teas/assam`); server sends the app shell for every path |
| `hash()` | Static hosts without rewrites (`#/teas/assam`) |
| `memory(start)` | Tests, embedded widgets, and server rendering |

## Route options

Passed as the second argument to `route(path, options)`:

- **`view`** — Component or value rendered for the match
- **`children`** — Nested child routes rendered inside `<Outlet />`
- **`load({ params, signal })`** — Async data loader aborted automatically when navigation changes
- **`before`** — Guard hook (can throw `redirect(...)` to reroute before rendering)
- **`search(query)`** — Parse and type query string parameters
- **`title`** — Static string or `(data) => string` for the document title
- **`pending` / `error`** — Fallback views while loading or when `load` throws

## After a move

In a BrishStack app, `<RouterView />` runs `afterMove` automatically to manage focus, document title, scroll restoration, and screen-reader announcements. In plain JS or another framework, call `afterMove(router)` and `router.listen(document)` from `@brishstack/router/core`. See [After a move](/docs/after-a-move) and [Any framework](/docs/any-framework).
