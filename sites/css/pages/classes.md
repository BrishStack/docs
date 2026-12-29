# All classes

See what each class does. Type a name, a CSS property or a topic, and choose one to see it large, with its CSS.

```tsx live=only height=900 from=finder.tsx
```

The list comes from the engine itself, so it is never out of date. It leaves out what follows a rule: other numbers, such as `p-13`, other steps of a colour, such as `text-lagoon-700`, parts of a colour, such as `bg-ink/40`, values in [brackets](/docs/own-classes), and [variants](/docs/variants), which go before any class.

## As a list

### Layout

| For | Classes |
| --- | --- |
| Display | `flex` `block` `contents` `flow-root` `grid` `hidden` `inline` `inline-block` `inline-flex` `inline-grid` and 11 more |
| Position | `absolute` `fixed` `relative` `static` `sticky` |
| Away from the edges | `inset-0` `inset-0.5` `inset-1` `inset-1/2` `inset-2` `inset-4` `inset-8` `inset-auto` `inset-be-0` `inset-be-0.5` and 120 more |
| In front or behind | `z-0` `z-10` `z-20` `z-30` `z-40` `z-50` `z-auto` |
| A pile of its own | `isolate` `isolation-auto` |
| Float | `float-end` `float-left` `float-none` `float-right` `float-start` |
| Below what floats | `clear-both` `clear-end` `clear-left` `clear-none` `clear-right` `clear-start` |
| Columns | `columns-1` `columns-2xl` `columns-2xs` `columns-3xl` `columns-3xs` `columns-4xl` `columns-5xl` `columns-6xl` `columns-7xl` `columns-12` and 6 more |
| Breaks before and after | `break-after-all` `break-after-auto` `break-after-avoid` `break-after-avoid-page` `break-after-column` `break-after-left` `break-after-page` `break-after-right` `break-before-all` `break-before-auto` and 6 more |
| Breaks inside | `break-inside-auto` `break-inside-avoid` `break-inside-avoid-column` `break-inside-avoid-page` |
| Boxes over two lines | `box-decoration-clone` `box-decoration-slice` |
| Too much inside | `overflow-auto` `overflow-clip` `overflow-hidden` `overflow-scroll` `overflow-visible` `overflow-x-auto` `overflow-x-clip` `overflow-x-hidden` `overflow-x-scroll` `overflow-x-visible` and 5 more |
| At the end of scrolling | `overscroll-auto` `overscroll-contain` `overscroll-none` `overscroll-x-auto` `overscroll-x-contain` `overscroll-x-none` `overscroll-y-auto` `overscroll-y-contain` `overscroll-y-none` |
| Visible or not | `opacity-0` `opacity-5` `opacity-10` `opacity-20` `opacity-25` `opacity-50` `opacity-75` `opacity-90` `opacity-100` `collapse` and 4 more |
| Pictures in their box | `object-contain` `object-cover` `object-fill` `object-none` `object-scale-down` |
| Place of a picture | `object-bottom` `object-bottom-left` `object-bottom-right` `object-center` `object-left` `object-right` `object-top` `object-top-left` `object-top-right` |
| Container | `@container` `@container-normal` |
| What the width counts | `box-border` `box-content` |
| Closed box | `contain-content` `contain-inline-size` `contain-layout` `contain-none` `contain-paint` `contain-size` `contain-strict` `contain-style` |
| Zoom | `zoom-50` `zoom-75` `zoom-90` `zoom-95` `zoom-100` `zoom-105` `zoom-110` `zoom-125` `zoom-150` `zoom-200` |

### Flex and grid

