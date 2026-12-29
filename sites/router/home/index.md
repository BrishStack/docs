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

The core knows what is open, and tells you when that changes. You draw it. For BrishStack the components are ready. For React there is one file to copy, which our tests run. For others there is a guide.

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
import { router } from './router.js';

const main = document.querySelector('main')!;
const draw = () => {
  const page = router.state.matches.at(-1);
  main.replaceChildren(page ? (page.view as () => Node)() : '');
};

router.subscribe(draw);
router.listen(document); // ordinary links open their pages
draw();
```

```tsx tab=React check=no
import { createRoot } from 'react-dom/client';
import { RouterView } from './adapter.js'; // the file from the guide
import { router } from './router.js';

createRoot(document.getElementById('app')).render(
  <RouterView router={router} />,
);
```

## What it weighs, and what is missing

Minified and compressed, without the framework beside it. A test fails when one of them grows past its limit. Not there yet: ready packages for other frameworks, and routes made from the names of files.

[Every part of it](https://github.com/BrishStack/router#size)

| An app that uses | Loads |
| --- | ---: |
| The core | 5.3 kB |
| with focus, title and scroll | 6.5 kB |
| In BrishStack, with its components | 7.7 kB |

## Goes with

The core needs none of these.

- [Draw the pages with signals](https://js.brishstack.com) `js`
- [Menus, tabs and breadcrumbs](https://ui.brishstack.com) `ui`

## Three routes, and you are moving

Write the routes, draw what is open, and put a link on the page. The first guide does it in five minutes.

[Get started](/docs/start) [See how it loads data](/docs/loading)
