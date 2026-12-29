# Your first icon

Import the icon you need, and draw it. It takes the size and the colour of the text around it.

Nothing is installed yet? [Start](start.md) goes from an empty folder to a page that runs.

## Draw one

```tsx live
import { UmbrellaIcon } from '@brishstack/icons/jsx';

export default () => (
  <p class="flex items-center gap-2 text-2xl">
    <UmbrellaIcon /> Rain until noon
  </p>
);
```

This is JSX with `@brishstack/js`. For another framework, or none, choose here:

| You have | Take | Guide |
| --- | --- | --- |
| `@brishstack/js` | `<UmbrellaIcon />` | [JSX](jsx.md) |
| plain HTML, or another framework | `<bs-icon name="umbrella">` | [Custom element](element.md) |
| a server that sends HTML | `renderIcon(umbrella)` | [Server and scripts](server.md) |
| only files | `umbrella.svg`, or all in one | [Files and the sprite](files.md) |

## Find the right one

[All icons](all.md) has a search that also knows other words: `gear` finds `settings`. A click on an icon gives you the code for it.

An icon has one name everywhere. Only the way of writing changes:

| Where | `arrow-up-right` is |
| --- | --- |
| HTML, files, the sprite | `arrow-up-right` |
| `@brishstack/icons/set` | `arrowUpRight` |
| `@brishstack/icons/jsx` | `ArrowUpRightIcon` |

Next: [size, colour and line](look.md).
