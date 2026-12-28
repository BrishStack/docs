# Server and scripts

Two functions without a framework: one gives text, the other an element.

## SVG as text

```ts
import { renderIcon } from '@brishstack/icons';
import { trash } from '@brishstack/icons/set';

renderIcon(trash, { variant: 'fill', size: 20 }); // '<svg …>…</svg>'
```

It needs no browser, so it works in Node, Bun, Deno, and when a site is built. The label and the other values are made safe for HTML.

## An element

```ts
import { createIcon } from '@brishstack/icons';
import { trash } from '@brishstack/icons/set';

document.querySelector('button')?.append(createIcon(trash, { label: 'Delete' }));
```

Both take [the same options](look.md#the-options).

## By name

```ts
import '@brishstack/icons/all';
import { getIcon, hasIcon, listIcons, renderIcon } from '@brishstack/icons';

listIcons(); // every name that is registered
const icon = hasIcon('trash') ? getIcon('trash') : undefined;
if (icon) renderIcon(icon);
```

`import '@brishstack/icons/all'` registers every icon. On a server its size does not matter. In a browser, register only what you use.
