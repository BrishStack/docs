# Change a component

Four ways, from a word to a copy of your own. Take the first that is enough.

## 1. The theme

When all of them should be different, change [the theme](/docs/theming). One value reaches every component:

```css src/app.css
@import "@brishstack/css";
@import "@brishstack/ui/theme.css";

@theme {
  --radius-control: 0.375rem;
}
```

## 2. A class

When one should be different, give it a class. Yours wins, in whatever order they stand:

```tsx live
import { Button } from '@brishstack/ui/button';

export default () => (
  <>
    <Button>As it comes</Button>
    <Button class="rounded-full px-9">With classes</Button>
  </>
);
```

A class can also set a value of the theme, for this one component and all that is inside it. That reaches parts that `class` does not, such as the box of a checkbox:

```tsx live
import { Checkbox } from '@brishstack/ui/checkbox';
import { NumberInput } from '@brishstack/ui/number-input';

export default () => (
  <>
    <Checkbox defaultChecked class="[--color-on-primary:white] [--color-primary:#0f766e]">
      Another colour
    </Checkbox>
    <NumberInput aria-label="Tickets" defaultValue={2} class="w-32 [--radius-control:0px]" />
  </>
);
```

Each guide lists the values its component uses, under "Change its look".

Do you use the same change in many places? Make a component of it:

```tsx
import type { Renderable } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';

export const Pill = (props: { children: Renderable }) => (
  <Button class="rounded-full px-9">{props.children}</Button>
);
```

## 3. Another element

`as` draws a part as something else, and takes what that takes. Here the trigger of a dialog is a red button:

```tsx live
import { Button } from '@brishstack/ui/button';
import { Dialog } from '@brishstack/ui/dialog';

export default () => (
  <Dialog.Root>
    <Dialog.Trigger as={Button} variant="danger">Empty the basket</Dialog.Trigger>
    <Dialog.Content>
      <Dialog.Title>Empty the basket?</Dialog.Title>
      <Dialog.Footer>
        <Dialog.Close as={Button}>Keep it</Dialog.Close>
        <Dialog.Close as={Button} variant="danger">Empty it</Dialog.Close>
      </Dialog.Footer>
    </Dialog.Content>
  </Dialog.Root>
);
```

## 4. Your own copy

```sh
npx bsui add button date-picker
```

The source is now in your project, and you can change every line. The price: a copy does not get our fixes. More about it in [Commands](/docs/commands#own-a-component).
