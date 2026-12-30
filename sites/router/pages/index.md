# Your first routes

A route says which address shows what. Write a few, draw what is open, and link them.

Nothing is installed yet? [Start](start.md) goes from an empty folder to a page that runs.
Take the import for your app:

| Import | For |
| --- | --- |
| `@brishstack/router` | an app made with `@brishstack/js` |
| `@brishstack/router/react`, `/preact`, `/vue`, `/solid`, `/svelte`, `/angular` | an app in [React](/docs/react), [Preact](/docs/preact), [Vue](/docs/vue), [Solid](/docs/solid), [Svelte](/docs/svelte) or [Angular](/docs/angular) |
| `@brishstack/router/core` | everything else: a plain page, a server, another framework |

This guide uses the first. The routes are the same in all of them. For a page without a framework, go on with [a page without a framework](/docs/plain-page) after the routes below.

Would you rather write tags, such as `<Route path="/" view={Home} />`? [Routes as components](/docs/components) shows the same app that way.

## Write the routes

```tsx src/router.tsx
import { createRouter, Link, Outlet, route, type ViewProps } from '@brishstack/router';

const Layout = () => (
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
      view: Layout,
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

- `Layout` holds the menu. The page that is open stands where its `Outlet` is.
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

This is the same app, running here:

```tsx live height=250
import { createRouter, Link, memory, Outlet, RouterView, route, useRouter, type ViewProps } from '@brishstack/router';

const Layout = () => (
  <div class="grid w-full max-w-md gap-4">
    <nav class="flex gap-4 underline">
      <Link to="/">Home</Link>
      <Link to="/teas/:id" params={{ id: 'assam' }}>Assam</Link>
      <Link to="/teas/:id" params={{ id: 'sencha' }}>Sencha</Link>
    </nav>
    <main class="card p-4">
      <Outlet />
    </main>
    <p class="font-mono text-sm text-quiet">{useRouter().state.location.href}</p>
  </div>
);
const Home = () => <p class="text-xl font-semibold">Tea, sorted</p>;
const Tea = (props: ViewProps<'/teas/:id'>) => <p class="text-xl font-semibold">{props.params.id}</p>;

const router = createRouter({
  history: memory('/'), // the address stays in memory: this page has its own
  routes: [
    route('/', {
      view: Layout,
      children: [route('/', { view: Home }), route('/teas/:id', { view: Tea })],
    }),
  ],
});

export default () => <RouterView router={router} afterMove={false} />;
```

In your app, leave out `history` and `afterMove`: they are there so that the example leaves the address and the focus of this page alone.

## One thing for the server

Someone may open `/teas/assam` directly. The server must then send the same page as for `/`. Vite does so while you work. Can your server only send files? Use [`hash()`](/docs/moving#kinds-of-address).

## Next

- [Routes and paths](/docs/routes): parts of an address, and values after the `?`
- [Loading data](/docs/loading): get the data before the page shows
- [Sign-in and rights](/docs/sign-in): pages that only some may open
- [Recipes](/docs/recipes): filters, page numbers, tabs and more, ready to copy
- [Moving and addresses](/docs/moving): from your code, and unsaved work
