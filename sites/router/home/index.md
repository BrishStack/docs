---
home: true
---

# Links that cannot be wrong

A router whose paths TypeScript knows. For BrishStack, React, Preact, Vue, Solid, Svelte and Angular, or a page without any of them. Its core weighs 5.3 kB.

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

[Get started](/docs/start) [Use it with your framework](/docs/any-framework)

```tsx live=only height=490 from=browser.tsx
```

## The same app, in your framework

A menu and two pages. The tags have the same names in every framework, so what you learn once works in all of them. Only Angular writes them its own way: `<bs-route>`. You install one package, and your app loads only the part for your framework.

[Find your framework](/docs/any-framework)

```tsx live=only height=176 from=anywhere.tsx
```

```tsx tab=BrishStack check=no
import { Link, Outlet, Route, Router, type ViewProps } from '@brishstack/router';

// Around every page. The page that is open stands where <Outlet /> is.
const Layout = () => (
  <>
    <nav>
      <Link to="/">Home</Link>{' '}
      <Link to="/teas/:id" params={{ id: 'assam' }}>
        Assam
      </Link>
    </nav>
    <Outlet />
  </>
);
const Home = () => <h1>Tea, sorted</h1>;
const TeaPage = (props: ViewProps<'/teas/:id'>) => <h1>A cup of {props.params.id}</h1>;

export const App = () => (
  <Router>
    <Route path="/" view={Layout}>
      <Route path="/" view={Home} title="Home" />
      <Route path="/teas/:id" view={TeaPage} title="A tea" />
    </Route>
  </Router>
);
```

```tsx tab=React check=no
import { Link, Outlet, Route, Router, type ViewProps } from '@brishstack/router/react';

// Around every page. The page that is open stands where <Outlet /> is.
const Layout = () => (
  <>
    <nav>
      <Link to="/">Home</Link>{' '}
      <Link to="/teas/:id" params={{ id: 'assam' }}>
        Assam
      </Link>
    </nav>
    <Outlet />
  </>
);
const Home = () => <h1>Tea, sorted</h1>;
const TeaPage = ({ params }: ViewProps<'/teas/:id'>) => <h1>A cup of {params.id}</h1>;

export const App = () => (
  <Router>
    <Route path="/" view={Layout}>
      <Route path="/" view={Home} title="Home" />
      <Route path="/teas/:id" view={TeaPage} title="A tea" />
    </Route>
  </Router>
);
```

```tsx tab=Preact check=no
import { Link, Outlet, Route, Router, type ViewProps } from '@brishstack/router/preact';

// Around every page. The page that is open stands where <Outlet /> is.
const Layout = () => (
  <>
    <nav>
      <Link to="/">Home</Link>{' '}
      <Link to="/teas/:id" params={{ id: 'assam' }}>
        Assam
      </Link>
    </nav>
    <Outlet />
  </>
);
const Home = () => <h1>Tea, sorted</h1>;
const TeaPage = ({ params }: ViewProps<'/teas/:id'>) => <h1>A cup of {params.id}</h1>;

export const App = () => (
  <Router>
    <Route path="/" view={Layout}>
      <Route path="/" view={Home} title="Home" />
      <Route path="/teas/:id" view={TeaPage} title="A tea" />
    </Route>
  </Router>
);
```

```vue tab=Vue check=no
<script setup lang="ts">
import { Route, Router } from '@brishstack/router/vue';
import Home from './Home.vue';
import Layout from './Layout.vue';
import TeaPage from './TeaPage.vue';
</script>

<template>
  <Router>
    <Route path="/" :view="Layout">
      <Route path="/" :view="Home" title="Home" />
      <Route path="/teas/:id" :view="TeaPage" title="A tea" />
    </Route>
  </Router>
</template>
```

```tsx tab=Solid check=no
import { Link, Outlet, Route, Router, type ViewProps } from '@brishstack/router/solid';

// Around every page. The page that is open stands where <Outlet /> is.
const Layout = () => (
  <>
    <nav>
      <Link to="/">Home</Link>{' '}
      <Link to="/teas/:id" params={{ id: 'assam' }}>
        Assam
      </Link>
    </nav>
    <Outlet />
  </>
);
const Home = () => <h1>Tea, sorted</h1>;
const TeaPage = (props: ViewProps<'/teas/:id'>) => <h1>A cup of {props.params.id}</h1>;

export const App = () => (
  <Router>
    <Route path="/" view={Layout}>
      <Route path="/" view={Home} title="Home" />
      <Route path="/teas/:id" view={TeaPage} title="A tea" />
    </Route>
  </Router>
);
```

