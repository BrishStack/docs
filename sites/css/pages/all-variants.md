# All variants

A variant stands before a class and says when it counts: `hover:underline`, `md:flex`. How to use them is in [variants](/docs/variants). This is the whole list, with what each becomes in CSS. There, `&` is the element with the class.

## What the reader does

| Variant | Counts when, or styles | In CSS |
| --- | --- | --- |
| `hover` | it is pointed at | `@media (hover: hover) &:hover` |
| `focus` | it has the focus | `&:focus` |
| `focus-visible` | it has the focus, and the browser shows it: after the Tab key, not after a click | `&:focus-visible` |
| `focus-within` | it, or something in it, has the focus | `&:focus-within` |
| `active` | it is being pressed | `&:active` |
| `visited` | the link was opened before. Only colours work here | `&:visited` |
| `target` | the address of the page ends with its `id` | `&:target` |

## Fields

| Variant | Counts when, or styles | In CSS |
| --- | --- | --- |
| `checked` | it is ticked or chosen | `&:checked` |
| `indeterminate` | it is neither ticked nor empty | `&:indeterminate` |
| `default` | it is what the form starts with | `&:default` |
| `disabled` | it cannot be used | `&:disabled` |
| `enabled` | it can be used | `&:enabled` |
| `required` | it has to be filled in | `&:required` |
| `optional` | it may stay empty | `&:optional` |
| `valid` | what is in it is fine | `&:valid` |
| `invalid` | what is in it is wrong, also before anybody wrote | `&:invalid` |
| `user-valid` | it is fine, and somebody has been there | `&:user-valid` |
| `user-invalid` | it is wrong, and somebody has been there. The better one for messages | `&:user-invalid` |
| `in-range` | the number is between `min` and `max` | `&:in-range` |
| `out-of-range` | the number is not | `&:out-of-range` |
| `read-only` | it cannot be changed | `&:read-only` |
| `placeholder-shown` | it is empty, and shows its hint | `&:placeholder-shown` |
| `autofill` | the browser has filled it in | `&:autofill` |

## Open, empty, switched off

| Variant | Counts when, or styles | In CSS |
| --- | --- | --- |
| `open` | a `details`, a dialog or a popover is open | `&:is([open], :popover-open, :open)` |
| `empty` | there is nothing in it | `&:empty` |
| `inert` | it, or a box around it, is `inert` | `&:is([inert], [inert] *)` |

## Its place

| Variant | Counts when, or styles | In CSS |
| --- | --- | --- |
| `first` | it is the first in its box | `&:first-child` |
| `last` | it is the last | `&:last-child` |
| `only` | it is the only one | `&:only-child` |
| `odd` | it is number 1, 3, 5 … | `&:nth-child(odd)` |
| `even` | it is number 2, 4, 6 … | `&:nth-child(even)` |
| `nth-3` | it is the third. Also `nth-[3n+1]` | `&:nth-child(3)` |
| `nth-last-2` | it is the second from the end | `&:nth-last-child(2)` |
| `first-of-type` | it is the first of its kind of element | `&:first-of-type` |
| `last-of-type` | it is the last of its kind | `&:last-of-type` |
| `only-of-type` | it is the only one of its kind | `&:only-of-type` |
| `nth-of-type-2` | it is the second of its kind | `&:nth-of-type(2)` |
| `nth-last-of-type-2` | it is the second of its kind from the end | `&:nth-last-of-type(2)` |

## Parts of it

| Variant | Counts when, or styles | In CSS |
| --- | --- | --- |
| `before` | a part made before what is in it | `&::before` |
| `after` | a part made after what is in it | `&::after` |
| `placeholder` | the hint in a field | `&::placeholder` |
| `file` | the button of a file field | `&::file-selector-button` |
| `marker` | the dot or number of a list | `&::marker` |
| `selection` | text that is selected | `&::selection` |
| `first-letter` | the first letter | `&::first-letter` |
| `first-line` | the first line | `&::first-line` |
| `backdrop` | what lies behind an open dialog | `&::backdrop` |
| `details-content` | what a `details` opens | `&::details-content` |

## Other elements

