# Start with a small app

A list of teas that you can add to, made with `@brishstack/js` and `@brishstack/css`. This is what you will have, in the colours of this site:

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

They are not on npm yet, and their repositories are private until the first release. With access to them, build the two you need, with Node 22.12 or newer:

```sh
git clone https://github.com/BrishStack/js.git
git clone https://github.com/BrishStack/css.git
(cd js && npm ci && npm run build)
(cd css && npm ci && npm run build)
```

Then make a folder for the app beside them:

```sh
mkdir tea && cd tea
npm init -y
npm install ../js/packages/signals ../js/packages/core ../js/packages/web ../css
npm install --save-dev ../js/packages/compiler vite
```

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

- [Signals and components](/js): what `signal`, `For` and the braces do.
- [Styling with classes](/css): colours, your own values, and more classes.
- [Finished components](/ui/button), and [moving between pages](/router/pages). Get `ui`, `primitives`, `icons` and `router` in the same way.
