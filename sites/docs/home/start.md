# Start with a small app

A list of teas that you can add to, made with `@brishstack/js` and `@brishstack/css`. It takes about five minutes. This is what you will have, in the colours of this site:

```tsx src/app.tsx live height=300
import { For, signal } from '@brishstack/js';

export default function App() {
  const [teas, setTeas] = signal(['Assam', 'Darjeeling']);
  const [name, setName] = signal('');

  const add = (event: SubmitEvent) => {
    event.preventDefault();
    if (!name().trim()) return;
    setTeas([...teas(), name().trim()]);
    setName('');
  };

  return (
    <section class="card w-full max-w-sm p-5">
      <h2 class="text-lg font-semibold">{teas().length} teas</h2>
      <ul class="my-3">
        <For each={teas()}>{(tea) => <li>{tea}</li>}</For>
      </ul>
      <form class="flex gap-2" onSubmit={add}>
        <input class="input" aria-label="New tea" value={name()} onInput={(event) => setName(event.currentTarget.value)} />
        <button type="submit" class="btn btn-primary">
          Add
        </button>
      </form>
    </section>
  );
}
```

## Get the packages

You need Node 22.12 or newer.

```sh tab=npm
mkdir tea && cd tea
npm init -y
npm pkg set type=module
npm install @brishstack/web
npm install --save-dev @brishstack/compiler @brishstack/css vite
```

```sh tab=pnpm
mkdir tea && cd tea
npm init -y
npm pkg set type=module
pnpm add @brishstack/js @brishstack/signals @brishstack/web
pnpm add --save-dev @brishstack/compiler @brishstack/css vite
```

```sh tab=yarn
mkdir tea && cd tea
yarn init -y
npm pkg set type=module
yarn config set nodeLinker node-modules
yarn add @brishstack/js @brishstack/signals @brishstack/web
yarn add --dev @brishstack/compiler @brishstack/css vite
```

```sh tab=bun
mkdir tea && cd tea
bun init -y
bun add @brishstack/web
bun add --dev @brishstack/compiler @brishstack/css vite
```

With Yarn, `nodeLinker` gives the project a `node_modules` folder, where `npx` and TypeScript look for packages.

In a hurry? [`npm create brishstack@latest`](cli.md) asks a few questions and makes a whole project, these files included.

## Write the app

The app itself is the code above, in `src/app.tsx`. Three small files start it:

```ts vite.config.ts
import brishstack from '@brishstack/compiler/vite';
import { brishstackCss } from '@brishstack/css/vite';
import { defineConfig } from 'vite';

export default defineConfig({ plugins: [brishstackCss(), brishstack()] });
```

```tsx src/main.tsx
import { render } from '@brishstack/web';
import './app.css';
import App from './app.js';

render(() => <App />, document.querySelector('main')!);
```

```css src/app.css
@import "@brishstack/css";
```

And the page, `index.html`:

```html index.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Teas</title>
  </head>
  <body>
    <main></main>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

## Run it

```sh
npx vite
```

Open the address it prints. `npx vite build` writes the finished app to `dist`.

## Go on

- [The course](learn/index.md) turns a page like this into a whole app, one package at a time.
- [Coming from React or Vue](from-react.md): what you know already, and the one thing that is different.
- [Signals and components](https://js.brishstack.com/docs): what `signal`, `For` and the braces do.
- [Styling with classes](https://css.brishstack.com/docs): colours, your own values, and more classes.
- [Which package](packages.md) does what, when you know what you need.