| For | Classes |
| --- | --- |
| Direction | `flex-col` `flex-col-reverse` `flex-row` `flex-row-reverse` |
| Wrap | `flex-nowrap` `flex-wrap` `flex-wrap-reverse` |
| Grow and shrink | `flex-1` `flex-auto` `flex-initial` `flex-none` `basis-0` `basis-0.5` `basis-1` `basis-1/2` `basis-2` `basis-2xl` and 21 more |
| Columns of a grid | `grid-cols-1` `grid-cols-12` `grid-cols-none` `grid-cols-subgrid` |
| Rows of a grid | `grid-rows-1` `grid-rows-12` `grid-rows-none` `grid-rows-subgrid` |
| Place in the grid | `col-1` `col-auto` `col-end-1` `col-end-13` `col-end-auto` `col-span-1` `col-span-12` `col-span-full` `col-start-1` `col-start-13` and 12 more |
| Flow of the grid | `auto-cols-4` `auto-cols-auto` `auto-cols-fr` `auto-cols-max` `auto-cols-min` `auto-rows-4` `auto-rows-auto` `auto-rows-fr` `auto-rows-max` `auto-rows-min` and 5 more |
| Gap | `gap-0` `gap-0.5` `gap-1` `gap-2` `gap-4` `gap-8` `gap-px` `gap-x-0` `gap-x-0.5` `gap-x-1` and 11 more |
| Along the row | `justify-around` `justify-baseline` `justify-between` `justify-center` `justify-center-safe` `justify-end` `justify-end-safe` `justify-evenly` `justify-normal` `justify-start` and 1 more |
| Across the row | `items-baseline` `items-baseline-last` `items-center` `items-center-safe` `items-end` `items-end-safe` `items-start` `items-stretch` |
| Rows that wrap | `content-around` `content-baseline` `content-between` `content-center` `content-center-safe` `content-end` `content-end-safe` `content-evenly` `content-normal` `content-start` and 1 more |
| One across the row | `self-auto` `self-baseline` `self-baseline-last` `self-center` `self-center-safe` `self-end` `self-end-safe` `self-start` `self-stretch` |
| In their cells | `justify-items-center` `justify-items-center-safe` `justify-items-end` `justify-items-end-safe` `justify-items-normal` `justify-items-start` `justify-items-stretch` `place-items-baseline` `place-items-center` `place-items-center-safe` and 4 more |
| One in its cell | `justify-self-auto` `justify-self-center` `justify-self-center-safe` `justify-self-end` `justify-self-end-safe` `justify-self-start` `justify-self-stretch` `place-self-auto` `place-self-center` `place-self-center-safe` and 4 more |
| All cells together | `place-content-around` `place-content-baseline` `place-content-between` `place-content-center` `place-content-center-safe` `place-content-end` `place-content-end-safe` `place-content-evenly` `place-content-start` `place-content-stretch` |
| Order | `order-1` `order-12` `order-first` `order-last` |

### Space

| For | Classes |
| --- | --- |
| Padding | `p-0` `p-0.5` `p-1` `p-2` `p-4` `p-8` `p-px` `pb-0` `pb-0.5` `pb-1` and 67 more |
| Margin | `m-0` `m-0.5` `m-1` `m-2` `m-4` `m-8` `m-auto` `m-px` `mb-0` `mb-0.5` and 78 more |
| Space between, below each other | `space-y-0` `space-y-0.5` `space-y-1` `space-y-2` `space-y-4` `space-y-8` `space-y-px` |
| Space between, turned around | `space-x-reverse` |
| Space below each other, turned around | `space-y-reverse` |
| Space between | `space-x-0` `space-x-0.5` `space-x-1` `space-x-2` `space-x-4` `space-x-8` `space-x-px` |

### Size

| For | Classes |
| --- | --- |
| Width | `w-0` `w-0.5` `w-1` `w-1/2` `w-2` `w-2xl` `w-2xs` `w-3xl` `w-3xs` `w-4` and 37 more |
| Height | `h-0` `h-0.5` `h-1` `h-1/2` `h-2` `h-4` `h-8` `h-auto` `h-lh` `h-px` and 12 more |
| Width and height | `size-0` `size-0.5` `size-1` `size-1/2` `size-2` `size-4` `size-8` `size-auto` `size-px` |
| Smallest width | `min-w-0` `min-w-0.5` `min-w-1` `min-w-1/2` `min-w-2` `min-w-2xl` `min-w-2xs` `min-w-3xl` `min-w-3xs` `min-w-4` and 36 more |
| Smallest height | `min-block-0` `min-block-0.5` `min-block-1` `min-block-1/2` `min-block-2` `min-block-4` `min-block-8` `min-block-auto` `min-block-lh` `min-block-px` and 12 more |
| Largest width | `max-w-0` `max-w-0.5` `max-w-1` `max-w-1/2` `max-w-2` `max-w-2xl` `max-w-2xs` `max-w-3xl` `max-w-3xs` `max-w-4` and 37 more |
| Largest height | `max-block-0` `max-block-0.5` `max-block-1` `max-block-1/2` `max-block-2` `max-block-4` `max-block-8` `max-block-lh` `max-block-none` `max-block-px` and 12 more |
| Shape | `aspect-1.5/2` `aspect-4/3` `aspect-auto` `aspect-square` `aspect-video` |

### Text

