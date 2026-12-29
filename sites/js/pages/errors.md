# What a message means

Every error and warning of js, in its own words, with the reason and what to do. Search the page for a few words of yours. What changes from case to case, such as a name, stands here as `…` or as an example.

## Signals

### `Maximum update depth exceeded`

An effect writes what it reads. So it runs again, and again. After too many rounds it is stopped.

Work the value out with a `memo` in place of the effect. If the effect must write, read the old value with a function, which is not followed:

```ts
import { effect, signal } from '@brishstack/js';

const [page] = signal(1);
const [visits, setVisits] = signal(0);

effect(() => {
  page(); // run when the page changes
  setVisits((old) => old + 1); // not setVisits(visits() + 1)
});
console.log(visits()); // writes 1
```

### `A memo keeps invalidating itself`

The same, in a memo: it writes a signal that it reads, and the value is another one each time. It is stopped after 100 runs. A memo should only work out its value and return it. Write signals in the click or the effect that causes the change.

### `Cycle detected`

A memo reads itself, often by way of a second memo: the total needs the discount, and the discount needs the total. Take the part that both need into a memo or a signal of its own.

### `two copies are loaded`

The whole message is `@brishstack/signals: two copies are loaded (versions … and …). Two copies break reactivity: signals from one are not tracked by the other. Install a single copy of @brishstack/signals.`

Run `npm ls @brishstack/signals` to see who brings the second one. Bring all packages to versions that fit, then run `npm dedupe`. If one copy comes from a linked folder, Vite needs `resolve: { dedupe: ['@brishstack/signals'] }`.

## Components

### `JSX was not compiled: add @brishstack/compiler to the build.`

