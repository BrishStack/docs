# Only the function

The state and the attributes of a component, for markup that is all yours.

```tsx live
import { Show } from '@brishstack/js';
import { createCollapsible } from '@brishstack/primitives/collapsible';

export default () => {
  const more = createCollapsible();

  return (
    <div {...more.getRootProps()} class="w-64">
      <button {...more.getTriggerProps()} class="btn btn-outline">
        {more.open() ? 'Less' : 'More'} about Assam
      </button>
      <Show when={more.open()}>
        <p {...more.getContentProps()} class="mt-3">
          It grows in the north east of India, close to sea level.
        </p>
      </Show>
    </div>
  );
};
```

Each component that has a state comes with one: `createCollapsible()`, `createToggle()`, `createSelect()`, and so on, from the same import as its parts.

## What it gives

- The state, as functions to read: `more.open()`.
- What changes it: `more.setOpen(true)`.
- The attributes for each element: `getTriggerProps()`. They hold the `aria-` attributes, the ids that belong together, and the handlers.

For something that is there many times, such as an option or a day, you say which one: `getItemProps({ value: 'assam' })`, `getDayProps(date)`. The types tell what each needs.

The parts are made of these same functions, so a page of yours can do all that they do.

## When to use it

Rarely. The parts take any tag, any class and [your own component](styling.md#another-element), and they cannot forget an attribute. Take the function when an element of theirs is in your way.

Separator, Label, VisuallyHidden, AspectRatio, ScrollArea, Portal and DirectionProvider have no state, and so no function.
