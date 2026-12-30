# Draw pages on a server

A page that is drawn on a server shows before any script has run. Search engines can read it, and it has its data already. Then the browser takes over, without loading anything twice.

## Do you need it?

| Your app | Take |
| --- | --- |
| has a sign-in in front, such as an office tool | files only, as in [Put it online](../learn/online.md). It is much simpler |
| is found by search engines, such as a shop or a magazine | a server |
| is a guide or a handbook | [press](https://press.brishstack.com), which makes finished pages from Markdown |

> [!NOTE]
> Everything of BrishStack can be drawn on a server: `js`, `router`, `icons`, `ui`, `primitives` and the classes of `css`. Dialogs, menus and lists that open follow in the browser. [What looks different until then](https://ui.brishstack.com/docs/server#before-the-script-runs).

## One router for each request

The routes are the same on both sides. But each request makes a router of its own:

```tsx src/router.tsx
import { For } from '@brishstack/js';
import { createRouter, type History, Link, notFound, Outlet, route } from '@brishstack/router';
import { getTeas, type Tea } from './teas.js';

const Shop = () => (
  <main class="mx-auto grid max-w-lg gap-4 p-6">
    <Link to="/">All teas</Link>
    <Outlet />
  </main>
);

const List = (props: { data: Tea[] }) => (
  <ul>
    <For each={props.data}>
      {(tea) => (
        <li>
          <Link to="/teas/:id" params={{ id: tea.id }}>
            {tea.name}
          </Link>
        </li>
      )}
    </For>
  </ul>
);

const One = (props: { data: Tea }) => (
  <>
    <h1 class="text-2xl font-semibold">{props.data.name}</h1>
    <p>€{props.data.price}</p>
  </>
);

export const makeRouter = (options: { history?: History; data?: string } = {}) =>
  createRouter({
    ...options,
    notFound: { view: () => <p>There is no such page.</p>, title: 'Not found' },
    routes: [
      route('/', {
        view: Shop,
        children: [
          route('/', { view: List, load: () => getTeas(), title: 'Teas' }),
          route('/teas/:id', {
            view: One,
            load: async ({ params }) => {
              const tea = (await getTeas()).find(({ id }) => id === params.id);
              if (!tea) throw notFound();
              return tea;
            },
            title: (tea) => tea.name,
          }),
        ],
      }),
    ],
  });
```

A server answers many people at the same time. Whatever stands outside of `makeRouter`, such as a signal with the name of the person, is shared by all of them, and shows one person the page of another.

```ts src/teas.ts
export type Tea = { id: string; name: string; price: number };

const teas: Tea[] = [
  { id: 'assam', name: 'Assam', price: 14 },
  { id: 'darjeeling', name: 'Darjeeling', price: 18 },
];
/** In place of your API. It must work on the server and in the browser. */
export const getTeas = async () => teas;
```

## Draw it on the server

```tsx src/server.tsx
import { memory, pageData, RouterView } from '@brishstack/router';
import { escapeHtml, renderToString } from '@brishstack/web/server';
import { makeRouter } from './router.js';

export async function draw(address: string) {
  const router = makeRouter({ history: memory(address) });
  try {
    const { code, redirected, title } = await router.ready();
    if (redirected !== undefined) return { code: 302, location: redirected };
    return {
      code,
      title: escapeHtml(title ?? 'Tea shop'),
      app: renderToString(() => <RouterView router={router} />),
      data: `<script type="application/json" id="data">${pageData(router)}</script>`,
    };
  } finally {
    router.stop();
  }
}
```

`pageData` is what the page has loaded. It goes along with the page, so that the browser does not ask for it again. Everybody can read it in the source: load only what the page shows.

## Go on in the browser

```tsx src/main.tsx
import { RouterView } from '@brishstack/router';
import { hydrate } from '@brishstack/web/hydrate';
import './app.css';
import { makeRouter } from './router.js';

const router = makeRouter({ data: document.querySelector('script#data')?.textContent ?? undefined });
await router.ready();
hydrate(() => <RouterView router={router} />, document.querySelector('#app')!);
```

`hydrate` keeps the page as it is and makes it work. What someone typed before the script came stays.

## The page and the server

Three places in the page wait for what `draw` gives:

```html index.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title><!--title--></title>
  </head>
  <body>
    <div id="app"><!--app--></div>
    <!--data-->
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

```js server.js check=no
import { createReadStream, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { draw } from './dist/server/server.js';

const template = readFileSync('dist/client/index.html', 'utf8');
const types = { js: 'text/javascript', css: 'text/css' };

createServer(async (request, response) => {
  // Programs can send anything here, such as `*` or `http://host/path`.
  if (!request.url.startsWith('/')) return response.writeHead(400).end();

  // Only plain names: an address with `..` in it finds nothing.
  const [, file, type] = /^\/assets\/([\w-]+\.(js|css))$/.exec(request.url) ?? [];
  if (file)
    return createReadStream(`dist/client/assets/${file}`)
      .on('open', () => response.writeHead(200, { 'content-type': types[type] }))
      .on('error', () => response.writeHead(404).end())
      .pipe(response);

  try {
    const page = await draw(request.url);
    if (page.location) return response.writeHead(302, { location: page.location }).end();
    response.writeHead(page.code, { 'content-type': 'text/html; charset=utf-8' });
    response.end(template.replace(/<!--(title|app|data)-->/g, (_, name) => page[name]));
  } catch (error) {
    console.error(error);
    response.writeHead(500, { 'content-type': 'text/plain' }).end('Something went wrong.');
  }
}).listen(process.env.PORT ?? 3000, () => console.log('Open http://localhost:3000'));
```

Vite builds two things: the files for the browser, and the code for the server.

```sh
npx vite build --outDir dist/client
npx vite build --ssr src/server.tsx --outDir dist/server
node server.js
```

This server sends files as they are. Before people use it, let something make them smaller on the way, such as nginx in front with `gzip on`. The scripts and styles of a page then take about a quarter. The [shop among the examples](../examples.md#the-shop) does it by itself.

Keep the `try`. In Node, one error that nobody catches ends the server for all people.

While you work on the app, plain `npx vite` is easier. It has no server part: write `render` from `@brishstack/web` in place of `hydrate` for that time, or use the [server of the shop example](https://github.com/BrishStack/router/tree/main/examples/shop), which does both.

## Parts that need the browser

Some code from others uses the page at once, such as a map or a chart. `onMount` does not run on a server, so this draws what is inside it in the browser only:

```tsx src/in-browser.tsx
import { onMount, type Renderable, Show, signal } from '@brishstack/js';

export function InBrowser(props: { children: Renderable }) {
  const [here, setHere] = signal(false);
  onMount(() => {
    setHere(true);
  });
  return <Show when={here()}>{props.children}</Show>;
}
```

```tsx
<InBrowser>
  <Map place="Dhaka" />
</InBrowser>
```

Text, prices and links come from the server, and the map a moment later. Leave room for it, so that nothing jumps.

## More

- [What to answer, sign-in and caches](https://router.brishstack.com/docs/server)
- [Data without a router, and sending a page in pieces](https://js.brishstack.com/docs/server)