| For | Classes |
| --- | --- |
| Size of text | `text-xs` `text-sm` `text-base` `text-lg` `text-xl` `text-2xl` `text-3xl` `text-4xl` `text-5xl` `text-6xl` and 3 more |
| Weight | `font-thin` `font-extralight` `font-light` `font-normal` `font-medium` `font-semibold` `font-bold` `font-extrabold` `font-black` |
| Font | `font-mono` `font-sans` `font-serif` |
| Italic | `italic` `not-italic` |
| Width of letters | `font-stretch-50%` `font-stretch-100%` `font-stretch-200%` `font-stretch-condensed` `font-stretch-expanded` `font-stretch-extra-condensed` `font-stretch-extra-expanded` `font-stretch-normal` `font-stretch-semi-condensed` `font-stretch-semi-expanded` and 2 more |
| Smoothness | `antialiased` `subpixel-antialiased` |
| Numbers | `diagonal-fractions` `lining-nums` `normal-nums` `oldstyle-nums` `ordinal` `proportional-nums` `slashed-zero` `stacked-fractions` `tabular-nums` |
| Colour of text | `text-ash-500` `text-black` `text-chili-500` `text-clay-500` `text-cobalt-500` `text-current` `text-dusk-500` `text-heather-500` `text-inherit` `text-iris-500` and 40 more |
| Space between letters | `tracking-tighter` `tracking-tight` `tracking-normal` `tracking-wide` `tracking-wider` `tracking-widest` |
| Height of a line | `leading-6` `leading-none` `leading-tight` `leading-snug` `leading-normal` `leading-relaxed` `leading-loose` |
| Side | `text-center` `text-end` `text-justify` `text-left` `text-right` `text-start` |
| Line on the text | `decoration-0` `decoration-1` `decoration-2` `decoration-auto` `decoration-dashed` `decoration-dotted` `decoration-double` `decoration-from-font` `decoration-solid` `decoration-wavy` and 10 more |
| Colour of the line | `decoration-ash-500` `decoration-black` `decoration-chili-500` `decoration-clay-500` `decoration-cobalt-500` `decoration-current` `decoration-dusk-500` `decoration-heather-500` `decoration-inherit` `decoration-iris-500` and 15 more |
| Capitals | `capitalize` `lowercase` `normal-case` `uppercase` |
| Shadow of text | `text-shadow-none` `text-shadow-2xs` `text-shadow-xs` `text-shadow-sm` `text-shadow-md` `text-shadow-lg` `text-shadow-black` `text-shadow-chili-500` `text-shadow-current` `text-shadow-inherit` and 1 more |
| Where lines break | `text-balance` `text-nowrap` `text-pretty` `text-wrap` |
| The end of a cut line | `text-clip` `text-ellipsis` |
| One line, cut | `truncate` |
| Some lines, cut | `line-clamp-1` `line-clamp-6` `line-clamp-none` |
| Spaces and lines | `whitespace-break-spaces` `whitespace-normal` `whitespace-nowrap` `whitespace-pre` `whitespace-pre-line` `whitespace-pre-wrap` |
| Long words | `break-all` `break-keep` `break-normal` `break-words` `wrap-anywhere` `wrap-break-word` `wrap-normal` |
| Hyphens | `hyphens-auto` `hyphens-manual` `hyphens-none` |
| Lists | `list-decimal` `list-disc` `list-image-none` `list-inside` `list-none` `list-outside` |
| Indent | `indent-0` `indent-0.5` `indent-1` `indent-2` `indent-4` `indent-8` `indent-px` |
| Tabs | `tab-2` `tab-4` `tab-8` |
| Height in the line | `align-baseline` `align-bottom` `align-middle` `align-sub` `align-super` `align-text-bottom` `align-text-top` `align-top` |
| Content of before and after | `content-none` |

### Background

