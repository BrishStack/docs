# 5. A part of your own

The shop wants a filter that looks like the tags on its tea tins. `ui` has nothing like it. So take the behaviour from `primitives` and give it a look of your own.

```tsx src/app.tsx live height=400
import { For, memo, signal } from '@brishstack/js';
import { ToggleGroup } from '@brishstack/primitives/toggle-group';

const orders = [
  { name: 'Nadia Rahman', tea: 'Darjeeling', state: 'New' },
  { name: 'Jonas Weber', tea: 'Assam', state: 'Packed' },
  { name: 'Mei Tanaka', tea: 'Sylhet green', state: 'Sent' },
  { name: 'Tomás Silva', tea: 'Assam', state: 'New' },
];

const tag =
  'cursor-pointer rounded-s-full rounded-e-md border-2 border-turmeric-600 py-1.5 ps-4 pe-3 ' +
  'data-[state=on]:bg-turmeric-300 data-[state=on]:font-semibold data-[state=on]:text-black';

export default () => {
  const [state, setState] = signal('All');
  const shown = memo(() =>
    orders.filter((order) => state() === 'All' || order.state === state()),
  );

  return (
    <section class="card w-full max-w-xl">
      <ToggleGroup.Root
        aria-label="Show orders"
        type="single"
        value={state()}
        onValueChange={(value) => setState(value || 'All')}
        class="flex flex-wrap gap-2 px-5 py-4"
      >
        <For each={['All', 'New', 'Packed', 'Sent']}>
          {(name) => (
            <ToggleGroup.Item value={name} class={tag}>
              {name}
            </ToggleGroup.Item>
          )}
        </For>
      </ToggleGroup.Root>
      <ul>
        <For each={shown()}>
          {(order) => (
            <li class="flex items-center gap-4 border-t border-line px-5 py-3">
              <p class="flex-1 font-semibold">{order.name}</p>
              <p class="text-quiet">{order.tea}</p>
            </li>
          )}
        </For>
      </ul>
    </section>
  );
};
```

Click a tag. Then use the keyboard: Tab goes to the tags as one stop, the arrows move between them, and Space chooses.

## Behaviour without a look

A primitive draws plain elements and gives them their roles, keys and states. The rest is yours. It writes its state into the markup, and your classes read it from there:

- `data-[state=on]:bg-turmeric-300` counts only for the tag that is chosen.
- Pressing a chosen tag again lets go of it. Then `onValueChange` gives an empty text, and we go back to `All`.

## When to use which

Take `ui` for whatever is not special in your product, which is most of it. Take a primitive for the few parts that should be yours. [All 45 of them](https://primitives.brishstack.com/docs/components)

## Try this

Say how many orders are shown. Put `{shown().length} orders` into a `<p role="status">` below the tags. With that role, a screen reader says the number each time it changes.
