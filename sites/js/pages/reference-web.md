# Drawing and building

All that `@brishstack/web` and `@brishstack/compiler` give you. An app needs only a few of them: `render`, sometimes `Portal` and `Dynamic`, and the plugin of the compiler.

## In the browser

From `@brishstack/web`.

### `render`

`render(() => <App />, element)` draws the app into the element. It gives a function that takes it away again.

```tsx
import { render } from '@brishstack/web';

const App = () => <h1>Hello</h1>;
const stop = render(() => <App />, document.querySelector('main')!);
```

### `Portal`

`<Portal mount={element}>` draws its children somewhere else, in `document.body` when you name nothing. Contexts and most events still follow the component that it stands in. On a server it draws nothing.

### `Dynamic`

`<Dynamic component={…} />` draws a component or a tag that is known only while the app runs. It makes no `<script>`.

```tsx
import { Dynamic } from '@brishstack/web';

export const Title = (props: { level: 1 | 2; text: string }) => (
  <Dynamic component={props.level === 1 ? 'h1' : 'h2'}>{props.text}</Dynamic>
);
```

### `hydrate`

`hydrate(() => <App />, element)`, from `@brishstack/web/hydrate`, takes over the page that a server drew. It gives a function that takes the app away. See [the guide](/docs/server#hydration).

## Without a build

From `@brishstack/web/html`. The [DOM guide](/docs/dom) has the rules.

### `html`

`` html`<p>${count}</p>` `` makes elements from a template. A function in it stays live.

### `svg`

The same for a part of a drawing, below `<svg>`.

### `mathml`

The same for a part of a formula, below `<math>`.

### `live`

`live({ when: isOpen }, { children: … })` makes the props for a component from accessors, so that they stay live: `Show(live(…))`.

## On a server

From `@brishstack/web/server`. All take `hydrate: true`, which marks `html` templates for the browser.

### `renderToString`

`renderToString(() => <App />)` gives the HTML of now. A `Suspense` that waits shows its fallback.

### `renderToStringAsync`

`renderToStringAsync(() => <App />, { timeout }?)` waits for every resource, at most 10 seconds unless you say otherwise.

### `renderToStream`

`renderToStream(() => <App />, { timeout, nonce }?)` gives a stream: the page first, then each part that had to wait. `nonce` goes on the small script that puts them in place, for a Content-Security-Policy.

### `escapeHtml`

`escapeHtml(text, quoted?)` makes text safe to stand in HTML that you write yourself. Give `true` for text in an attribute.

## The compiler

### The plugins

| Import | For |
| --- | --- |
| `@brishstack/compiler/vite` | Vite and Rollup |
| `@brishstack/compiler/rollup` | the same plugin, by its other name |
| `@brishstack/compiler/esbuild` | esbuild |
| `@brishstack/compiler/bun` | Bun |

Each is a function: `plugins: [brishstack()]`. It takes `generate` (`'dom'` or `'server'`) and `moduleName`. The command `bsc src --out-dir dist` compiles a library. See [the guide](/docs/compiler).

### `transform`

`transform(code, { filename })` compiles one file and gives `{ code, map }`. For tools of your own. `stripTypes: true` takes out the types too.

### `babelPlugin`

The plugin for Babel that does the work, for tools that run Babel already.

## What compiled code calls

You find these names in the output of the compiler. They are not for apps, and they can change with it.

| In the browser | Does |
| --- | --- |
| `template` | makes elements from markup, once, and copies them. Its text is read as HTML: never give it text from a user |
| `insert` | puts something live into an element |
| `spread` | sets all props of an object |
| `setAttribute`, `setProp` | set one attribute or property |
| `className`, `classList`, `style` | set classes and styles |
| `addEventListener`, `delegateEvents` | listen, on the element or on the document |
| `use` | calls a directive, on a server it does nothing |
| `sanitizeUrl` | makes `#` of an address that would run a script |

| On a server | Does |
| --- | --- |
| `ssr`, `slot` | markup with places in it |
| `ssrAttribute`, `ssrSpread` | attributes |
| `ssrRaw`, `ssrRawText` | markup and text that is not made safe: never give them text from a user |

`createComponent`, `mergeProps`, `memo`, `renderEffect` and `untrack` stand there too, so that compiled code needs one import only. They are [the same functions](reference.md).