| For | Classes |
| --- | --- |
| Colour | `bg-ash-500` `bg-chili-500` `bg-clay-500` `bg-cobalt-500` `bg-dusk-500` `bg-heather-500` `bg-iris-500` `bg-jade-500` `bg-lagoon-500` `bg-leaf-500` and 242 more |
| Gradient | `bg-conic` `bg-conic-0` `bg-conic-30` `bg-conic-60` `bg-conic-90` `bg-conic-120` `bg-conic-150` `bg-conic-180` `bg-conic-210` `bg-conic-240` and 25 more |
| Colour in the middle of a gradient | `via-0%` `via-50%` `via-100%` `via-ash-500` `via-chili-500` `via-clay-500` `via-cobalt-500` `via-current` `via-dusk-500` `via-heather-500` and 17 more |
| Colours of a gradient | `from-0%` `from-50%` `from-100%` `from-ash-500` `from-chili-500` `from-clay-500` `from-cobalt-500` `from-current` `from-dusk-500` `from-heather-500` and 42 more |
| Place, size and repeat | `bg-auto` `bg-bottom` `bg-bottom-left` `bg-bottom-right` `bg-center` `bg-contain` `bg-cover` `bg-left` `bg-no-repeat` `bg-repeat` and 8 more |
| How far it is painted | `bg-clip-border` `bg-clip-content` `bg-clip-padding` `bg-clip-text` |
| Where it starts | `bg-origin-border` `bg-origin-content` `bg-origin-padding` |
| While scrolling | `bg-fixed` `bg-local` `bg-scroll` |

### Borders

| For | Classes |
| --- | --- |
| Corners | `rounded-none` `rounded-xs` `rounded-sm` `rounded` `rounded-md` `rounded-lg` `rounded-xl` `rounded-2xl` `rounded-3xl` `rounded-4xl` and 32 more |
| Width | `border` `border-0` `border-2` `border-4` `border-8` `border-b` `border-b-2` `border-be` `border-be-2` `border-bs` and 21 more |
| Colour | `border-black` `border-chili-500` `border-cobalt-500` `border-current` `border-white` `divide-ash-500` `divide-black` `divide-chili-500` `divide-clay-500` `divide-cobalt-500` and 20 more |
| Line | `border-dashed` `border-dotted` `border-double` `border-hidden` `border-none` `border-solid` `divide-dashed` `divide-dotted` `divide-double` `divide-none` and 1 more |
| Lines between, turned around | `divide-x-reverse` |
| Lines below each other, turned around | `divide-y-reverse` |
| Outline | `outline` `outline-0` `outline-2` `outline-dashed` `outline-dotted` `outline-double` `outline-hidden` `outline-none` `outline-offset-0` `outline-offset-2` and 2 more |
| Colour of the outline | `outline-ash-500` `outline-black` `outline-chili-500` `outline-clay-500` `outline-cobalt-500` `outline-current` `outline-dusk-500` `outline-heather-500` `outline-inherit` `outline-iris-500` and 15 more |
| Colour of the ring | `inset-ring-ash-500` `inset-ring-black` `inset-ring-chili-500` `inset-ring-clay-500` `inset-ring-cobalt-500` `inset-ring-current` `inset-ring-dusk-500` `inset-ring-heather-500` `inset-ring-inherit` `inset-ring-iris-500` and 40 more |
| More of the ring | `ring-inset` `ring-offset-0` `ring-offset-2` `ring-offset-ash-500` `ring-offset-black` `ring-offset-chili-500` `ring-offset-clay-500` `ring-offset-cobalt-500` `ring-offset-current` `ring-offset-dusk-500` and 18 more |

### Effects

