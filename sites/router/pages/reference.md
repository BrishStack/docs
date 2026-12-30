# Every function

All that `@brishstack/router` gives you, with every option. The guides say when to use what. This page is for looking up.

## Which import

| Import | Brings | Needs |
| --- | --- | --- |
| `@brishstack/router` | everything on this page | an app with `@brishstack/web` |
| `@brishstack/router/react`, `/preact`, `/vue`, `/solid`, `/svelte`, `/angular` | the same, for that framework | [React](/docs/react), [Preact](/docs/preact), [Vue](/docs/vue), [Solid](/docs/solid), [Svelte](/docs/svelte) or [Angular](/docs/angular) |
| `@brishstack/router/core` | all but [the components](#components) | nothing |

## Making a router

### `createRouter`

`createRouter(options)` gives a [router](#the-router). It opens the first page at once.

```ts
import { createRouter, route } from '@brishstack/router/core';

const router = createRouter({
  routes: [route('/', { view: 'Home', title: 'Home' })],
  notFound: { view: 'Nothing here', title: 'Not found' },
});
```

| Option | Type | Default |
| --- | --- | --- |
| `routes` | a list of [`route()`](#route) | |
| `base` | text, such as `/app`: where the app is on its site | the top |
| `notFound` | `{ view, title }`, for an address without a route and after [`notFound()`](#notfound) | nothing |
| `pending` | a view, for routes that have none and whose parents have none | nothing |
| `error` | the same, for errors | nothing |
| `pendingAfter` | milliseconds that the old page stays before `pending` shows | `500` |
| `history` | [`browser()`, `hash()` or `memory()`](#browser) | `browser()` |
| `data` | what [`pageData()`](#pagedata) gave on the server | nothing |

It throws for [routes that cannot work](/docs/not-working#when-the-router-is-made).

### `route`

`route(path, options?)` is one route. [Paths](/docs/routes) are made of fixed text, `:id`, `:id?` and a last `*rest`.

| Option | Type | Does |
| --- | --- | --- |
| `view` | anything | what to show. The core never looks inside |
| `search` | `(query: URLSearchParams) => values` | turns the query into values |
| `before` | `(context) => void`, also async | runs before anything loads, on each move. It may throw [`redirect`](#redirect) and [`notFound`](#notfound) |
| `load` | `(context) => data`, also async | gets the data. It may throw both too |
| `title` | text, or `(data) => text` | the title of the page |
| `pending` | anything | in place of the view while it takes long |
| `error` | anything | in place of the view when something failed |
| `lazy` | `() => Promise<{ view, load, title, error }>` | brings these later, from a file of its own |
| `children` | a list of `route()` | routes inside this one. Their paths go on from this path |

Write `search`, then `load`, then `title`: TypeScript reads them in that order.

`before` and `load` get one object, the context:

| | |
| --- | --- |
| `params` | the params of this route and its parents, decoded |
| `search` | the values of this route and its parents |
| `location` | the [address](#state) that opens |
| `signal` | an `AbortSignal` that ends when nobody waits any more |
| `parent` | only in `load`: a promise of what the parent loads |

### `browser`

`browser()`, `hash()` and `memory(start?)` say where addresses are kept. Give one to `createRouter` as `history`.

| | Address | For |
| --- | --- | --- |
| `browser()` | `/teas/assam` | most apps; the server sends one page for every address |
| `hash()` | `#/teas/assam` | a server that only has files |
| `memory('/teas')` | none that shows | [tests](/docs/testing) and [servers](/docs/server) |

### `redirect`

`throw redirect(path, { params, search, hash }?)` in `before` or `load` opens another page instead. The page that threw is not kept in the history.

### `notFound`

`throw notFound()` in `before` or `load` shows the `notFound` view of the router in the place of this route, and makes `state.code` 404.

## The router

`Router` is what `createRouter` gives. In a component, [`useRouter()`](#userouter) gives it too.

| | Does | Gives |
| --- | --- | --- |
| `state` | [what is open now](#state) | |
| `subscribe(fn)` | runs `fn(state)` after each change | a stop function |
| `go(path, { params, search, hash, replace }?)` | opens a path of the routes | |
| `href(path, { params, search, hash }?)` | | the address, for a link |
| `visit(address, { replace }?)` | opens a whole address. Throws for one outside the app | |
| `preload(path, { params, search, hash }?)` | gets a page ready. The result is kept for 30 seconds | a promise that never fails |
| `back()` | goes back one page | |
| `reload()` | loads everything on this page again, and asks each `before` | |
| `ready()` | | a promise of the state, once nothing is loading |
| `block(when, ask?)` | keeps people here while `when()` is true, [see here](/docs/moving#unsaved-work) | a stop function |
| `listen(element)` | has ordinary links open their pages, [see here](/docs/moving#ordinary-links) | a stop function |
| `stop()` | stops following the Back button, and cancels what loads | |

`params` are asked for only when the path has some. In `search`, `undefined` and `null` are left out, and a list gives one entry for each of its values.

## `state`

A new object after each change. An old one never changes.

| | |
| --- | --- |
| `status` | `idle`, or `loading` while a move is under way |
| `location` | `pathname` without `base`, `search` with its `?`, `hash` with its `#`, and `href`, the whole address with `base` |
| `matches` | [what to show](#matches), outermost first |
| `params`, `search` | those of the page |
| `title` | the title of the innermost route that has one |
| `code` | `200`, `404` when the page is not there, `500` when a part of it failed |
| `redirected` | where the first page was sent by `redirect()`, or `undefined`. [For a server](/docs/server#what-to-answer) |
| `position` | the place of this page in the history of this visit, from 0 |
| `next` | the address that is on its way, while the old page still shows |
| `fresh` | `false` after Back, Forward and `reload()` |

### `matches`

| | |
| --- | --- |
| `path` | the whole path as in the routes: `/teas/:id` |
| `view` | what to show: the `view`, or that for `pending` or `error` |
| `status` | `ready`, `pending` or `error` |
| `data` | what `load` gave |
| `error` | what was thrown, when `status` is `error` |
| `errorView` | what to show when drawing `view` fails |
| `params`, `search` | those of this route and its parents |
| `route` | the route itself |

## Around the page

### `afterMove`

`afterMove(router, options?)` moves the focus and the scroll, sets the title, and tells screen readers, as [this guide](/docs/after-a-move) says. It gives a stop function. `RouterView` calls it for you.

| Option | Default |
| --- | --- |
| `focus` | `true` |
| `title` | `true` |
| `announce` | `true`, or a function of the state that gives the text |
| `scroll` | `true` |

### `pageData`

`pageData(router)` gives what the page has loaded, as text for a `<script type="application/json">`. Call it on the server, after `ready()`. It throws for [data that JSON does not keep](/docs/server#the-data).

### `show`

`show(router, element, { afterMove }?)` draws the page that is open into an element, [without a framework](/docs/plain-page). It gives a stop function. A view gets `PlainProps`: `data`, `params`, `search`, `outlet`, `error` and `retry`.

## Components

From every import but `/core`, with the same names.

### `Router`

`<Router>` makes a router from the `<Route>`s inside it, and draws the page that is open. It takes the [options of `createRouter`](#createrouter) without `routes`, and `afterMove`.

### `Route`

`<Route path="/teas/:id" view={Tea} />` is one route, inside `<Router>` or another `<Route>`. It takes the [options of `route()`](#route); what stands inside it are its `children`. [Routes as components](/docs/components)

### `RouterView`

`<RouterView router={router} />` draws the page that is open. Once, at the root of the app. `afterMove` takes the [options above](#aftermove), or `false`.

### `Outlet`

`<Outlet />` draws the route inside this one, in the view of its parent.

### `Link`

`<Link to="/teas/:id" params={{ id }}>` is a real `<a>`, and takes all that an `<a>` takes, without `href`.

| Prop | Type | Does |
| --- | --- | --- |
| `to` | a path of the routes | where it leads |
| `params`, `search`, `hash` | as in `go` | |
| `replace` | `boolean` | takes the place of this page in the history |
| `preload` | `boolean` | gets the page ready when someone points at the link or moves the focus to it |

On the page it leads to, it has `aria-current="page"`. There and on the pages below, it has `data-active`.

### `useRouter`

`useRouter()` gives the router of the `RouterView` around it. Its `state` is live.

### What a view gets

| Prop | For |
| --- | --- |
| `data`, `params`, `search` | every view |
| `error`, `retry` | an `error` view |

## Types

| Type | Is |
| --- | --- |
| `ViewProps<Path, Data, Search>` | the props of a view |
| `ErrorProps` | the props of an `error` view |
| `PlainProps<Data>` | what a view gets from [`show`](#show) |
| `Register` | an interface that you fill [once](/docs/pages#checked-paths), so that links know your routes |
| `Router<Table>`, `RouterState`, `Match`, `Location` | the router and what is in its `state` |
| `RouterOptions`, `RouteOptions`, `LazyOptions` | the options of `createRouter`, of `route`, and what a `lazy` file brings |
| `Context`, `LoadContext` | what `before` and `load` get |
| `ParamsOf<Path>` | the params in a path: `ParamsOf<'/teas/:id'>` is `{ id: string }` |
| `Params`, `SearchValue`, `To` | params without a path; what may stand in `search`; the options of `go` for a path |
| `Route`, `AnyRoute`, `RouteTable` | what `route()` gives, any route, and all paths of a router with their values |
| `History` | what `browser()`, `hash()` and `memory()` give. Write your own to keep addresses elsewhere |
| `Redirect`, `NotFound` | what `redirect()` and `notFound()` give |
| `AfterMoveOptions`, `LinkProps`, `RouterViewProps`, `RouterProps`, `RouteProps` | the options and props above |

`version` is the version of the package, as text.
