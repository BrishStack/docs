# Start

From an empty folder to a page that people can write on. It works with any framework, and with none, as here.

Do you use one? [Find its guide](any-framework.md).

## 1. Make a project

You need Node 22.12 or newer.

```sh
mkdir notes && cd notes
npm init -y
npm pkg set type=module
```

Do you have a project already? Go on with step 2.

## 2. Install

```sh tab=npm
npm install @brishstack/editor
npm install --save-dev vite
```

```sh tab=pnpm
pnpm add @brishstack/editor @brishstack/icons @brishstack/primitives @brishstack/signals
pnpm add --save-dev vite
```

```sh tab=yarn
yarn config set nodeLinker node-modules
yarn add @brishstack/editor @brishstack/icons @brishstack/primitives @brishstack/signals
yarn add --dev vite
```

```sh tab=bun
bun add @brishstack/editor
bun add --dev vite
```

Vite shows the page while you work, and builds it. Your project has something of its own for that? Leave Vite out.

## 3. Write the page

The editor goes into `article`:

```html index.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Notes</title>
  </head>
  <body>
    <article></article>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

## 4. Put the editor on it

```js src/main.js
import { createEditor } from '@brishstack/editor/core';
import { mountEditor } from '@brishstack/editor/dom';
import '@brishstack/editor/editor.css';

// What was written the last time, if there is something.
const saved = localStorage.getItem('note');
const editor = createEditor({ document: saved ? JSON.parse(saved) : undefined });

mountEditor(document.querySelector('article'), editor, { label: 'Your note' });

editor.subscribe((event) => {
  // Empty when only the caret moved.
  if (event.operations.length) localStorage.setItem('note', JSON.stringify(event.document));
});
```

The note is saved in this browser only. To keep it on your server, go on with [save and open](index.md).

## 5. Run it

```sh
npx vite
```

Open the address it prints, and write:

- `# ` at the start of a line makes a title, `- ` a list, and `[] ` a task.
- `/` on an empty line shows every block.
- Select a word, and its tools appear.

Load the page again: your words are still there. `npx vite build` writes the finished page to `dist`.

## Add what you need

Each is a package of its own, and nothing of it is in your app until you install it.

| You want | Install | Guide |
| --- | --- | --- |
| a page that changes by itself, made of components | `npm install @brishstack/web` | [js](https://js.brishstack.com/docs/start) |
| finished buttons, forms and dialogs around the editor | `npm install @brishstack/ui` | [ui](https://ui.brishstack.com/docs/start) |
| pages with addresses of their own | `npm install @brishstack/router` | [router](https://router.brishstack.com/docs/start) |
| mistakes in your code shown while you type | `npm install --save-dev typescript` | [types](https://js.brishstack.com/docs/start#types-in-your-editor) |

Do you use pnpm, Yarn or Bun? The Start page of each package has its command.

## Next

- [Save and open](index.md), with your server
- [Pictures, videos and files](/docs/files)
- [A block of your own](/docs/own-blocks)
- [Recipes](recipes.md): a comment box, a limit, and more to copy
