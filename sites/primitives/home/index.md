---
home: true
---

# The hard part of every component, done

Menus, dialogs, date fields and 42 others with their keyboard, focus and screen reader behaviour, and with no look at all. You bring the design.

```sh tab=npm
npm install @brishstack/primitives @brishstack/js @brishstack/web @brishstack/signals
```

```sh tab=pnpm
pnpm add @brishstack/primitives @brishstack/js @brishstack/web @brishstack/signals
```

```sh tab=yarn
yarn add @brishstack/primitives @brishstack/js @brishstack/web @brishstack/signals
```

```sh tab=bun
bun add @brishstack/primitives @brishstack/js @brishstack/web @brishstack/signals
```

[Get started](/docs) [See all components](/docs/components)

```tsx live=only height=470 from=looks.tsx
```

## You write the markup

Each component comes in parts, and each part is one element of yours. Give it a class, another tag, or a component from your own design. The parts tell you their state, so CSS can follow it.

[How to style them](/docs/styling)

```tsx
import { Dialog } from '@brishstack/primitives/dialog';

export const Rename = () => (
  <Dialog.Root>
    <Dialog.Trigger class="my-button">Rename</Dialog.Trigger>
    <Dialog.Overlay class="my-shade" />
    <Dialog.Content class="my-window">
      <Dialog.Title>Rename this tea</Dialog.Title>
      <input aria-label="Name" />
      <Dialog.Close class="my-button">Done</Dialog.Close>
    </Dialog.Content>
  </Dialog.Root>
);
```

## The details nobody asks for

Until they are missing. Focus goes back to the button that opened the dialog. A list turns upwards when there is no room below. A letter jumps to an option. The page behind stands still, and nothing on it moves.

[All components](/docs/components)

| Press | In a select |
| --- | --- |
| Space, Enter, ↓ | opens it, on the chosen option |
| a letter | jumps to the next option that starts with it |
| Home, End | go to the first and the last one |
| Escape | closes it, and the focus is back on the field |
| Tab | closes it, and goes on to the next field |

## At home in other languages

From right to left, the arrow keys turn around too. Names of days, digits and the first day of the week follow the language. The calendar can be another one: Persian, Hebrew, or that of Bangladesh.

[Calendars](/docs/calendar#other-calendars)

```tsx live=only height=440 from=languages.tsx
```

## Or take only the function

When our parts do not fit your markup, take what is inside them. A component with a state also comes as a function that gives you the state, and the attributes when it can.

[Only the function](/docs/functions)

```tsx
import { createToggle } from '@brishstack/primitives/toggle';

export const Bold = () => {
  const bold = createToggle();
  return (
    <button {...bold.getProps()} aria-label="Bold">
      {bold.pressed() ? 'B' : 'b'}
    </button>
  );
};
```

## Tested, and not tested yet

Each component runs in Chromium, Firefox and WebKit, with real keys and real focus, and passes the automatic check of axe. Screen readers and touch screens have not been tried by hand yet. That comes before the first release.

[What we run](https://github.com/BrishStack/primitives/tree/main/test/browser)

| | |
| --- | --- |
| Chromium, Firefox, WebKit | in every test run |
| Automatic accessibility check (axe) | in every test run |
| VoiceOver, NVDA, TalkBack by hand | not yet |
| Phones and tablets by hand | not yet |

## Goes with

primitives needs js. The other two are up to you.

- [The signals it is made of](https://js.brishstack.com) `js`
- [Classes that follow the state of a part](https://css.brishstack.com) `css`
- [The same behaviour with a finished look](https://ui.brishstack.com) `ui`

## Your design, without its hardest week

Start with a dialog. The first guide takes you from an empty file to one that works with every key.

[Get started](/docs) [See all components](/docs/components)