```svelte tab=Svelte check=no
<script lang="ts">
import { Route, Router } from '@brishstack/router/svelte';
import Home from './Home.svelte';
import Layout from './Layout.svelte';
import TeaPage from './TeaPage.svelte';
</script>

<Router>
  <Route path="/" view={Layout}>
    <Route path="/" view={Home} title="Home" />
    <Route path="/teas/:id" view={TeaPage} title="A tea" />
  </Route>
</Router>
```

```ts tab=Angular check=no
import { Component, input } from '@angular/core';
import { Link, Outlet, Route, Router } from '@brishstack/router/angular';

// Around every page. The page that is open stands where <bs-outlet /> is.
@Component({
  selector: 'app-layout',
  imports: [Link, Outlet],
  template: `
    <nav>
      <a bsLink="/">Home</a>
      <a bsLink="/teas/:id" [params]="{ id: 'assam' }">Assam</a>
    </nav>
    <bs-outlet />
  `,
})
export class Layout {}

@Component({ selector: 'app-home', template: '<h1>Tea, sorted</h1>' })
export class Home {}

@Component({ selector: 'app-tea', template: '<h1>A cup of {{ params().id }}</h1>' })
export class TeaPage {
  params = input.required<{ id: string }>();
}

@Component({
  selector: 'app-root',
  imports: [Route, Router],
  template: `
    <bs-router>
      <bs-route path="/" [view]="layout">
        <bs-route path="/" [view]="home" title="Home" />
        <bs-route path="/teas/:id" [view]="teaPage" title="A tea" />
      </bs-route>
    </bs-router>
  `,
})
export class App {
  layout = Layout;
  home = Home;
  teaPage = TeaPage;
}
```

```js tab="No framework"
import { createRouter, route, show } from '@brishstack/router/core';

const router = createRouter({
  routes: [
    route('/', { view: () => 'Tea, sorted', title: 'Home' }),
    route('/teas/:id', { view: ({ params }) => `A cup of ${params.id}`, title: 'A tea' }),
  ],
});

// Draws the page that is open. Ordinary links open their pages.
show(router, document.querySelector('main'));
```

## A wrong link is found while you type

Rename a route, and every link to it shows up as a mistake. Paths, their parts and the values after the `?` are all checked. There is no command to run, and no file that is made for you. These are the real messages.

[Checked paths](/docs/pages#checked-paths)

```tsx live=only height=306 from=links.tsx
```

## The data first, then the page

A route loads what it needs, and the old page stays until the new one is ready. Who clicks on something else stops the first request. When a page fails, the menu around it still works.

[Loading data](/docs/loading)

```ts
import { route } from '@brishstack/router';

route('/teas/:id', {
  load: ({ params, signal }) => getTea(params.id, { signal }),
  title: (tea) => tea.name,
  view: Tea,
  pending: Wait,
  error: Failed,
});
```

## It asks before a note is lost

One line keeps people on a page with unsaved work, also when they press Back. The question is yours, in your own look.

[Unsaved work](/docs/moving#unsaved-work)

```tsx live=only height=294 from=leave.tsx
```

## Everyone notices the new page

A full page load tells a screen reader what opened, moves the focus and goes to the top. A router must do that itself. This one does: focus, title, scroll, and the old place when you go back.

[After a move](/docs/after-a-move)

```ts
import { afterMove, createRouter, route } from '@brishstack/router/core';

const router = createRouter({
  routes: [route('/teas', { view: Teas, title: 'Teas' })],
});

afterMove(router); // in a BrishStack app this is done for you
```

## What it weighs, and what is missing

Minified and compressed, without the framework beside it. A test fails when one of them grows past its limit. Not there yet: routes made from the names of files, and pages that a server sends in parts.

[Every part of it](https://github.com/BrishStack/router#size)

| An app that uses | Loads |
| --- | ---: |
| The core | 5.3 kB |
| with focus, title and scroll | 6.5 kB |
| In BrishStack, with its components | 7.8 kB |
| In React, Vue or Solid | 7.9 to 8.2 kB |

## Goes with

The core needs none of these.

- [Draw the pages with signals](https://js.brishstack.com) `js`
- [Menus, tabs and breadcrumbs](https://ui.brishstack.com) `ui`

## Three routes, and you are moving

Write the routes, draw what is open, and put a link on the page. The first guide does it in five minutes.

[Get started](/docs/start) [See how it loads data](/docs/loading)
