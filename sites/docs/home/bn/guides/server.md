# Server rendering (SSR)

HTML server-এই render হলে JavaScript load হওয়ার আগেই page দেখা যায়। SEO ভালো হয়, data-ও সঙ্গেই আসে। এরপর browser hydrate করে, কোনো data দুবার fetch করতে হয় না।

## SSR কি আপনার লাগবে?

| আপনার app | যা করবেন |
| --- | --- |
| Login-এর পেছনে, যেমন internal tool বা dashboard | Static file-ই যথেষ্ট, [Deploy](../learn/online.md) guide-এর মতো। অনেক সহজ |
| SEO দরকার, যেমন online shop বা magazine | SSR |
| Guide বা handbook | [press](https://press.brishstack.com), Markdown থেকেই static page generate করে |

> [!IMPORTANT]
> `js`, `router`, `icons` আর `css`-এর class server-এ render করা যায়। **কিন্তু `ui` আর `primitives`-এর component browser-এর জন্য বানানো।** Server-এ কোনোটা চলে, কোনোটা error দেয়। তাই [ওগুলো browser-এই render করুন](#client-only-component)।

## প্রতি request-এ নতুন router

Route config server আর client-এ একই। তবে প্রতিটা request-এর জন্য আলাদা একটা router বানাতে হবে:

```tsx src/router.tsx
import { For } from '@brishstack/js';
import { createRouter, type History, Link, notFound, Outlet, route } from '@brishstack/router';
import { getTeas, type Tea } from './teas.js';

const Shop = () => (
  <main class="mx-auto grid max-w-lg gap-4 p-6">
    <Link to="/">সব চা</Link>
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
    <p>৳{props.data.price}</p>
  </>
);

export const makeRouter = (options: { history?: History; data?: string } = {}) =>
  createRouter({
    ...options,
    notFound: { view: () => <p>এই নামে কোনো page নেই।</p>, title: '404' },
    routes: [
      route('/', {
        view: Shop,
        children: [
          route('/', { view: List, load: () => getTeas(), title: 'চা' }),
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

একটা server একই সময়ে অনেক মানুষের কাজ করে। `makeRouter`-এর বাইরে যা থাকবে, সেটা সব request-এর মধ্যে shared। ওখানে user-এর data রাখলে একজনের page আরেকজন দেখে ফেলবে।

```ts src/teas.ts
export type Tea = { id: string; name: string; price: number };

const teas: Tea[] = [
  { id: 'assam', name: 'আসাম', price: 140 },
  { id: 'darjeeling', name: 'দার্জিলিং', price: 180 },
];
/** আপাতত এটাই আপনার API। Server আর browser, দুই জায়গাতেই চলতে হবে। */
export const getTeas = async () => teas;
```

## Server-এ render করা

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
      title: escapeHtml(title ?? 'চায়ের দোকান'),
      app: renderToString(() => <RouterView router={router} />),
      data: `<script type="application/json" id="data">${pageData(router)}</script>`,
    };
  } finally {
    router.stop();
  }
}
```

Page যে data load করেছে, সেটাই `pageData`। Page-এর সঙ্গেই চলে যায়, তাই browser-কে আবার fetch করতে হয় না। তবে View Source করলে যে কেউ এটা পড়তে পারবে। তাই page-এ যা দেখাবেন, `load`-এ শুধু সেটুকুই আনুন।

## Browser-এ hydrate করা

```tsx src/main.tsx
import { RouterView } from '@brishstack/router';
import { hydrate } from '@brishstack/web/hydrate';
import './app.css';
import { makeRouter } from './router.js';

const router = makeRouter({ data: document.querySelector('script#data')?.textContent ?? undefined });
await router.ready();
hydrate(() => <RouterView router={router} />, document.querySelector('#app')!);
```

`hydrate` server-এর HTML রেখে দেয়, শুধু সেটাকে interactive করে। Script আসার আগে কেউ কিছু লিখে ফেললেও সেটা থেকে যায়।

## HTML template আর server

`draw` যা দেয়, page-এর তিন জায়গায় তা বসবে:

```html index.html
<!doctype html>
<html lang="bn">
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
  // Client এখানে যা খুশি পাঠাতে পারে, যেমন `*` বা `http://host/path`।
  if (!request.url.startsWith('/')) return response.writeHead(400).end();

  // শুধু সাদামাটা নাম চলবে, URL-এ `..` থাকলে কিছুই পাবে না।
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
    response.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' }).end('Server error');
  }
}).listen(process.env.PORT ?? 3000, () => console.log('খুলুন http://localhost:3000'));
```

Vite দুটো build করে: একটা client-এর, একটা server-এর।

```sh
npx vite build --outDir dist/client
npx vite build --ssr src/server.tsx --outDir dist/server
node server.js
```

`try`-টা রাখতেই হবে। Node-এ একটা error catch না হলে পুরো server crash করে।

App নিয়ে কাজ করার সময় শুধু `npx vite` চালানোই সহজ। ওতে server-এর অংশটা নেই, তাই তখনকার মতো `hydrate`-এর বদলে `@brishstack/web`-এর `render` লিখুন। দুটোই একসঙ্গে চাইলে [দোকানের উদাহরণের server-টা](https://github.com/BrishStack/router/tree/main/examples/shop) দেখুন।

## Client-only component

`onMount` server-এ চলে না। তাই এটার ভেতরে যা রাখবেন, শুধু browser-এই render হবে:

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
  <OrderForm send={send} />
</InBrowser>
```

Text, দাম আর link আসবে server থেকে, form-টা তার একটু পরে। ওর জন্য জায়গা reserve করে রাখুন, যাতে layout shift না হয়।

## আরও পড়ুন

- [Status code, auth আর cache](https://router.brishstack.com/docs/server)
- [Router ছাড়া data, আর streaming SSR](https://js.brishstack.com/docs/server)
