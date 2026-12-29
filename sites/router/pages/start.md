# Start

From an empty folder to a site whose pages change without a reload. You need one package. It works with any framework, and with none, as here.

> [!NOTE]
> The packages are not on npm yet. Until the first release, build them yourself: [Start with a small app](https://docs.brishstack.com/start#get-the-packages) shows how for js and css, and the others go the same way. All else on this page stays the same.

## 1. Make a project

You need Node 22.12 or newer.

```sh
mkdir teas && cd teas
npm init -y
npm pkg set type=module
```

Do you have a project already? Go on with step 2.

## 2. Install

```sh tab=npm
npm install @brishstack/router
npm install --save-dev vite
```

```sh tab=pnpm
pnpm add @brishstack/router
pnpm add --save-dev vite
```

```sh tab=yarn
yarn add @brishstack/router
yarn add --dev vite
```

```sh tab=bun
bun add @brishstack/router
bun add --dev vite
```

`@brishstack/router` brings nothing else along. Vite shows the page while you work, and builds it. Your project has something of its own for that? Leave Vite out.

Is your app made with `@brishstack/js`? Install only `@brishstack/router`, and go to [the part for js](#with-brishstackjs).

## 3. Write the page

The links are ordinary ones. `main` is the place for what is open:

```html index.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Teas</title>
  </head>
  <body>
    <nav><a href="/">Home</a> <a href="/teas/assam">Assam</a></nav>
    <main></main>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

## 4. Write the routes

```js src/main.js
import { afterMove, createRouter, route } from '@brishstack/router/core';

const router = createRouter({
  routes: [
    route('/', { view: () => 'Welcome', title: 'Home' }),
    route('/teas/:id', { view: ({ params }) => `This is ${params.id}`, title: 'A tea' }),
  ],
  notFound: { view: () => 'There is no such page', title: 'Not found' },
});

/** The router says what is open. How to show it is up to you: here as a text. */
function draw({ matches }) {
  const page = matches.at(-1);
  if (page) document.querySelector('main').textContent = page.view(page);
}

afterMove(router); // title, focus and scroll
router.subscribe(draw); // after each change
draw(router.state); // now
router.listen(document); // the links open their pages here
```

`:id` stands for any word: `/teas/assam` and `/teas/sencha` are the same page with another name.

## 5. Run it

```sh
npx vite
```

Open the address it prints, and press the links. The address changes, Back works, and the page is not loaded again.

`npx vite build` writes the finished site to `dist`. Your server must send `index.html` for each address: [why, and what to do](index.md#one-thing-for-the-server).

[Any framework](/docs/any-framework) goes on from here, with whole pages in place of a text.

## With `@brishstack/js`

In an app made with js, a view is a component, and the router draws it for you. You install nothing more than `@brishstack/router`:

```tsx src/router.tsx
import { createRouter, Link, Outlet, route, type ViewProps } from '@brishstack/router';

const Shell = () => (
  <>
    <nav>
      <Link to="/">Home</Link> <Link to="/teas/:id" params={{ id: 'assam' }}>Assam</Link>
    </nav>
    <Outlet />
  </>
);

export const router = createRouter({
  routes: [
    route('/', {
      view: Shell,
      children: [
        route('/', { view: () => <h1>Welcome</h1>, title: 'Home' }),
        route('/teas/:id', { view: (props: ViewProps<'/teas/:id'>) => <h1>This is {props.params.id}</h1>, title: 'A tea' }),
      ],
    }),
  ],
  notFound: { view: () => <h1>There is no such page</h1>, title: 'Not found' },
});
```

```tsx src/main.tsx
import { RouterView } from '@brishstack/router';
import { render } from '@brishstack/web';
import { router } from './router.js';

render(() => <RouterView router={router} />, document.querySelector('main')!);
```

No app yet? [Make one](https://js.brishstack.com/docs/start), and come back.

## Add what you need

Each is a package of its own, and nothing of it is in your app until you install it.

| You want | Install | Guide |
| --- | --- | --- |
| a page that changes by itself, made of components | `npm install @brishstack/web` | [js](https://js.brishstack.com/docs/start) |
| styles by classes, such as `flex` and `p-4` | `npm install @brishstack/css` | [css](https://css.brishstack.com/docs/start) |
| finished components: dialogs, menus, tables | `npm install @brishstack/ui` | [ui](https://ui.brishstack.com/docs/start) |
| icons | `npm install @brishstack/icons` | [icons](https://icons.brishstack.com/docs/start) |
| data with levels in one place, also saved in the browser | `npm install @brishstack/store` | [the store](https://js.brishstack.com/docs/store) |
| mistakes shown in your editor | `npm install --save-dev typescript` | [types](https://js.brishstack.com/docs/start#types-in-your-editor) |

Do you use pnpm, Yarn or Bun? The Start page of each package has its command.

## Next

- [Your first routes](index.md): what each part does, and how your editor finds a wrong link
- [Routes and paths](/docs/routes)
- [Loading data](/docs/loading) before a page shows
