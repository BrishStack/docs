---
home: true
---

# Links that cannot be wrong

A router whose paths TypeScript knows. Its core works with any framework, or with none, and weighs 5.3 kB.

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

## Your framework, or none

The core knows what is open, and tells you when that changes. You draw it. The components for BrishStack, React, Vue, Solid and Svelte are ready, with the same names everywhere. Without a framework, one line draws the page.

[A plain page, or any framework](/docs/any-framework)

```tsx tab=BrishStack
import { Link, RouterView } from '@brishstack/router';
import { render } from '@brishstack/web';
import { router } from './router.js';

render(() => <RouterView router={router} />, document.body);

export const ToAssam = () => (
  <Link to="/teas/:id" params={{ id: 'assam' }}>Assam</Link>
);
```

```ts tab="Plain page"
import { show } from '@brishstack/router/core';
import { router } from './router.js';

// Draws what is open, and ordinary links open their pages.
show(router, document.querySelector('main')!);
```

```tsx tab=React check=no
import { Route, Router } from '@brishstack/router/react';
import { createRoot } from 'react-dom/client';
import { Home, Shell, Tea } from './pages';

createRoot(document.getElementById('app')).render(
  <Router>
    <Route path="/" view={Shell}>
      <Route path="/" view={Home} />
      <Route path="/teas/:id" view={Tea} />
    </Route>
  </Router>,
);
```

```vue tab=Vue check=no
<template>
  <Router>
    <Route path="/" :view="Shell">
      <Route path="/" :view="Home" />
      <Route path="/teas/:id" :view="Tea" />
    </Route>
  </Router>
</template>
```

```tsx tab=Solid check=no
import { Route, Router } from '@brishstack/router/solid';
import { render } from '@solidjs/web';
import { Home, Shell, Tea } from './pages';

render(() => (
  <Router>
    <Route path="/" view={Shell}>
      <Route path="/" view={Home} />
      <Route path="/teas/:id" view={Tea} />
    </Route>
  </Router>
), document.body);
```

```svelte tab=Svelte check=no
<Router>
  <Route path="/" view={Shell}>
    <Route path="/" view={Home} />
    <Route path="/teas/:id" view={Tea} />
  </Route>
</Router>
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
