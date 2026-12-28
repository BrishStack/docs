# Your first routes

A route says which address shows what. Write a few, draw what is open, and link them.

## Install

> [!NOTE]
> The package is not on npm yet. Until its first release, these commands find nothing.

```sh tab=npm
npm install @brishstack/router
```

```sh tab=pnpm
pnpm add @brishstack/router
```

```sh tab=yarn
yarn add @brishstack/router
```

```sh tab=bun
bun add @brishstack/router
```

There are two ways in. Take the one for your app:

| Import | For |
| --- | --- |
| `@brishstack/router` | an app made with `@brishstack/js` |
| `@brishstack/router/core` | everything else: a plain page, a server, another framework |

This guide uses the first. For the second, go on with [a plain page, or any framework](/docs/any-framework) after the routes below.

## Write the routes

```tsx src/router.tsx
import { createRouter, Link, Outlet, route, type ViewProps } from '@brishstack/router';

const Shell = () => (
  <>
    <nav>
      <Link to="/">Home</Link> <Link to="/teas/:id" params={{ id: 'assam' }}>Assam</Link>
    </nav>
    <main>
      <Outlet />
    </main>
  </>
);
const Home = () => <h1>Tea, sorted</h1>;
const Tea = (props: ViewProps<'/teas/:id'>) => <h1>{props.params.id}</h1>;

export const router = createRouter({
  routes: [
    route('/', {
      view: Shell,
      children: [
        route('/', { view: Home, title: 'Home' }),
        route('/teas/:id', { view: Tea, title: 'A tea' }),
      ],
    }),
  ],
  notFound: { view: () => <h1>There is no such page</h1>, title: 'Not found' },
});

declare module '@brishstack/router' {
  interface Register {
    router: typeof router;
  }
}
```

- `Shell` holds the menu. The page that is open stands where its `Outlet` is.
- `:id` stands for any one part of the address. The page gets it as `params.id`.
- The last lines tell TypeScript about your routes. From now on a wrong path in a `Link` is a mistake.

## Draw them

```tsx src/main.tsx
import { RouterView } from '@brishstack/router';
import { render } from '@brishstack/web';
import { router } from './router.js';

render(() => <RouterView router={router} />, document.body);
```

Open the page and use the links. The address changes, Back works, and nothing loads again.

## One thing for the server

Someone may open `/teas/assam` directly. The server must then send the same page as for `/`. Vite does so while you work. Can your server only send files? Use [`hash()`](/docs/moving#kinds-of-address).

## Next

- [Routes and paths](/docs/routes): parts of an address, and values after the `?`
- [Loading data](/docs/loading): get the data before the page shows
- [Moving and addresses](/docs/moving): from your code, and unsaved work
