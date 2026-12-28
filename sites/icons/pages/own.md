# Your own icons

Register a drawing of yours, and it works like the others: by name, in both styles, with every option.

```tsx live
import { registerIcon } from '@brishstack/icons';
import { Icon } from '@brishstack/icons/jsx';

registerIcon('cup', {
  stroke: [
    ['path', { d: 'M4 8h12v9.5h-8a4 4 0 0 1-4-4z', 'stroke-linejoin': 'miter' }],
    ['path', { d: 'M16 10h1.5a2.5 2.5 0 0 1 0 5H16' }],
  ],
  fill: [
    ['path', { d: 'M3.1 7.1h13.8v11.3H8a4.9 4.9 0 0 1-4.9-4.9z' }],
    ['path', { d: 'M16 10h1.5a2.5 2.5 0 0 1 0 5H16', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.75 }],
  ],
});

export default () => (
  <div class="flex gap-6 text-5xl">
    <Icon name="cup" />
    <Icon name="cup" variant="fill" />
  </div>
);
```

An icon is a list of shapes on a grid of 24 by 24, each written as its tag and its attributes.

## What is kept

Only plain shapes, with their geometry, `fill`, `stroke` and the attributes of lines. A colour is `none`, `currentColor` or hex. Everything else, such as `transform`, is dropped. So an icon that comes from outside cannot carry a script.

To make yours fit beside ours, see [how we draw](drawing.md).
