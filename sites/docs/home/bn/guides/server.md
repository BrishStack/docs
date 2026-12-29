# সার্ভার থেকে পেজ পাঠানো

পেজ সার্ভারেই তৈরি হয়ে এলে কোনো script চলার আগেই সেটা দেখা যায়। সার্চ ইঞ্জিন পড়তে পারে, ডেটাও সঙ্গেই থাকে। এরপর ব্রাউজার বাকি কাজ বুঝে নেয়, কিছুই দুবার আনতে হয় না।

## আপনার কি আসলেই লাগবে?

| আপনার অ্যাপ | যা করবেন |
| --- | --- |
| সাইন-ইন করে ঢুকতে হয়, যেমন অফিসের ভেতরের কোনো টুল | শুধু ফাইল তুলে দিন, [অনলাইনে দিন](../learn/online.md) পেজের মতো। অনেক সহজ |
| মানুষ Google-এ খুঁজে পায়, যেমন দোকান বা ম্যাগাজিন | সার্ভার নিন |
| গাইড বা হ্যান্ডবুক | [press](https://press.brishstack.com), Markdown থেকেই তৈরি পেজ বানিয়ে দেয় |

> [!IMPORTANT]
> `js`, `router`, `icons` আর `css`-এর ক্লাস সার্ভারে render করা যায়। **কিন্তু `ui` আর `primitives`-এর component ব্রাউজারের জন্য বানানো।** সার্ভারে কোনোটা চলে, কোনোটা এরর দেয়। তাই [ওগুলো ব্রাউজারেই render করুন](#যেগুলোর-ব্রাউজার-লাগে)।

## প্রতি রিকোয়েস্টে নতুন router

Route দুই দিকেই এক। তবে প্রতিটা রিকোয়েস্টের জন্য আলাদা একটা router বানাতে হবে:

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
    notFound: { view: () => <p>এই নামে কোনো পেজ নেই।</p>, title: 'পাওয়া গেল না' },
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

একটা সার্ভার একই সময়ে অনেক মানুষের কাজ করে। `makeRouter`-এর বাইরে যা থাকবে, সেটা সবার জন্য একটাই। ওখানে যদি ইউজারের নাম রাখা একটা signal থাকে, একজনের পেজ আরেকজন দেখে ফেলবে।

```ts src/teas.ts
export type Tea = { id: string; name: string; price: number };

const teas: Tea[] = [
  { id: 'assam', name: 'আসাম', price: 140 },
  { id: 'darjeeling', name: 'দার্জিলিং', price: 180 },
];
/** আপাতত এটাই আপনার API। সার্ভার আর ব্রাউজার, দুই জায়গাতেই চলতে হবে। */
export const getTeas = async () => teas;
```

## সার্ভারে render করা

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

পেজ যা যা ডেটা এনেছে, সেটাই `pageData`। পেজের সঙ্গেই চলে যায়, তাই ব্রাউজারকে আবার চাইতে হয় না। তবে View Source করলে যে কেউ এটা পড়তে পারবে। তাই পেজে যা দেখাবেন, `load`-এ শুধু সেটুকুই আনুন।

## ব্রাউজারে বাকি কাজ

```tsx src/main.tsx
import { RouterView } from '@brishstack/router';
import { hydrate } from '@brishstack/web/hydrate';
import './app.css';
import { makeRouter } from './router.js';

const router = makeRouter({ data: document.querySelector('script#data')?.textContent ?? undefined });
await router.ready();
hydrate(() => <RouterView router={router} />, document.querySelector('#app')!);
```

`hydrate` পেজটা যেমন আছে তেমনই রাখে, শুধু সেটাকে চালু করে দেয়। Script আসার আগে কেউ কিছু লিখে ফেললেও সেটা থেকে যায়।

## পেজ আর সার্ভার

`draw` যা দেয়, পেজের তিন জায়গায় তা বসবে:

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
  // প্রোগ্রাম এখানে যা খুশি পাঠাতে পারে, যেমন `*` বা `http://host/path`।
  if (!request.url.startsWith('/')) return response.writeHead(400).end();

  // শুধু সাদামাটা নাম চলবে, ঠিকানায় `..` থাকলে কিছুই পাবে না।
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
    response.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' }).end('কিছু একটা গোলমাল হয়েছে।');
  }
}).listen(process.env.PORT ?? 3000, () => console.log('খুলুন http://localhost:3000'));
```

Vite দুটো জিনিস build করে: ব্রাউজারের ফাইল, আর সার্ভারের কোড।

```sh
npx vite build --outDir dist/client
npx vite build --ssr src/server.tsx --outDir dist/server
node server.js
```

`try`-টা রাখতেই হবে। Node-এ একটা এরর কেউ না ধরলে পুরো সার্ভার বন্ধ হয়ে যায়, সবার জন্যই।

অ্যাপ নিয়ে কাজ করার সময় শুধু `npx vite` চালানোই সহজ। ওতে সার্ভারের অংশটা নেই, তাই তখনকার মতো `hydrate`-এর বদলে `@brishstack/web`-এর `render` লিখুন। দুটোই একসঙ্গে চাইলে [দোকানের উদাহরণের সার্ভারটা](https://github.com/BrishStack/router/tree/main/examples/shop) দেখুন।

## যেগুলোর ব্রাউজার লাগে

`onMount` সার্ভারে চলে না। তাই এটার ভেতরে যা রাখবেন, শুধু ব্রাউজারেই render হবে:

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

লেখা, দাম আর লিংক আসবে সার্ভার থেকে, ফর্মটা তার একটু পরে। ওর জন্য জায়গা ফাঁকা রাখুন, যাতে পেজ লাফ না দেয়।

## আরও পড়ুন

- [কোন উত্তর পাঠাবেন, সাইন-ইন আর cache](https://router.brishstack.com/docs/server)
- [Router ছাড়া ডেটা, আর পেজ টুকরো টুকরো করে পাঠানো](https://js.brishstack.com/docs/server)
