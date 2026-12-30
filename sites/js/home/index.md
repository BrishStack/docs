---
home: true
---

# Interfaces that update only what changed

Signals and components for the browser and the server. When a value changes, that one place on the page is written again, and nothing around it.

```sh tab=npm
npm install @brishstack/web
```

```sh tab=pnpm
pnpm add @brishstack/js @brishstack/signals @brishstack/web
```

```sh tab=yarn
yarn add @brishstack/js @brishstack/signals @brishstack/web
```

```sh tab=bun
bun add @brishstack/web
```

`@brishstack/web` brings `js` and `signals` along. You can also [install only one part](/docs/start#only-one-part).

[Get started](/docs/start) [Try the tutorial](/tutorial)

```tsx live=only height=500 from=board.tsx
```

## Write what you want to see

Call a signal where you need its value. That place stays right by itself. There are no lists of dependencies to keep, and a component runs once, not at every change.

[Signals and components](/docs)

```tsx tab=JSX
import { memo, signal } from '@brishstack/js';

export function Cups() {
  const [cups, setCups] = signal(1);
  const water = memo(() => cups() * 250);

  return (
    <button onClick={() => setCups(cups() + 1)}>
      {cups()} cups, {water()} ml
    </button>
  );
}
```

```ts tab="Without a build"
import { memo, signal } from '@brishstack/js';
import { html } from '@brishstack/web/html';

export function Cups() {
  const [cups, setCups] = signal(1);
  const water = memo(() => cups() * 250);

  return html`
    <button onClick=${() => setCups(cups() + 1)}>
      ${cups} cups, ${water} ml
    </button>
  `;
}
```

## Data that is still on its way

Say once what to show while a part of the page waits, and once what to show when it fails. A request that nobody needs any more is stopped. Try the last one.

[Async data](/docs/async)

```tsx live=only height=230 from=waiting.tsx
```

## One store for the whole app

Keep lists and objects as they are, and change them by their path. Only the readers of that one field hear of it. One more line saves it in the browser.

[The store](/docs/store)

```ts store.ts
import { store } from '@brishstack/store';
import { persist } from '@brishstack/store/persist';

export const [basket, setBasket] = store({
  teas: [{ name: 'Assam', bags: 2, gift: false }],
});

setBasket('teas', 0, 'bags', 3); // only this number
setBasket('teas', (tea) => tea.bags > 2, 'gift', true);

persist(basket, setBasket, {
  key: 'basket',
  storage: () => localStorage,
});
```

## The first page comes from your server

The same components make HTML in Node, Bun and Deno, and send it in parts while data is on its way. The browser then takes that page over, with what a reader has typed already.

[Server rendering](/docs/server)

```tsx tab=Server
import { renderToStream } from '@brishstack/web/server';
import { App } from './app.jsx';

export default {
  fetch: () =>
    new Response(
      renderToStream(() => <App />).pipeThrough(new TextEncoderStream()),
      { headers: { 'content-type': 'text/html; charset=utf-8' } },
    ),
};
```

```tsx tab=Browser
import { hydrate } from '@brishstack/web/hydrate';
import { App } from './app.jsx';

hydrate(() => <App />, document.getElementById('app')!);
```

## Measured, with the weak spot

The same small app in seven libraries: a table whose rows you add, change and remove. This is the script that a visitor loads for it, compressed. Shorter is better. The updates are close in most of them, and there Solid is a little faster than js.

[See all the numbers](/docs/compare)

| | The whole script |
| --- | ---: |
| **js** | 7.0 kB |
| Preact | 7.5 kB |
| Solid | 14.4 kB |
| Svelte | 15.3 kB |
| Vue | 25.0 kB |
| Angular | 37.9 kB |
| React | 67.8 kB |

## Goes with

js needs none of these. Each of them is ready for it.

- [Style it with classes](https://css.brishstack.com) `css`
- [Take finished components](https://ui.brishstack.com) `ui`
- [Move between pages](https://router.brishstack.com) `router`

## Ten kilobytes, and a page that stays right

That is all of js and the browser part together, compressed. You load only what you use of it.

[Get started](/docs/start) [Try it in the playground](https://docs.brishstack.com/playground)
