# Start

From an empty folder to a form with finished components, in light and dark.

> [!NOTE]
> The packages are not on npm yet. Until the first release, build them yourself: [Start with a small app](https://docs.brishstack.com/start#get-the-packages) shows how for js and css, and the others go the same way. All else on this page stays the same.

## 1. Make a project

You need Node 22.12 or newer.

```sh
mkdir parcels && cd parcels
npm init -y
npm pkg set type=module
```

Do you have a project already? Go on with step 2.

## 2. Install

```sh tab=npm
npm install @brishstack/ui
npm install --save-dev @brishstack/compiler vite
```

```sh tab=pnpm
pnpm add @brishstack/ui @brishstack/css @brishstack/icons @brishstack/js @brishstack/primitives @brishstack/signals @brishstack/web
pnpm add --save-dev @brishstack/compiler vite
```

```sh tab=yarn
yarn add @brishstack/ui @brishstack/css @brishstack/icons @brishstack/js @brishstack/primitives @brishstack/signals @brishstack/web
yarn add --dev @brishstack/compiler vite
```

```sh tab=bun
bun add @brishstack/ui
bun add --dev @brishstack/compiler vite
```

- `@brishstack/ui` brings what it is made with: the styles, the icons, the behaviour, and js to draw them. npm and Bun let your code use those too. pnpm and Yarn want each one named, so their commands are longer.
- The compiler and Vite are for your own JSX, while you work and build. An app made with js has them already.

You need less than all of this? See [only one part](#only-one-part).

## 3. Set it up

```ts vite.config.ts
import brishstack from '@brishstack/compiler/vite';
import { brishstackCss } from '@brishstack/css/vite';
import { defineConfig } from 'vite';

export default defineConfig({ plugins: [brishstackCss(), brishstack()] });
```

```html index.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Parcels</title>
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

## 4. Add the theme

```sh
npx bsui init
```

It makes `app.css` and `ui-theme.css` in `src`. When you have a stylesheet with `@brishstack/css` already, it adds the theme to that one.

## 5. Use the components

```tsx src/app.tsx
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { FormField } from '@brishstack/ui/form-field';

export const App = () => {
  const [name, setName] = signal('');

  return (
    <div class="grid max-w-sm gap-4 p-5">
      <FormField label="Name" value={name()} onInput={(event) => setName(event.currentTarget.value)} />
      <Button variant="primary" disabled={!name()}>
        Send to {name() || 'nobody'}
      </Button>
    </div>
  );
};
```

## 6. Run it

```sh
npx vite
```

Open the address it prints, and write a name. `npx vite build` writes the finished app to `dist`.

Do you want your editor to find mistakes? [Add the types](https://js.brishstack.com/docs/start#types-in-your-editor). You can do that later.

## Only one part

| You want | Do this |
| --- | --- |
| one component on your page | import only that: `@brishstack/ui/button`. No other is in the finished page |
| one component as your own code, to change it | [`npx bsui add button`](/docs/commands) copies it into your project |
| the look, without components | install only [`@brishstack/css`](https://css.brishstack.com/docs/start) |
| the behaviour, without a look | install only [`@brishstack/primitives`](https://primitives.brishstack.com/docs/start) |
| the icons | install only [`@brishstack/icons`](https://icons.brishstack.com/docs/start) |

## Add what you need

Each is a package of its own, and nothing of it is in your app until you install it.

| You want | Install | Guide |
| --- | --- | --- |
| more than one page, without a reload | `npm install @brishstack/router` | [router](https://router.brishstack.com/docs/start) |
| data with levels in one place, also saved in the browser | `npm install @brishstack/store` | [the store](https://js.brishstack.com/docs/store) |
| mistakes shown in your editor | `npm install --save-dev typescript` | [types](https://js.brishstack.com/docs/start#types-in-your-editor) |
| a site for your guides, from Markdown | `npm install --save-dev @brishstack/press` | [press](https://press.brishstack.com/docs/getting-started) |

The styles, the icons and the primitives are here already: `@brishstack/ui` brought them. Do you use pnpm, Yarn or Bun? The Start page of each package has its command.

## Next

- [Your first screen](index.md): a form that says what is wrong
- [Theming](/docs/theming): your colours, corners and sizes
- [All components](components.md)
