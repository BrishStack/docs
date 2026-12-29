# Colours

Every colour with its name. Choose how you want to use it, then the colour, and its name is copied.

```tsx live=only height=1560 from=colours.tsx
```

The first groups are the colours with a job. They stand here as this site has set them. In a new project `primary` is `cobalt-600`, and the greys are the steps of `ash`.

## Which one to take

1. **A colour with a job first**, such as `bg-surface` or `text-quiet`. [Your theme](/docs/themes) says once what it is, and can say something else for [dark mode](/docs/themes#dark).
2. **One of the fifteen** when a colour is only a colour: a label, a chart, a picture. Its value is the same in light and dark.

| Step | Good for |
| --- | --- |
| `50` to `200` | quiet fills behind dark text |
| `300` and `400` | borders, and text on a dark page |
| `500` | signs, charts, large shapes |
| `600` and `700` | text on a light page, and fills behind white text |
| `800` to `950` | dark fills, and text on a quiet fill of the same colour |

## All names

| | Names |
| --- | --- |
| Colours | `chili`, `clay`, `mango`, `turmeric`, `moss`, `leaf`, `jade`, `lagoon`, `river`, `cobalt`, `dusk`, `iris`, `plum`, `orchid`, `lotus` |
| Greys | `ash`, `steel`, `heather`, `sage`, `sand` |
| Steps | `50`, `100`, `200`, `300`, `400`, `500`, `600`, `700`, `800`, `900`, `950` |
| Alone | `black`, `white`, `transparent`, `current`, `inherit` |

They go with every class that takes a colour: `bg-`, `text-`, `border-`, `ring-`, `outline-`, `divide-`, `fill-`, `stroke-`, `accent-`, `caret-`, `shadow-`, `decoration-`, `placeholder-`, `from-`, `via-` and `to-`.

## A part of a colour

`bg-jade-500/20` lets 80% of what lies behind it through. Any number from 0 to 100 works, also with the colours that have a job.

## From one colour to another

```html
<div class="bg-linear-to-br from-jade-300 to-lagoon-600">…</div>
```

## The colours of Tailwind

`bg-blue-500` and the others come with one more import, with the same values:

```css src/app.css
@import "@brishstack/css";
@import "@brishstack/css/presets/tailwind-colors.css";
```

## In JavaScript

For a chart or a canvas, read the names and values:

```ts
import { colors } from '@brishstack/css/colors';

const jade = new Map(colors).get('--color-jade-500');
```
