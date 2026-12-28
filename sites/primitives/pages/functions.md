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
- Often the attributes for each element: `getTriggerProps()`. They hold the `aria-` attributes, the ids that belong together, and the handlers.

Some give only the state and the actions, because the rest depends on the elements. `createSelect()` is one: it knows the value and whether the list is open. Then the names and the keys are your work. The types tell which you have.

## When to use it

Rarely. The parts take any tag, any class and [your own component](styling.md#another-element), and they cannot forget an attribute. Take the function when an element of theirs is in your way.

Separator, Label, VisuallyHidden, AspectRatio, ScrollArea, Portal and DirectionProvider have no state, and so no function.
