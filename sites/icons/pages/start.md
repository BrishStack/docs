# Start

From an empty folder to a page with icons. You need one package. It works in plain HTML and in any framework.

> [!NOTE]
> The packages are not on npm yet. Until the first release, build them yourself: [Start with a small app](https://docs.brishstack.com/start#get-the-packages) shows how for js and css, and the others go the same way. All else on this page stays the same.

## 1. Make a project

You need Node 22.12 or newer.

```sh
mkdir weather && cd weather
npm init -y
npm pkg set type=module
```

Do you have a project already? Go on with step 2.

## 2. Install

```sh tab=npm
npm install @brishstack/icons
npm install --save-dev vite
```

```sh tab=pnpm
pnpm add @brishstack/icons
pnpm add --save-dev vite
```

```sh tab=yarn
yarn add @brishstack/icons
yarn add --dev vite
```

```sh tab=bun
bun add @brishstack/icons
bun add --dev vite
```

`@brishstack/icons` brings nothing else along. Vite shows the page while you work, and builds it. Your project has something of its own for that? Leave Vite out.

## 3. Choose your icons

```js src/icons.js
import { registerIcons } from '@brishstack/icons';
import '@brishstack/icons/element';
import { sun, umbrella } from '@brishstack/icons/set';

registerIcons({ sun, umbrella });
```

Only these two are in the finished page, not all of them.

## 4. Draw them

`<bs-icon>` is an HTML tag, so you can write it in HTML, and in React, Preact, Vue, Solid, Svelte or Angular:

```html index.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Weather</title>
  </head>
  <body>
    <p style="font-size: 2rem"><bs-icon name="umbrella"></bs-icon> Rain until noon</p>
    <p style="color: orange"><bs-icon name="sun"></bs-icon> Sun after that</p>
    <script type="module" src="/src/icons.js"></script>
  </body>
</html>
```

An icon takes the size and the colour of the text around it.

## 5. Run it

```sh
npx vite
```

Open the address it prints. `npx vite build` writes the finished page to `dist`.

## With `@brishstack/js`

In an app made with js there is a component for each icon. You install nothing more than `@brishstack/icons`:

```tsx src/app.tsx
import { UmbrellaIcon } from '@brishstack/icons/jsx';

export const App = () => (
  <p style="font-size: 2rem">
    <UmbrellaIcon /> Rain until noon
  </p>
);
```

No app yet? [Make one](https://js.brishstack.com/docs/start), and come back.

## Without a build

Copy one file to your site, or take the SVG files: see [custom element](element.md#without-a-build) and [files and the sprite](files.md).

## Add what you need

Each is a package of its own, and nothing of it is in your app until you install it.

| You want | Install | Guide |
| --- | --- | --- |
| styles by classes, such as `flex` and `p-4` | `npm install @brishstack/css` | [css](https://css.brishstack.com/docs/start) |
| a page that changes by itself, made of components | `npm install @brishstack/web` | [js](https://js.brishstack.com/docs/start) |
| finished components: dialogs, menus, tables | `npm install @brishstack/ui` | [ui](https://ui.brishstack.com/docs/start) |
| more than one page, without a reload | `npm install @brishstack/router` | [router](https://router.brishstack.com/docs/start) |

`@brishstack/ui` brings the icons along. Do you use pnpm, Yarn or Bun? The Start page of each package has its command.

## Next

- [Your first icon](index.md): which form for which app, and how to find a name
- [Size, colour and line](look.md)
- [All icons](all.md), with a search
