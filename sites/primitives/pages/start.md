# Start

From an empty folder to a dialog that works by keyboard. You write the look yourself.

This page is for BrishStack. Is your app made with something else? Take [React](/docs/react), [Preact](/docs/preact), [Vue](/docs/vue), [Solid](/docs/solid), [Svelte](/docs/svelte), [Angular](/docs/angular), or [another framework](/docs/any-library).

> [!NOTE]
> The packages are not on npm yet. Until the first release, build them yourself: [Start with a small app](https://docs.brishstack.com/start#get-the-packages) shows how for js and css, and the others go the same way. All else on this page stays the same.

## 1. Make a project

You need Node 22.12 or newer.

```sh
mkdir orders && cd orders
npm init -y
npm pkg set type=module
```

Do you have a project already? Go on with step 2.

## 2. Install

```sh tab=npm
npm install @brishstack/primitives
npm install --save-dev @brishstack/compiler vite
```

```sh tab=pnpm
pnpm add @brishstack/primitives @brishstack/js @brishstack/signals @brishstack/web
pnpm add --save-dev @brishstack/compiler vite
```

```sh tab=yarn
yarn add @brishstack/primitives @brishstack/js @brishstack/signals @brishstack/web
yarn add --dev @brishstack/compiler vite
```

```sh tab=bun
bun add @brishstack/primitives
bun add --dev @brishstack/compiler vite
```

- `@brishstack/primitives` brings what it is made with: `@brishstack/js`, `@brishstack/signals` and `@brishstack/web`. npm and Bun let your code use those too. pnpm and Yarn want each one named, so their commands are longer.
- The compiler and Vite are for your own JSX, while you work and build. An app made with js has them already.

## 3. Set it up

```ts vite.config.ts
import brishstack from '@brishstack/compiler/vite';
import { defineConfig } from 'vite';

export default defineConfig({ plugins: [brishstack()] });
```

```html index.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Orders</title>
  </head>
  <body>
    <main></main>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

```tsx src/main.tsx
import { render } from '@brishstack/web';
import './app.css';
import { App } from './app.js';

render(() => <App />, document.querySelector('main')!);
```

## 4. Use a component

```tsx src/app.tsx
import { Dialog } from '@brishstack/primitives/dialog';

export const App = () => (
  <Dialog.Root>
    <Dialog.Trigger>Send the order</Dialog.Trigger>
    <Dialog.Overlay class="behind" />
    <Dialog.Content class="panel">
      <Dialog.Title>Send it now?</Dialog.Title>
      <Dialog.Description>Two bags of Assam go to Nadia.</Dialog.Description>
      <Dialog.Close>Send</Dialog.Close>
    </Dialog.Content>
  </Dialog.Root>
);
```

And the look, in ordinary CSS:

```css src/app.css
.behind {
  position: fixed;
  inset: 0;
  background: rgb(0 0 0 / 0.5);
}

.panel {
  position: fixed;
  inset: 0;
  margin: auto;
  width: 18rem;
  height: fit-content;
  padding: 1.25rem;
  border-radius: 0.75rem;
  background: white;
}
```

You can use anything for it: your own CSS, Tailwind, or [css](https://css.brishstack.com/docs/start), as the examples of these guides do.

## 5. Run it

```sh
npx vite
```

Open the address it prints. Press Tab, then Enter: the dialog opens. Escape closes it, and the focus is on the button again. `npx vite build` writes the finished app to `dist`.

Do you want your editor to find mistakes? [Add the types](https://js.brishstack.com/docs/start#types-in-your-editor). You can do that later.

## Only one component

There is one package for all of them, but your page gets only those that you import. With `@brishstack/primitives/dialog` alone, no menu and no calendar is in it. [What each import is called](components.md)

## Add what you need

Each is a package of its own, and nothing of it is in your app until you install it.

| You want | Install | Guide |
| --- | --- | --- |
| styles by classes, such as `flex` and `p-4` | `npm install @brishstack/css` | [css](https://css.brishstack.com/docs/start) |
| finished components: dialogs, menus, tables | `npm install @brishstack/ui` | [ui](https://ui.brishstack.com/docs/start) |
| icons | `npm install @brishstack/icons` | [icons](https://icons.brishstack.com/docs/start) |
| more than one page, without a reload | `npm install @brishstack/router` | [router](https://router.brishstack.com/docs/start) |
| data with levels in one place, also saved in the browser | `npm install @brishstack/store` | [the store](https://js.brishstack.com/docs/store) |
| mistakes shown in your editor | `npm install --save-dev typescript` | [types](https://js.brishstack.com/docs/start#types-in-your-editor) |

`@brishstack/ui` is made with primitives, so you do not need both in your list. Do you use pnpm, Yarn or Bun? The Start page of each package has its command.

## Next

- [Your first component](index.md): what each part of the dialog does
- [Styling](styling.md): states, and moving in and out
- [All components](components.md): what each is for

Do you want them with a finished look? That is [ui](https://ui.brishstack.com/docs/start).