| For | Classes |
| --- | --- |
| Shadow and ring | `shadow-none` `shadow-2xs` `shadow-xs` `shadow-sm` `shadow` `shadow-md` `shadow-lg` `shadow-xl` `shadow-2xl` `inset-ring` and 10 more |
| Colour of the shadow | `inset-shadow-black` `inset-shadow-chili-500` `inset-shadow-current` `inset-shadow-inherit` `inset-shadow-initial` `shadow-black` `shadow-chili-500` `shadow-current` `shadow-inherit` `shadow-initial` and 4 more |
| Filter | `blur-none` `blur-xs` `blur-sm` `blur-md` `blur-lg` `blur-xl` `blur-2xl` `blur-3xl` `brightness-0` `brightness-50` and 52 more |
| Filter for what is behind | `backdrop-blur-none` `backdrop-blur-xs` `backdrop-blur-sm` `backdrop-blur-md` `backdrop-blur-lg` `backdrop-blur-xl` `backdrop-blur-2xl` `backdrop-blur-3xl` `backdrop-brightness-0` `backdrop-brightness-50` and 51 more |
| Blend | `mix-blend-color` `mix-blend-color-burn` `mix-blend-color-dodge` `mix-blend-darken` `mix-blend-difference` `mix-blend-exclusion` `mix-blend-hard-light` `mix-blend-hue` `mix-blend-lighten` `mix-blend-luminosity` and 8 more |
| Blend of backgrounds | `bg-blend-color` `bg-blend-color-burn` `bg-blend-color-dodge` `bg-blend-darken` `bg-blend-difference` `bg-blend-exclusion` `bg-blend-hard-light` `bg-blend-hue` `bg-blend-lighten` `bg-blend-luminosity` and 6 more |
| Mask | `mask-b-from-0%` `mask-b-from-50%` `mask-b-from-100%` `mask-b-to-0%` `mask-b-to-50%` `mask-b-to-100%` `mask-conic-0` `mask-conic-1` `mask-conic-2` `mask-conic-3` and 62 more |
| Place of the mask | `mask-bottom` `mask-bottom-left` `mask-bottom-right` `mask-center` `mask-left` `mask-right` `mask-top` `mask-top-left` `mask-top-right` |
| Size of the mask | `mask-auto` `mask-contain` `mask-cover` |
| Repeat of the mask | `mask-no-repeat` `mask-repeat` `mask-repeat-round` `mask-repeat-space` `mask-repeat-x` `mask-repeat-y` |
| Where the mask starts | `mask-origin-border` `mask-origin-content` `mask-origin-fill` `mask-origin-padding` `mask-origin-stroke` `mask-origin-view` |
| How far the mask reaches | `mask-clip-border` `mask-clip-content` `mask-clip-fill` `mask-clip-padding` `mask-clip-stroke` `mask-clip-view` `mask-no-clip` |
| Light or clearness of the mask | `mask-alpha` `mask-luminance` `mask-match` |
| Two masks | `mask-add` `mask-exclude` `mask-intersect` `mask-subtract` |
| No mask | `mask-none` |
| Round mask | `mask-circle` `mask-ellipse` `mask-radial-at-bottom` `mask-radial-at-bottom-left` `mask-radial-at-bottom-right` `mask-radial-at-center` `mask-radial-at-left` `mask-radial-at-right` `mask-radial-at-top` `mask-radial-at-top-left` and 5 more |
| Mask of a drawing | `mask-type-alpha` `mask-type-luminance` |

### Movement

| For | Classes |
| --- | --- |
| Turn | `rotate-0` `rotate-1` `rotate-2` `rotate-3` `rotate-6` `rotate-12` `rotate-45` `rotate-90` `rotate-180` `rotate-none` |
| Scale | `scale-0` `scale-3d` `scale-50` `scale-75` `scale-90` `scale-95` `scale-100` `scale-105` `scale-110` `scale-125` and 36 more |
| Move | `translate-0` `translate-0.5` `translate-1` `translate-1/2` `translate-2` `translate-3d` `translate-4` `translate-8` `translate-full` `translate-none` and 26 more |
| In space and slanted | `rotate-x-0` `rotate-x-1` `rotate-x-2` `rotate-x-3` `rotate-x-6` `rotate-x-12` `rotate-x-45` `rotate-x-90` `rotate-x-180` `rotate-y-0` and 38 more |
| Fixed point | `origin-bottom` `origin-bottom-left` `origin-bottom-right` `origin-center` `origin-left` `origin-right` `origin-top` `origin-top-left` `origin-top-right` |
| Depth | `perspective-distant` `perspective-dramatic` `perspective-midrange` `perspective-near` `perspective-none` `perspective-normal` |
| Where one looks from | `perspective-origin-bottom` `perspective-origin-bottom-left` `perspective-origin-bottom-right` `perspective-origin-center` `perspective-origin-left` `perspective-origin-right` `perspective-origin-top` `perspective-origin-top-left` `perspective-origin-top-right` |
| The back | `backface-hidden` `backface-visible` |
| Flat or in space | `transform-3d` `transform-flat` |
| Corner of a drawing | `transform-border` `transform-content` `transform-fill` `transform-stroke` `transform-view` |
| Animation | `animate-bounce` `animate-none` `animate-ping` `animate-pulse` `animate-spin` |
| Transition | `transition-all` `transition-colors` `transition-none` `transition-opacity` `transition-shadow` `transition-transform` |
| Transition on leaving | `transition-discrete` `transition-normal` |
| Soon to move | `will-change-auto` `will-change-contents` `will-change-scroll` `will-change-transform` |
| How long, how smooth, how late | `duration-75` `duration-100` `duration-150` `duration-200` `duration-300` `duration-500` `duration-700` `duration-1000` `duration-initial` `ease-in` and 12 more |

### Colour of parts

