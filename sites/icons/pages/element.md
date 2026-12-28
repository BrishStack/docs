# Custom element

`<bs-icon>` works in plain HTML, and in every framework that can write an HTML tag.

## Without a build

One file holds the element and all icons. Copy `node_modules/@brishstack/icons/dist/bundle.js` to your site:

```html
<script type="module" src="/icons/bundle.js"></script>

<bs-icon name="trash" variant="fill" label="Delete"></bs-icon>
```

## With a build

All icons:

```ts
import '@brishstack/icons/element-all';
```

Or only those you use, which is much smaller:

```ts
import '@brishstack/icons/element';
import { registerIcons } from '@brishstack/icons';
import { home, trash } from '@brishstack/icons/set';

registerIcons({ home, trash });
```

A name that is not registered draws an empty icon of the right size. It fills in when the icon is registered later.

## Good to know

- [The options](look.md#the-options) are attributes: `size`, `variant`, `stroke-width`, `label`, `flip`. Change one, and the icon follows.
- The element is empty until its script has run. For a page that comes from a server, [let the server draw the icon](server.md).
