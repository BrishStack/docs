# Size, colour and line

An icon follows its text. Change it only where that is not enough.

```tsx live
import { HeartIcon } from '@brishstack/icons/jsx';

export default () => (
  <div class="flex items-center gap-6">
    <HeartIcon size={32} />
    <HeartIcon size={32} strokeWidth={1.25} />
    <HeartIcon size={32} variant="fill" />
    <HeartIcon size={32} variant="fill" class="text-danger-text" />
  </div>
);
```

## The options

They have the same names in JSX, in `renderIcon()` and in `createIcon()`. In HTML they are attributes.

| Option | In HTML | Without it | |
| --- | --- | --- | --- |
| `variant` | `variant` | `stroke` | `stroke` or `fill` |
| `size` | `size` | `1em` | pixels, or a CSS length |
| `strokeWidth` | `stroke-width` | `1.75` | only for `stroke` |
| `label` | `label` | none | [the name for screen readers](names.md) |
| `flip` | `flip` | off | [turns around in right-to-left text](#right-to-left) |
| `class` | none | none | goes on the `<svg>`; give `<bs-icon>` its own class |

`1em` is the height of the text, so an icon in a large heading is large by itself.

## Stroke or fill

Use one style for all icons of a page, and the other for the one that is chosen or switched on. The outline is the same in both, so nothing jumps.

Below 20 pixels, fill is often easier to read. Above 32, a thinner line looks better: try `strokeWidth={1.5}`.

## Colour

Icons use `currentColor`. Give the colour to the text or to the icon, with a class or with CSS.

## Right to left

An arrow that means "back" points the other way in Arabic. Load one small stylesheet once, and mark such icons with `flip`:

```tsx
import '@brishstack/icons/rtl.css';
import { ArrowLeftIcon } from '@brishstack/icons/jsx';

export const Back = () => <ArrowLeftIcon flip label="Back" />;
```

Icons never turn by themselves, because most should not: `align-left` still means left. Safari before 16.4 shows them as they are.
