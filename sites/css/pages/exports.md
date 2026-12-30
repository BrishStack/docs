# Functions and commands

Everything that `@brishstack/css` gives you, by where it is imported from. It has no dependencies.

## The command: `bscss`

```sh
npx bscss build src/app.css -o out.css
```

| Option | Short | Does |
| --- | --- | --- |
| `--output <file>` | `-o` | writes there. Without it, the CSS is printed |
| `--content <path>` | `-c` | a folder or file with classes. Can be given more than once. Without it, and without `@source`, the whole folder you are in is read |
| `--minify` | `-m` | leaves out spaces and line ends |
| `--watch` | `-w` | goes on, and writes again when a file with classes or the stylesheet changes |

`npx bscss list` prints the classes it knows by name, and `npx bscss list --components` only the [component classes](/docs/components). A rule in the stylesheet that does not fit gives a warning. A class that does not exist gives none: [this finds them](/docs/not-working#1-the-name-is-wrong).

## For Vite: `@brishstack/css/vite`

| Name | Gives |
| --- | --- |
| `brishstackCss(options?)` | the plugin. It also works in Rollup |

| Option | Does | Without it |
| --- | --- | --- |
| `minify` | makes the CSS small | only when you build |
| `candidates` | classes that are always in the stylesheet, such as `['bg-jade-500']` | none |

While you work, the page is at port 2747, unless your config names another.

## In the stylesheet

| Rule | Does |
| --- | --- |
| `@import "@brishstack/css";` | everything starts here |
| `@import "@brishstack/css" prefix(bs);` | all classes are then `bs:flex`, `bs:p-4` |
| `@import "@brishstack/css/presets/tailwind-colors.css";` | adds the colours of Tailwind |
| `@theme { --color-brand: … }` | [values](/docs/themes) |
| `@theme dark { … }`, `@theme [data-shop="tea"] { … }` | values for a part of the page |
| `@utilities { .name { … } }` | [classes of your own](/docs/own-classes) for one thing |
| `@components { .name { … } }` | classes of your own for a whole part |
| `@variants { name (…); }` | [variants of your own](/docs/variants#your-own) |
| `@base { … }` | rules that every class can win over |
| `@source "path";` | where classes are [looked for](/docs/own-classes#where-classes-are-looked-for) |

All other CSS stays as you write it.

## Join classes: `@brishstack/css/merge`

| Name | Gives |
| --- | --- |
| `bx(...classes)` | one text. Of two classes that set the same, the last one stays. Takes texts, lists and objects |
| `variants(options)` | a function that gives the classes of a part for the looks you choose |

The options of `variants`:

| Option | Is |
| --- | --- |
| `base` | the classes that are always there |
| `variants` | the choices: `{ size: { small: 'p-2', large: 'p-8' } }` |
| `defaultVariants` | what counts when nothing is chosen |
| `compoundVariants` | classes for certain choices together: `[{ tone: 'loud', size: 'large', class: 'font-bold' }]` |

The function it gives takes the choices, and `class` or `className` for more. `VariantProps` is the type of what it takes. Both have [examples](/docs/own-classes#in-javascript).

## In the browser: `@brishstack/css/runtime`

| Name | Gives |
| --- | --- |
| `startRuntime(options?)` | styles the page with no build, and goes on to watch it. [All options](/docs/in-the-browser#options) |
| `isUrlAllowed(name, allowedUrls?)` | whether all addresses in a class are [allowed](/docs/safety#addresses) |

## Make CSS yourself: `@brishstack/css`

For a server or a tool of your own. It needs no files, and works in Node, Bun, Deno and the browser.

```ts
import { compile, scanText } from '@brishstack/css';

const page = '<p class="p-4 text-lg">Tea</p>';
const { css, classes, warnings } = compile('@import "@brishstack/css";', { candidates: scanText(page), minify: true });
```

| Name | Gives |
| --- | --- |
| `compile(css, { candidates, minify }?)` | `{ css, classes, warnings }`: the stylesheet, the classes that are in it, and what was wrong |
| `createEngine(css)` | the same for many times: `engine.build(candidates, { minify }?)` keeps what it knows, so later runs are much faster |
| `scanText(text, found?)` | a `Set` of all words in a text that could be a class |
| `scanTexts(texts)` | the same for many texts |
| `escapeClass(name)` | the name as it is written in CSS: `md\:p-4` |
| `COMPONENTS` | the component classes and their rules, as data |
| `componentNames()` | only their names |

`compile` puts every word that is no class into `warnings`. When the words come from `scanText`, most of them mean nothing.

This entry also has everything of `merge`, `tooling`, `prettier` and `tokens`. In a page, import from those: they are smaller.

## Tools: `@brishstack/css/tooling`

| Name | Gives |
| --- | --- |
| `getDiagnostics(text)` | a list of the classes in HTML or JSX that do not exist: `{ className, start, end, message }`, and `suggestion` when one is near |
| `sortClasses(classes)` | the same classes in the order in which they win |
| `getCompletions(start?, limit?)` | names that start so, 50 at most without a limit |
| `getHover(name)` | `{ className, kind, css }`, or `null` when there is no such class |
| `createTooling(css?)` | the same for your own stylesheet: `complete`, `hover`, `color`, `diagnose` and `sort`. [An example](/docs/editors#with-your-own-stylesheet) |

`@brishstack/css/files` reads from the disk, for Node.js: `inlineImports(css, file)` gives `{ css, sources, files }`, your stylesheet with its imported files written in. `collectFiles(folder)` lists the files that may hold classes.

`@brishstack/css/prettier` has `sortMarkupClasses(text)`, which sorts all classes in a file, and `prettierPlugin`, an object with both sorting functions. It is not a plugin that Prettier can load. [How to use them](/docs/editors).

## Values of the theme

| Name | From | Gives |
| --- | --- | --- |
| `tokenVar(name)` | `/tokens` | `var(--color-line)`, and TypeScript knows the names |
| `tokenNames(css?)` | `/tokens` | all names, with those in your stylesheet |
| `generateTokensDts(css?)` | `/tokens` | [a file of types](/docs/editors#names-of-your-values) with these names |
| `colors` | `/colors` | [every colour](/docs/colours#in-javascript) with its value |