Your tool turned JSX into calls to `jsx()`, as it does for React. Add [the plugin](/docs/compiler#setting-up) of the compiler. In `tsconfig.json`, set `"jsx": "preserve"`, so that TypeScript leaves JSX alone.

### `<Show> got a function; pass its value`

A warning, also for `<Match>`, `<For>` and the others that take a value. You wrote `when={open}`, and a function is always true. Write `when={open()}`. In `html` templates, write `Show(live({ when: open }, …))`.

### `lazy() needs a module with a default export that is a component`

The file that `lazy` loads has no `export default`, or it is no component. Add it, or name the export that you want:

```ts check=no
const Settings = lazy(() => import('./settings.js').then((all) => ({ default: all.Settings })));
```

### `<Portal> needs document.body: render later, or pass mount.`

The script ran before the browser reached `<body>`. Load it with `type="module"`, or put it at the end of the page.

### `<Dynamic> does not create <script> elements.`

A warning. A tag name may come from data, and then a script could too. Nothing is drawn. Load scripts with `import()`.

## The compiler

These stop the build. The message names the file and shows the line.

### `The HTML parser would rearrange this markup, so it cannot be a template`

The message shows the markup and goes on: `Put table rows in <tbody>, and do not nest block elements in <p> or <a> in <a>.` A browser moves or closes such elements by itself, and then the places of your values are gone.

| Not this | This |
| --- | --- |
| `<table><tr>…</tr></table>` | `<table><tbody><tr>…</tr></tbody></table>` |
| `<p><div>…</div></p>` | `<div><div>…</div></div>` |
| `<a href="/"><a href="/b">…</a></a>` | two links side by side |

### `onClick needs a function: a string handler is never compiled`

Also for every other name that starts with `on`. Write `onClick={() => save()}`, not `onClick="save()"`.

### `` `await` and `yield` inside JSX are not supported: use them before it ``

A component runs at once and does not wait. Load the value with a [`resource`](reference.md#resource) and show it under a `Suspense`.

### `Spread children ({...x}) are not supported`

Write `{list}`. A list can stand there as it is. For rows, use [`For`](reference.md#for).

### `title={} has no value`

The braces are empty. Mostly you see the words of the parser in its place: `JSX attributes must only be assigned a non-empty expression.` Put a value in, or take the attribute out.

### `CommonJS sources are not supported`

`bsc` writes modules only. Rename the `.cjs` or `.cts` file, and use `import` and `export` in it.

## Templates with `html`

### `` html: a ${…} cannot be in … ``

After `cannot be in` stands the place: `a tag name`, `an attribute name`, `a comment`, or the name of an element such as `<script>`. The end, `(after "…")`, shows the text before it. A value can stand between tags, and as the value of an attribute.

| Not this | This |
| --- | --- |
| `` html`<${tag}>…</${tag}>` `` | `Dynamic({ component: tag, children: … })` |
| `` html`<input ${name}>` `` | `` html`<input disabled=${isOff}>` ``, or `` html`<input ...=${props}>` `` for many |
| `` html`<style>${rules}</style>` `` | `` html`<p style=${rules}>` `` |

### `` html: a ${…} is where the HTML parser drops it or reads it as text ``

It goes on: `(inside <xmp>, <iframe>, <noscript>, a nested <template> or a misplaced tag)`, and shows your template. Mostly a table has rows without `<tbody>`, or a tag is not closed.

### `html must be called as a tagged template`

You wrote `` html(`…`) `` with brackets. Leave them out. It also comes when TypeScript compiles for ES5: set `"target"` to `ES2022`. Text from a user can never become a template, and this check is the reason.

### `html: invalid escape sequence in the template (such as \u or \01)`

A backslash in a template starts a special letter. Write two of them, `\\u`, to show one.

## The store

### `A store is read-only: change it with its setter`

You wrote `state.name = 'Mei'`. Write `setState('name', 'Mei')`, or change a draft with [`produce`](reference-store.md#produce).

### `Cannot set store path: "address" is undefined`

It can also say `null`, `string`, or `not a plain object or array`. The path goes on below something that is no object. Set the object itself first: `setState('address', { city: 'Sylhet' })`. The store does not go into a `Date`, a `Map` or a class of your own: replace them whole.

### `Cannot set store path: a key must be a string, number or symbol`

A step of the path is an object, or something else that is no key. Often a whole item was given where its position belongs.

### `A store path filter applies to arrays only`

A function in the middle of a path picks items of a list, and there is no list at that place. To work a value out from the old one, the function must come last.

### `A store patch must be a plain object or array`

`setState(5)` cannot be merged into an object. To set one value, name its key: `setState('count', 5)`.

### `store() needs a plain object or array`

For a single text or number, take a `signal`. For a `Map` or a class, keep it in a signal, or make a plain object of it.

### `store() cannot wrap a frozen object: pass a copy`

The store writes into the object that you give it. Pass `{ ...object }`, or `structuredClone(object)` when it is frozen all the way down.

### `A built-in prototype cannot be stored in a store`

The value is `Object.prototype` or one like it. That is hardly ever meant. Look at where the data comes from.

### `produce(fn) is passed to setState: it cannot write through a store proxy or draft`

And the same with `reconcile(value) is passed to setState: it cannot write through a store proxy or draft`. Write `setState(produce(fn))`, not `produce(fn)(state)`.

### `produce needs a plain object or array that is not frozen`

The path before `produce` leads to a text, a number, `null`, or a frozen object. Set that value directly.

### `A produce draft does not support …: assign or delete properties instead`

In place of `…` stands `defineProperty`, `setPrototypeOf`, or `freezing, sealing or preventExtensions`. A draft is for `draft.a = 1`, `delete draft.a` and the methods of lists.

### `defineStore: the name "state" is already taken`

An action and a derived value have the same name, or one of them is called `state` or `reset`, which every store has. Choose another name.

### `use() needs a surrounding provide()`

`use()` of a [store scope](reference-store.md#createstorescope) ran outside `provide`, or after an `await` in it. Call it first, and keep what it gives.

## Saving and looking back

### `persist could not load`

Also `persist could not save` and `persist could not clear`. A warning: the app goes on, without the saved state. After it stands the reason:

- **`"todos" does not hold saved state`**: another program, or an older one of yours, uses the same key. Choose another.
- **`"todos" was saved by version 1, not 2`**: give `migrate`, which makes the new shape from the old one. Without it the app starts afresh.
- **`"todos" holds data of the wrong shape`**: your `validate` said no, or a list was saved where the state has an object.
- **`This storage has no removeItem`**: `clear()` needs it. Add it to your storage.
- **A message of the browser**, such as one about a quota: the storage is full or blocked.

To handle them yourself, pass `onError`.

### `persisted() saves one store: make another for this one`

You gave the same `persisted(…)` to two stores. Call it once for each, with a key of its own.

### `devtools() logs one store: make another for this one`

The same: call `devtools()` once for each store.

### `devtools keeps at least one entry`

`limit` must be 1 or more.

### `devtools has no entry 9`

`jump` got a number that is not in `history()`. Old entries go when `limit` is reached, so look the number up again.
