# Every store function

All that `@brishstack/store` gives you. The [guide](/docs/store) shows how a whole app uses it.

## State

From `@brishstack/store`.

### `store`

`store(object)` gives `[state, setState]`. Read `state` like a plain object: each place that reads it follows only what it read. It cannot be written.

`setState` takes a part of the state, or a path and then a value:

```ts
import { store } from '@brishstack/store';

const [shop, setShop] = store({
  title: 'Teas',
  teas: [
    { name: 'Assam', sold: false },
    { name: 'Sylhet', sold: false },
  ],
});

setShop({ title: 'Our teas' });
setShop('teas', 0, 'sold', true);
setShop('teas', (teas) => [...teas, { name: 'Darjeeling', sold: false }]);
setShop('teas', (tea) => !tea.sold, 'sold', true); // every tea that is not sold
```

A step of the path is a key, a list of keys, or a function that picks items of a list. `undefined` as a value takes the key away. The store uses your object itself, it makes no copy.

### `produce`

`setState(produce((draft) => { … }))` lets you change the state as if it were a plain object.

```ts
import { produce, store } from '@brishstack/store';

const [shop, setShop] = store({ teas: [{ name: 'Assam', sold: false }] });

setShop(
  produce((draft) => {
    draft.teas[0]!.sold = true;
    draft.teas.push({ name: 'Sylhet', sold: false });
  }),
);
```

### `reconcile`

`setState('teas', reconcile(answer, { key, merge }?))` puts new data in, and changes only what differs. Items of a list are matched by `id`, or by the `key` that you name. What the new data does not have goes away, unless `merge` is `true`. Use it for the answer of a server.

### `unwrap`

`unwrap(state)` gives the plain object behind the state, to send or to save. Do not change it: nobody would be told.

## Actions

From `@brishstack/store/define`.

### `defineStore`

`defineStore(initial, (set, state) => actions, { derived, middleware }?)` gives an object with your actions, your derived values, `state` and `reset()`. Others change the state only through the actions.

```ts
import { defineStore } from '@brishstack/store/define';

export const basket = defineStore(
  { items: [] as string[] },
  (set) => ({
    add: (name: string) => set('items', (items) => [...items, name]),
  }),
  { derived: (state) => ({ count: () => state.items.length }) },
);

basket.add('Assam');
console.log(basket.count()); // writes 1
```

### `asyncAction`

`asyncAction(fn)` gives the same function with two accessors on it: `pending()` while a call runs, and `error()` when the last one failed.

### `createStoreScope`

`createStoreScope((seed) => store)` gives `provide(fn, seed)` and `use()`: a store for each request on a server, so that visitors do not share one.

## Saving

From `@brishstack/store/persist`.

### `persist`

`persist(state, setState, { key, storage })` loads what was saved, and saves every change. It gives `stop()` and `clear()`. The other options are `version`, `migrate`, `validate` and `onError`.

### `persisted`

`persisted({ key, storage })` is the same as middleware, for `defineStore`.

## Looking inside

From `@brishstack/store/devtools`.

### `devtools`

`devtools({ limit }?)` is middleware that keeps the last 100 actions, or `limit`. `history()` gives them, `jump(index)` goes back to one. It copies the whole state each time, so use it while you develop.

## Types

`SetStoreFunction` is the type of `setState`. `StorePatch`, `StoreValue`, `StoreKey`, `StoreAt` and `StorePathPart` are the types of what it takes. The others are named after their functions: `ReconcileOptions`, `DefinedStore`, `DefineOptions`, `Middleware`, `ActionCall`, `AsyncAction`, `StoreScope`, `PersistOptions`, `PersistStorage`, `Persisted`, `Devtools`, `DevtoolsEntry` and `DevtoolsOptions`.
