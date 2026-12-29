# Every function

All that `@brishstack/js` and `@brishstack/js/async` give you. The other packages have pages of their own: [drawing and building](reference-web.md) and [the store](reference-store.md).

The first five parts, up to the lists, are in `@brishstack/signals` too, for code without a page.

## Values

An accessor is a function that gives the value now: `count()`. Read inside a memo, an effect or JSX, it is remembered, and that place runs again when the value changes.

### `signal`

`signal(value, { equals }?)` gives `[read, write]`. Write a value, or a function that gets the old one.

```ts
import { signal } from '@brishstack/js';

const [count, setCount] = signal(1);
setCount(2);
setCount((old) => old + 1);
console.log(count()); // writes 3
```

A write of the same value (`Object.is`) tells nobody. `equals` takes a comparison of your own, or `false` to tell always. To keep a function in a signal, write `setView(() => view)`.

### `memo`

`memo(fn, { equals }?)` gives an accessor of what `fn` returns. It is worked out when it is first read, and again only when something it read has changed.

### `effect`

`effect(fn)` runs `fn`, and again when what it read changes. It gives a function that stops it. What `fn` returns is ignored: clean up with [`onCleanup`](#oncleanup). In a component it runs after the component is drawn.

### `renderEffect`

`renderEffect(fn)` is an effect that runs at once, and before the other effects. The renderer uses it. You rarely need it.

### `batch`

`batch(fn)` runs `fn`, and only then the effects of all it wrote. It gives what `fn` returns.

```ts
import { batch, effect, signal } from '@brishstack/js';

const [first, setFirst] = signal('Ada');
const [last, setLast] = signal('Byron');
effect(() => console.log(first(), last())); // writes "Ada Byron"

batch(() => {
  setFirst('Grace');
  setLast('Hopper');
}); // writes "Grace Hopper", once
```

### `untrack`

`untrack(fn)` runs `fn` and gives what it returns, without remembering what it read.

## Watching

### `watch`

`watch(source, (now, before) => …, { immediate }?)` calls back when `source` changes, not the first time. `source` is an accessor or a list of them. It gives a function that stops it.

```ts
import { signal, watch } from '@brishstack/js';

const [page, setPage] = signal(1);
const stop = watch(page, (now, before) => console.log(`from ${before} to ${now}`));
setPage(2); // writes "from 1 to 2"
stop();
```

### `on`

`on(source, fn, { defer }?)` makes a function for `memo` or `effect` that follows `source` only, whatever else `fn` reads. `fn` gets the value, the value before, and what it returned last time. `defer: true` leaves out the first run.

### `createSelector`

`createSelector(source, equals?)` gives a test, `isSelected(id)`. When the choice changes, only the old and the new one run again, not every row of a long list.

## Life of a component

What you make in a component belongs to it, and ends when it leaves the page.

### `onMount`

`onMount(fn)` runs `fn` once, when the component is on the page. A function that it returns runs when the component leaves. It does not run on a server.

### `onCleanup`

`onCleanup(fn)` runs `fn` before the effect or memo around it runs again, and when the component leaves.

```ts
import { effect, onCleanup, signal } from '@brishstack/js';

const [seconds] = signal(1);

effect(() => {
  const timer = setInterval(() => console.log('tick'), seconds() * 1000);
  onCleanup(() => clearInterval(timer));
});
```

### `catchError`

`catchError(fn, handler)` runs `fn`. The handler gets what it throws, and what the effects and memos made in it throw later. For a part of the page, take [`ErrorBoundary`](#errorboundary).

### `createRoot`

`createRoot((dispose) => …, { prefix }?)` is a place for effects and memos outside any component. They live until `dispose()`. `prefix` stands before the ids of `createUniqueId`.

### `getOwner`

`getOwner()` gives the component, effect or root that the code runs in, or `null`. Keep it for `runWithOwner`.

### `runWithOwner`

`runWithOwner(owner, fn)` runs `fn` as if it stood in `owner`. You need it after an `await` or in a timer, where the place is lost.

## Handing things down

### `createContext`

`createContext(value)` makes a value that every component below can read. `value` counts where nobody provides another.

### `useContext`

`useContext(Context)` reads the nearest one. Call it while the component is made, not in a click.

```tsx
import { createContext, useContext } from '@brishstack/js';

const Currency = createContext('EUR');
const Price = (props: { amount: number }) => (
  <b>
    {props.amount} {useContext(Currency)}
  </b>
);

export const App = () => (
  <Currency.Provider value="BDT">
    <Price amount={120} />
  </Currency.Provider>
);
```

### `createUniqueId`

`createUniqueId()` gives an id for `for` and `aria-` attributes, the same on the server and in the browser.

## Lists

In a page, use [`For`](#for) and [`Index`](#index). These two are what they are made of.

### `mapArray`

`mapArray(list, (item, index) => …, { key, fallback }?)` gives an accessor of the results, one for each item. A result is kept as long as its item, or its `key`, is in the list. `index` is an accessor.

### `indexArray`

`indexArray(list, (item, index) => …, { fallback }?)` keeps one result for each position. Here `item` is the accessor.

## Props

### `mergeProps`

`mergeProps(defaults, props)` gives one object that stays live. The last one that has a value counts, and `undefined` is no value. Use it for defaults.

### `splitProps`

`splitProps(props, ['label'])` gives `[picked, rest]`, both still live. Taking props apart with `{ label, ...rest }` reads them once.

```tsx
import { type Renderable, splitProps } from '@brishstack/js';

export function Save(props: { label: string; class?: string; children?: Renderable }) {
  const [own, rest] = splitProps(props, ['label']);
  return <button type="button" {...rest}>{own.label}</button>;
}
```

### `children`

`children(() => props.children)` gives an accessor of the children, made once, with lists and functions already worked out. `toArray()` on it gives a flat list. Use it when a component must look at its children, not only show them.

### `createComponent`

`createComponent(Component, props)` is what `<Component />` is compiled to. In `html` templates you may write it yourself.

## In the markup

### `Show`

`<Show when={…} fallback={…}>` shows its children while `when` is true. They are made again only when it turns. A child that is a function with one parameter gets the value, as an accessor: `{(user) => user().name}`.

### `Switch`

`<Switch fallback={…}>` shows the first `Match` in it whose `when` is true.

### `Match`

`<Match when={…}>` is one case of a `Switch`. Its children work as those of `Show`.

### `For`

`<For each={list()} fallback={…}>{(item, index) => …}</For>` draws one row for each item. A row moves with its item. `index` is an accessor. With `key={(item) => item.id}` a row belongs to the key, and keeps the item that it was made with.

### `Index`

`<Index each={list()} fallback={…}>{(item, index) => …}</Index>` draws one row for each position. `item` is the accessor. Take it for plain texts and numbers, and for fields in which someone types.

## Things that take time

From `@brishstack/js/async`. The [guide](/docs/async) shows them together.

### `resource`

`resource(fetcher)` or `resource(source, fetcher, { initialValue, key }?)` gives `[data, { refetch, mutate }]`. `data()` is the value. `data.loading`, `data.error` and `data.state` say how it goes. While `source` gives `false`, `null` or `undefined`, nothing is fetched.

### `Suspense`

`<Suspense fallback={…}>` shows the fallback while a resource that is read in it has no value yet.

### `ErrorBoundary`

`<ErrorBoundary fallback={(error, reset) => …}>` shows the fallback when something in it throws while it is drawn or updated. Errors in clicks and timers are not caught.

### `lazy`

`lazy(() => import('./settings.js'))` is a component whose code is loaded when it is first shown. `preload()` on it starts earlier.

## Types

| Type | For |
| --- | --- |
| `Component` | a component and its props: `Component<{ name: string }>` |
| `Renderable` | anything that can be shown, such as `children` |
| `Accessor`, `Setter`, `Signal` | the two functions of a signal, and both together |
| `Context`, `Owner` | what `createContext` and `getOwner` give |
| `SignalOptions`, `DepValues`, `MergeProps`, `SplitResult`, `BranchChildren`, `RenderNodes` | for functions of your own around those above |
| `Resource`, `ResourceActions`, `ResourceOptions`, `ResourceState`, `Fetcher`, `FetchInfo`, `ErrorFallback`, `LazyComponent` | the same, in `@brishstack/js/async` |
