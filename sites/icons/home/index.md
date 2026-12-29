---
home: true
---

# 304 icons, each drawn twice

One set in stroke and in fill, for any page and any framework. A bundler keeps only the icons you import.

```sh tab=npm
npm install @brishstack/icons
```

```sh tab=pnpm
pnpm add @brishstack/icons
```

```sh tab=yarn
yarn add @brishstack/icons
```

```sh tab=bun
bun add @brishstack/icons
```

[Get started](/docs/start) [See all icons](/docs/all)

```tsx live=only height=570 from=gallery.tsx
```

## Stroke for the rest, fill for the chosen one

Every icon has a solid version with the same outline and its details cut out by hand. So one can take the place of the other without a jump. Press another place.

[Size, colour and line](/docs/look)

```tsx live=only height=200 from=tabs.tsx
```

## Use them the way you build

The same icon as a JSX component, as an element in plain HTML, as text from a server, or from one file with all of them. There is nothing else to install.

[Get started](/docs)

```tsx tab=JSX
import { TrashIcon } from '@brishstack/icons/jsx';

export const Delete = () => (
  <button>
    <TrashIcon /> Delete
  </button>
);
```

```html tab=HTML
<script type="module" src="/icons/bundle.js"></script>

<button>
  <bs-icon name="trash"></bs-icon> Delete
</button>
```

```js tab=Server
import { renderIcon } from '@brishstack/icons';
import { trash } from '@brishstack/icons/set';

const button = `<button>${renderIcon(trash)} Delete</button>`;
```

```html tab="One file"
<button>
  <svg width="20" height="20" aria-hidden="true">
    <use href="/sprite.svg#trash"></use>
  </svg>
  Delete
</button>
```

## Silent beside a word, named when alone

An icon next to its word says nothing to a screen reader, so nobody hears it twice. One that stands alone needs a name, and `label` gives it one.

[Names for screen readers](/docs/names)

```tsx
import { TrashIcon } from '@brishstack/icons/jsx';

export const Both = () => (
  <>
    <button><TrashIcon /> Delete</button>
    <button><TrashIcon label="Delete" /></button>
  </>
);
```

## Round, with one crisp corner

Look at the lower right. That corner is what makes them one family, and what makes them ours. All stand on the same grid, and tests measure the size and the space between the lines.

[How we draw](/docs/drawing)

```tsx live=only height=460 from=grid.tsx
```

## Logos for links and payments

GitHub, Google, Visa, bKash and 28 others come along, in the same two styles. They belong to their owners and are not under our licence. For each we name the owner, the source and the rules we found.

[Brand logos and their rules](/docs/brands)

```tsx
import { BrandGithubIcon } from '@brishstack/icons/jsx';

export const Source = () => (
  <a href="https://github.com/BrishStack">
    <BrandGithubIcon variant="fill" label="BrishStack on GitHub" />
  </a>
);
```

## Goes with

The icons need none of these.

- [Colour and size them with classes](https://css.brishstack.com) `css`
- [Buttons and menus with room for an icon](https://ui.brishstack.com) `ui`

## Type what it does. Copy it.

Search, set the size and the line, and take the icon as JSX, HTML or SVG.

[See all icons](/docs/all) [Get started](/docs)
