# Your first component

A dialog in your own look, that opens, closes and keeps the focus where it belongs.

Nothing is installed yet? [Start](start.md) goes from an empty folder to a page that runs.

## Put the parts together

```tsx live
import { Dialog } from '@brishstack/primitives/dialog';

export default () => (
  <Dialog.Root>
    <Dialog.Trigger class="btn btn-primary">Send the order</Dialog.Trigger>
    <Dialog.Overlay class="fixed inset-0 z-10 bg-black/50" />
    <Dialog.Content class="card card-body fixed inset-0 z-10 m-auto h-fit w-80">
      <Dialog.Title class="card-title">Send it now?</Dialog.Title>
      <Dialog.Description>
        Two bags of Assam go to Nadia.
      </Dialog.Description>
      <Dialog.Close class="btn btn-primary">Send</Dialog.Close>
    </Dialog.Content>
  </Dialog.Root>
);
```

Open it with Enter, press Tab a few times, and close it with Escape. The focus stays inside, and then goes back to the button. You wrote none of that.

- `Root` holds the state. It draws nothing.
- `Trigger`, `Content` and the others are one element each. All that you give them goes on it: `class`, `id`, `onClick`.
- `Title` is needed: a screen reader reads it when the dialog opens. Without one, a warning in the console says so.

The classes are from [css](https://css.brishstack.com). Any other way of styling works as well.

## Only what you use

Each component has an import of its own, so a page loads only the ones it has.

```ts
import { Select } from '@brishstack/primitives/select';
import { Tooltip } from '@brishstack/primitives/tooltip';
```

## Next

- [Styling](styling.md): states, and moving in and out
- [Who keeps the state](/docs/state): the component, or you
- [Forms](/docs/forms): what is sent, and what must be filled in
- [All components](components.md): what each is for

Do you want them with a finished look? That is [ui](https://ui.brishstack.com).
