# Styling

The parts have no styles. They say what state they are in, and your CSS does the rest.

## Follow the state

A part sets `data-` attributes on its element. This switch has only classes:

```tsx live
import { Switch } from '@brishstack/primitives/switch';

export default () => (
  <Switch.Root
    aria-label="Gift wrap"
    class="flex h-8 w-14 cursor-pointer rounded-full bg-edge p-1 transition-colors data-[state=checked]:bg-success"
  >
    <Switch.Thumb class="size-6 rounded-full bg-white transition-transform data-[state=checked]:translate-x-6" />
  </Switch.Root>
);
```

In plain CSS it is the same attribute:

```css
.switch[data-state="checked"] {
  background: green;
}
```

The names you meet most:

| Attribute | On |
| --- | --- |
| `data-state="open"`, `"closed"` | what opens: dialogs, menus, sections |
| `data-state="checked"`, `"unchecked"` | what is chosen: a checkbox, an option |
| `data-disabled` | what cannot be used now |
| `data-invalid` | a field with a mistake |

The guide of a component lists all of its own, and [every name](reference.md#attributes-for-your-styles) has them in one table.

## Another element

`as` draws another tag, or a component of yours. `render` gives you the attributes, and you draw:

```tsx
import { Dialog } from '@brishstack/primitives/dialog';

export const Both = () => (
  <>
    <Dialog.Title as="h1">Settings</Dialog.Title>
    <Dialog.Close render={(props) => <button {...props} class="my-button" />}>
      Done
    </Dialog.Close>
  </>
);
```

## In and out

A part that closes stays on the page until its movement has ended. So a style for each state is enough:

```css
.window {
  transition: opacity 200ms;
}
.window[data-state="closed"] {
  opacity: 0;
}
```

[Movement](/docs/movement) has the rest: where something comes from, sections that grow, and what does not wait.

## Your handler goes first

You can listen to any event of a part. To stop what the part would do, call `preventDefault()`:

```tsx
import { Dialog } from '@brishstack/primitives/dialog';

export const Careful = () => (
  <Dialog.Trigger
    onClick={(event) => {
      if (!navigator.onLine) event.preventDefault();
    }}
  >
    Send
  </Dialog.Trigger>
);
```
