# Start

From an empty folder to a page styled with classes. Nothing but HTML is needed: `@brishstack/css` works with any framework, and with none.

> [!NOTE]
> The packages are not on npm yet. Until the first release, build them yourself: [Start with a small app](https://docs.brishstack.com/start#get-the-packages) shows how for js and css, and the others go the same way. All else on this page stays the same.

## 1. Make a project

You need Node 22.12 or newer.

```sh
mkdir tea && cd tea
npm init -y
npm pkg set type=module
```

Do you have a project already? Go on with step 2.

## 2. Install

```sh tab=npm
npm install --save-dev @brishstack/css vite
```

```sh tab=pnpm
pnpm add --save-dev @brishstack/css vite
```

```sh tab=yarn
yarn add --dev @brishstack/css vite
```

```sh tab=bun
bun add --dev @brishstack/css vite
```

`@brishstack/css` brings nothing else along. Vite shows the page while you work, and builds it. You use no Vite? See [below](#without-vite).

## 3. Set it up

The plugin finds the classes in your files:

```ts vite.config.ts
import { brishstackCss } from '@brishstack/css/vite';
import { defineConfig } from 'vite';

export default defineConfig({ plugins: [brishstackCss()] });
```

And one line of CSS brings them in:

```css src/app.css
@import "@brishstack/css";
```

## 4. Use the classes

```html index.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Teas</title>
    <link rel="stylesheet" href="/src/app.css" />
  </head>
  <body class="grid min-h-screen place-items-center p-5">
    <article class="card w-full max-w-xs p-5">
      <h1 class="text-lg font-semibold">Darjeeling</h1>
      <p class="mt-1">Light, from the first harvest.</p>
      <button type="button" class="btn btn-primary mt-4">Add to the basket</button>
    </article>
  </body>
</html>
```

## 5. Run it

```sh
npx vite
```

Open the address it prints. Change `text-lg` to `text-3xl` and save: the page shows it. `npx vite build` writes the finished page to `dist`, with only the CSS that it uses.

## In a project you have

- **With Vite:** install `@brishstack/css`, add `brishstackCss()` to its `plugins`, and put the `@import` at the top of your stylesheet.
- **With React, Vue, Svelte, Next.js, Laravel and others:** [with your framework](/docs/frameworks).
- **It has Tailwind:** [coming from Tailwind](/docs/from-tailwind) tells what stays and what changes.

## Without Vite

The command does the same. Give it your stylesheet, and the file to write:

```sh
npx bscss build src/app.css -o out.css --watch
```

Then link `out.css` in your page. For a page with no build at all, see [in the browser](/docs/in-the-browser).

## Add what you need

Each is a package of its own, and nothing of it is in your app until you install it.

| You want | Install | Guide |
| --- | --- | --- |
| a page that changes by itself, made of components | `npm install @brishstack/web` | [js](https://js.brishstack.com/docs/start) |
| finished components: dialogs, menus, tables | `npm install @brishstack/ui` | [ui](https://ui.brishstack.com/docs/start) |
| icons | `npm install @brishstack/icons` | [icons](https://icons.brishstack.com/docs/start) |
| more than one page, without a reload | `npm install @brishstack/router` | [router](https://router.brishstack.com/docs/start) |
| a site for your guides, from Markdown | `npm install --save-dev @brishstack/press` | [press](https://press.brishstack.com/docs/getting-started) |

Do you use pnpm, Yarn or Bun? The Start page of each package has its command.

## Next

- [How to think in classes](/docs/thinking): one card, step by step
- [Layout](/docs/layout): rows, columns, grids, and one thing in the middle
- [Recipes](/docs/recipes): parts to copy into your page
- [Styling with classes](/docs): colours and other values of your own
- [Finished parts](/docs/components): `btn`, `card` and the others
- [All classes](/docs/classes), with a search
