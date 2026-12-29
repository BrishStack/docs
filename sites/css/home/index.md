---
home: true
---

# The classes you know. Safe by default.

Style your page with the class names of Tailwind CSS, 62 classes for finished parts, and a compiler that refuses what is not safe.

```sh tab=npm
npm install @brishstack/css
```

```sh tab=pnpm
pnpm add @brishstack/css
```

```sh tab=yarn
yarn add @brishstack/css
```

```sh tab=bun
bun add @brishstack/css
```

[Get started](/docs/start) [See all classes](/docs/classes)

```tsx live=only height=548 from=lettering.tsx
```

## Finished parts, still only classes

`btn`, `card`, `badge`, `input` and the others need no JavaScript. They read a few values of your theme, so a change there changes them all. Try it.

[Component classes](/docs/components)

```tsx live=only height=324 from=parts.tsx
```

## Markup from strangers stays harmless

Text from a CMS, a visitor or an AI can hold any class. In the browser, a class that would load something from another address is refused until you allow that address. No class can break out of its own rule: 20,000 hostile inputs try it in every test run.

[How it is made safe](/docs/safety)

```ts
import { startRuntime } from '@brishstack/css/runtime';

startRuntime({
  allowedUrls: ['https://cdn.example.com'],
});

// bg-[url(https://cdn.example.com/tea.jpg)]  works
// bg-[url(https://tracker.example/x.gif)]    is refused
```

## With your build, or with none

A plugin for Vite, a command for everything else, and a script for a page that has no build.

[Get started](/docs)

```ts tab=Vite
import { brishstackCss } from '@brishstack/css/vite';
import { defineConfig } from 'vite';

export default defineConfig({ plugins: [brishstackCss()] });
```

```sh tab=Command
npx bscss build src/app.css -o out.css --watch
```

```ts tab=Browser
import { startRuntime } from '@brishstack/css/runtime';

startRuntime();
```

## Measured, with the weak spot

Time for a first build, next to the JavaScript package of Tailwind CSS 4.3.5, set-up included. Shorter is better. Many wrong names make us slower, because we look for the right one each time.

[How we measured](https://github.com/BrishStack/css/blob/main/BENCHMARKS.md)

| Classes | css | Tailwind CSS |
| --- | ---: | ---: |
| 2,767 | 13.1 ms | 20.2 ms |
| 13,835 | 66.9 ms | 139.9 ms |
| 18,835, most of them wrong | 226.0 ms | 132.7 ms |

## Goes with

css needs none of the others, and works with any framework or none. These two are made with it.

- [84 finished components, styled with these classes](https://ui.brishstack.com) `ui`
- [The behaviour of menus and dialogs, for your own look](https://primitives.brishstack.com) `primitives`

## Bring your class names along

If you know Tailwind CSS, you know this. See in five minutes what stays and what changes.

[Coming from Tailwind](/docs/from-tailwind) [Get started](/docs)