| Variant | Counts when, or styles | In CSS |
| --- | --- | --- |
| `group-hover` | a box around it with `group` is pointed at. Any state can stand after `group-` | `@media (hover: hover) :is(:where(.group):hover &)` |
| `peer-checked` | an element before it with `peer` is ticked. Any state here too | `:is(:where(.peer):checked ~ &)` |
| `has-checked` | something in it is ticked. Also `has-[img]` | `&:has(:checked)` |
| `in-focus` | something around it has the focus, with no `group` | `:where(:focus) &` |
| `not-last` | it is not the last. Any state here too | `&:not(:last-child)` |
| `*` | its children | `:is(& > *)` |
| `**` | everything in it | `:is(& *)` |

## Attributes

| Variant | Counts when, or styles | In CSS |
| --- | --- | --- |
| `aria-expanded` | it has `aria-expanded="true"`. Also `aria-[sort=ascending]` | `&[aria-expanded="true"]` |
| `data-active` | it has `data-active`. Also `data-[state=open]` | `&[data-active]` |

## Width of the window

| Variant | Counts when, or styles | In CSS |
| --- | --- | --- |
| `sm` | from 640 pixels on | `@media (width >= 40rem)` |
| `md` | from 768 pixels on | `@media (width >= 48rem)` |
| `lg` | from 1024 pixels on | `@media (width >= 64rem)` |
| `xl` | from 1280 pixels on | `@media (width >= 80rem)` |
| `2xl` | from 1536 pixels on | `@media (width >= 96rem) .\32 xl\:flex` |
| `min-[50rem]` | from a width of your own on | `@media (width >= 50rem)` |
| `max-sm` | below 640 pixels | `@media (width < 40rem)` |
| `max-md` | below 768 pixels | `@media (width < 48rem)` |
| `max-lg` | below 1024 pixels | `@media (width < 64rem)` |
| `max-xl` | below 1280 pixels | `@media (width < 80rem)` |
| `max-2xl` | below 1536 pixels | `@media (width < 96rem)` |
| `max-[50rem]` | below a width of your own | `@media (width < 50rem)` |

## Width of the box around it

| Variant | Counts when, or styles | In CSS |
| --- | --- | --- |
| `@md` | the box with `@container` is at least 28rem wide. From `@3xs` to `@7xl` | `@container (width >= 28rem)` |
| `@min-[30rem]` | it is at least as wide as you say | `@container (width >= 30rem)` |
| `@max-md` | it is less than 28rem wide | `@container (width < 28rem)` |

## Wishes of the reader

| Variant | Counts when, or styles | In CSS |
| --- | --- | --- |
| `dark` | the device is dark. [A class can do it instead](/docs/themes#dark) | `@media (prefers-color-scheme: dark)` |
| `motion-safe` | movement is fine | `@media (prefers-reduced-motion: no-preference)` |
| `motion-reduce` | little movement, please | `@media (prefers-reduced-motion: reduce)` |
| `contrast-more` | more contrast, please | `@media (prefers-contrast: more)` |
| `contrast-less` | less contrast, please | `@media (prefers-contrast: less)` |
| `forced-colors` | the device chooses all colours | `@media (forced-colors: active)` |
| `inverted-colors` | the device turns all colours around | `@media (inverted-colors: inverted)` |

## The device and the page

| Variant | Counts when, or styles | In CSS |
| --- | --- | --- |
| `pointer-coarse` | the main way to point is a finger | `@media (pointer: coarse)` |
| `pointer-fine` | the main way to point is a mouse or a pen | `@media (pointer: fine)` |
| `pointer-none` | there is nothing to point with | `@media (pointer: none)` |
| `any-pointer-coarse` | one of the ways to point is a finger | `@media (any-pointer: coarse)` |
| `any-pointer-fine` | one of them is a mouse or a pen | `@media (any-pointer: fine)` |
| `any-pointer-none` | there is none at all | `@media (any-pointer: none)` |
| `portrait` | the window is higher than wide | `@media (orientation: portrait)` |
| `landscape` | the window is wider than high | `@media (orientation: landscape)` |
| `ltr` | the text runs from left to right | `&:where(:dir(ltr), [dir="ltr"], [dir="ltr"] *)` |
| `rtl` | the text runs from right to left | `&:where(:dir(rtl), [dir="rtl"], [dir="rtl"] *)` |
| `print` | the page is printed | `@media print` |
| `noscript` | scripts are switched off | `@media (scripting: none)` |
| `supports-[display:grid]` | the browser can do this | `@supports (display:grid)` |
| `starting` | it has just come: [where it comes from](/docs/movement#come-in) | `@starting-style` |

## Your own

For one time, write the condition in brackets: `[&_svg]:size-4`, `[@media(width>90rem)]:flex`. To use it often, [give it a name](/docs/variants#your-own).