| For | Classes |
| --- | --- |
| Fill of a drawing | `fill-ash-500` `fill-black` `fill-chili-500` `fill-clay-500` `fill-cobalt-500` `fill-current` `fill-dusk-500` `fill-heather-500` `fill-inherit` `fill-iris-500` and 16 more |
| Line of a drawing | `stroke-ash-500` `stroke-black` `stroke-chili-500` `stroke-clay-500` `stroke-cobalt-500` `stroke-current` `stroke-dusk-500` `stroke-heather-500` `stroke-inherit` `stroke-iris-500` and 16 more |
| Width of that line | `stroke-0` `stroke-1` `stroke-2` |
| Fields | `accent-ash-500` `accent-auto` `accent-black` `accent-chili-500` `accent-clay-500` `accent-cobalt-500` `accent-current` `accent-dusk-500` `accent-heather-500` `accent-inherit` and 16 more |
| Cursor of a field | `caret-ash-500` `caret-black` `caret-chili-500` `caret-clay-500` `caret-cobalt-500` `caret-current` `caret-dusk-500` `caret-heather-500` `caret-inherit` `caret-iris-500` and 15 more |
| Light or dark fields | `scheme-dark` `scheme-light` `scheme-light-dark` `scheme-normal` `scheme-only-dark` `scheme-only-light` |
| Look of a field | `appearance-auto` `appearance-none` |
| Size of a field | `field-sizing-content` `field-sizing-fixed` |
| High contrast | `forced-color-adjust-auto` `forced-color-adjust-none` |

### Use

| For | Classes |
| --- | --- |
| Pointer | `cursor-alias` `cursor-all-scroll` `cursor-auto` `cursor-cell` `cursor-col-resize` `cursor-context-menu` `cursor-copy` `cursor-crosshair` `cursor-default` `cursor-e-resize` and 26 more |
| Can be pressed | `pointer-events-auto` `pointer-events-none` |
| Choose text | `select-all` `select-auto` `select-none` `select-text` |
| Resize | `resize` `resize-none` `resize-x` `resize-y` |
| Touch | `touch-auto` `touch-manipulation` `touch-none` `touch-pan-down` `touch-pan-left` `touch-pan-right` `touch-pan-up` `touch-pan-x` `touch-pan-y` `touch-pinch-zoom` |
| Glide or jump | `scroll-auto` `scroll-smooth` |
| Space around a part that stops | `scroll-m-0` `scroll-m-0.5` `scroll-m-1` `scroll-m-2` `scroll-m-4` `scroll-m-8` `scroll-m-px` `scroll-mbs-0` `scroll-mbs-0.5` `scroll-mbs-1` and 39 more |
| Space after a part that stops | `scroll-mb-0` `scroll-mb-0.5` `scroll-mb-1` `scroll-mb-2` `scroll-mb-4` `scroll-mb-8` `scroll-mb-px` `scroll-mbe-0` `scroll-mbe-0.5` `scroll-mbe-1` and 18 more |
| Space inside a box that scrolls | `scroll-p-0` `scroll-p-0.5` `scroll-p-1` `scroll-p-2` `scroll-p-4` `scroll-p-8` `scroll-p-px` `scroll-pbs-0` `scroll-pbs-0.5` `scroll-pbs-1` and 39 more |
| Space at its end | `scroll-pb-0` `scroll-pb-0.5` `scroll-pb-1` `scroll-pb-2` `scroll-pb-4` `scroll-pb-8` `scroll-pb-px` `scroll-pbe-0` `scroll-pbe-0.5` `scroll-pbe-1` and 18 more |
| Stops at | `snap-align-none` `snap-center` `snap-end` `snap-start` |
| Stops at each | `snap-always` `snap-normal` |
| Which way it stops | `snap-both` `snap-none` `snap-x` `snap-y` |
| How firmly it stops | `snap-mandatory` `snap-proximity` |
| Scrollbar | `scrollbar-auto` `scrollbar-none` `scrollbar-thin` `scrollbar-thumb-chili-500` `scrollbar-thumb-inherit` `scrollbar-thumb-transparent` `scrollbar-track-chili-500` `scrollbar-track-inherit` `scrollbar-track-transparent` |
| Place for the scrollbar | `scrollbar-gutter-auto` `scrollbar-gutter-both` `scrollbar-gutter-stable` |
| Borders of a table | `border-collapse` `border-separate` |
| Space in a table | `border-spacing-0` `border-spacing-0.5` `border-spacing-1` `border-spacing-2` `border-spacing-4` `border-spacing-8` `border-spacing-px` `border-spacing-x-0` `border-spacing-x-0.5` `border-spacing-x-1` and 11 more |
| Title of a table | `caption-bottom` `caption-top` |
| Columns of a table | `table-auto` `table-fixed` |
