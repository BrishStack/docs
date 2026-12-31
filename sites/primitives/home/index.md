---
home: true
---

# The hard part of every component, done

Menus, dialogs, date fields and 42 others with their keyboard, focus and screen reader behaviour, and with no look at all. You bring the design. For BrishStack, React, Preact, Vue, Solid, Svelte and Angular, or a page without any of them.

```sh tab=npm
npm install @brishstack/primitives
```

```sh tab=pnpm
pnpm add @brishstack/primitives @brishstack/js @brishstack/signals @brishstack/web
```

```sh tab=yarn
yarn add @brishstack/primitives @brishstack/js @brishstack/signals @brishstack/web
```

```sh tab=bun
bun add @brishstack/primitives
```

[Get started](/docs/start) [Use it with your framework](/docs/any-library)

```tsx live=only height=470 from=looks.tsx
```

## The same parts, in your framework

`Dialog.Root` is `Dialog.Root` everywhere, with the same options and the same keys. Only Angular writes it its own way: `bsDialog`. You install one package, and your app gets only what you import.

[Find your framework](/docs/any-library)

```tsx tab=BrishStack check=no
import { Dialog } from '@brishstack/primitives/dialog';

export const App = () => (
  <Dialog.Root>
    <Dialog.Trigger>Send the order</Dialog.Trigger>
    <Dialog.Overlay class="behind" />
    <Dialog.Content class="panel">
      <Dialog.Title>Send it now?</Dialog.Title>
      <Dialog.Description>Assam, for Nadia.</Dialog.Description>
      <Dialog.Close>Send</Dialog.Close>
    </Dialog.Content>
  </Dialog.Root>
);
```

```tsx tab=React check=no
import { Dialog } from '@brishstack/primitives/react';

export const App = () => (
  <Dialog.Root>
    <Dialog.Trigger>Send the order</Dialog.Trigger>
    <Dialog.Overlay className="behind" />
    <Dialog.Content className="panel">
      <Dialog.Title>Send it now?</Dialog.Title>
      <Dialog.Description>Assam, for Nadia.</Dialog.Description>
      <Dialog.Close>Send</Dialog.Close>
    </Dialog.Content>
  </Dialog.Root>
);
```

```tsx tab=Preact check=no
import { Dialog } from '@brishstack/primitives/preact';

export const App = () => (
  <Dialog.Root>
    <Dialog.Trigger>Send the order</Dialog.Trigger>
    <Dialog.Overlay className="behind" />
    <Dialog.Content className="panel">
      <Dialog.Title>Send it now?</Dialog.Title>
      <Dialog.Description>Assam, for Nadia.</Dialog.Description>
      <Dialog.Close>Send</Dialog.Close>
    </Dialog.Content>
  </Dialog.Root>
);
```

```vue tab=Vue check=no
<script setup lang="ts">
import { Dialog } from '@brishstack/primitives/vue';
</script>

<template>
  <Dialog.Root>
    <Dialog.Trigger>Send the order</Dialog.Trigger>
    <Dialog.Overlay class="behind" />
    <Dialog.Content class="panel">
      <Dialog.Title>Send it now?</Dialog.Title>
      <Dialog.Description>Assam, for Nadia.</Dialog.Description>
      <Dialog.Close>Send</Dialog.Close>
    </Dialog.Content>
  </Dialog.Root>
</template>
```

```tsx tab=Solid check=no
import { Dialog } from '@brishstack/primitives/solid';

export const App = () => (
  <Dialog.Root>
    <Dialog.Trigger>Send the order</Dialog.Trigger>
    <Dialog.Overlay class="behind" />
    <Dialog.Content class="panel">
      <Dialog.Title>Send it now?</Dialog.Title>
      <Dialog.Description>Assam, for Nadia.</Dialog.Description>
      <Dialog.Close>Send</Dialog.Close>
    </Dialog.Content>
  </Dialog.Root>
);
```

```svelte tab=Svelte check=no
<script lang="ts">
import { Dialog } from '@brishstack/primitives/svelte';
</script>

<Dialog.Root>
  <Dialog.Trigger>Send the order</Dialog.Trigger>
  <Dialog.Overlay class="behind" />
  <Dialog.Content class="panel">
    <Dialog.Title>Send it now?</Dialog.Title>
    <Dialog.Description>Assam, for Nadia.</Dialog.Description>
    <Dialog.Close>Send</Dialog.Close>
  </Dialog.Content>
</Dialog.Root>
```

```ts tab=Angular check=no
import { Component } from '@angular/core';
import { Dialog } from '@brishstack/primitives/angular';

@Component({
  selector: 'app-root',
  imports: [Dialog],
  template: `
    <ng-container bsDialog>
      <button bsDialogTrigger>Send the order</button>
      <div *bsDialogOverlay class="behind"></div>
      <div *bsDialogContent class="panel">
        <h2 bsDialogTitle>Send it now?</h2>
        <p bsDialogDescription>Assam, for Nadia.</p>
        <button bsDialogClose>Send</button>
      </div>
    </ng-container>
  `,
})
export class App {}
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

Each component runs in Chromium, Firefox and WebKit, with real keys and real focus, and passes the automatic check of axe. On a real phone, only three have been tried by hand so far, and none with a screen reader.

[What we run](https://github.com/BrishStack/primitives/tree/main/test/browser)

| | |
| --- | --- |
| Chromium, Firefox, WebKit | in every test run |
| Automatic accessibility check (axe) | in every test run |
| VoiceOver, NVDA, TalkBack by hand | not yet |
| Android phone, Chrome, by hand | combobox, dialog and slider |
| iPhone and tablets by hand | not yet |

## Goes with

In another framework, primitives is all you need. In BrishStack it goes with these.

- [The signals it is made of](https://js.brishstack.com) `js`
- [Classes that follow the state of a part](https://css.brishstack.com) `css`
- [The same behaviour with a finished look](https://ui.brishstack.com) `ui`

## Your design, without its hardest week

Start with a dialog. The first guide takes you from an empty file to one that works with every key.

[Get started](/docs/start) [See all components](/docs/components)
