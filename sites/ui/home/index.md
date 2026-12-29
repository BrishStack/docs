---
home: true
---

# 84 components that look like yours

Buttons, forms, menus, dates, tables and messages for apps made with js. They work by keyboard and in light and dark. Change a few values, and all of them follow.

```sh tab=npm
npm install @brishstack/ui
npx bsui init
```

```sh tab=pnpm
pnpm add @brishstack/ui @brishstack/css @brishstack/icons @brishstack/js @brishstack/primitives @brishstack/signals @brishstack/web
pnpm bsui init
```

```sh tab=yarn
yarn add @brishstack/ui @brishstack/css @brishstack/icons @brishstack/js @brishstack/primitives @brishstack/signals @brishstack/web
yarn bsui init
```

```sh tab=bun
bun add @brishstack/ui
bunx bsui init
```

[Get started](/docs/start) [See all components](/docs/components)

```tsx live=only height=560 from=shop.tsx
```

## Your theme in one call

Choose a colour, a grey, how round and how high. The other colours are worked out, for light and dark, so that text stays readable. When a colour of yours had to move for that, it tells you which one.

[Theming](/docs/theming)

```js
import { createTheme } from '@brishstack/ui/theme';

const theme = createTheme({
  color: '#0a7d5a',
  grey: 'sage',
  radius: 12,
  size: 40,
});

theme.css; // the stylesheet
theme.changes; // what was moved, and why
```

## Or draw it by eye

In the theme builder you change the values and watch a whole shop follow: colours, corners, sizes and more than 50 fonts. It gives you a short code. One command puts that theme into your project.

[Open the theme builder](https://ui.brishstack.com/builder/)

```sh
npx bsui apply Wtl6h3w3ZESGYE3q
```

## Also for the moments that go wrong

A list is not always full. There are parts for when it loads, when nothing is in it, and when it fails. Buttons can wait, and fields can say what is wrong.

[All components](/docs/components)

```tsx live=only height=356 from=states.tsx
```

## Bend one, or take it over

A class of yours wins over ours, without tricks. Every part can be another element. When that is not enough, copy the source into your project and change it as you like.

[Change a component](/docs/changing)

```tsx tab="A class"
import { Button } from '@brishstack/ui/button';

export const Wide = () => <Button class="rounded-full px-9">Send</Button>;
```

```tsx tab="Another element"
import { Button } from '@brishstack/ui/button';
import { Dialog } from '@brishstack/ui/dialog';

export const Delete = () => (
  <Dialog.Trigger as={Button} variant="danger">Delete</Dialog.Trigger>
);
```

```sh tab="Your own copy"
npx bsui add button date-picker
```

## Tested, and not tested yet

All 84 run in Chromium, Firefox and WebKit, in light and dark, and pass the automatic check of axe. Screen readers and touch screens have not been tried by hand yet. That comes before the first release.

[What we run](https://github.com/BrishStack/ui/tree/main/test/browser)

| | |
| --- | --- |
| Chromium, Firefox, WebKit | in every test run |
| Automatic accessibility check (axe) | in every test run |
| VoiceOver, NVDA, TalkBack by hand | not yet |
| Phones and tablets by hand | not yet |

## Made of

ui brings the four together. You can use each one without it.

- [The behaviour: keys, focus and screen readers](https://primitives.brishstack.com) `primitives`
- [The styles, as classes](https://css.brishstack.com) `css`
- [The signs in the buttons](https://icons.brishstack.com) `icons`
- [The signals that keep it all up to date](https://js.brishstack.com) `js`

## Start with one button

Or with a whole form. Each of the 84 has a page with an example to try and to copy.

[Get started](/docs/start) [See all components](/docs/components)
