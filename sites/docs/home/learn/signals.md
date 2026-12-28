# 2. Numbers that change

Now the orders become data. The page draws them from a list, and follows when a number changes.

```tsx src/app.tsx live height=430
import { For, memo, signal } from '@brishstack/js';

const orders = [
  { name: 'Nadia Rahman', tea: 'Darjeeling', price: 18, first: 2 },
  { name: 'Jonas Weber', tea: 'Assam', price: 14, first: 1 },
  { name: 'Mei Tanaka', tea: 'Sylhet green', price: 16, first: 4 },
].map(({ first, ...order }) => {
  const [bags, setBags] = signal(first);
  return { ...order, bags, setBags };
});

export default () => {
  const total = memo(() =>
    orders.reduce((sum, order) => sum + order.price * order.bags(), 0),
  );

  return (
    <section class="card w-full max-w-xl">
      <h2 class="px-5 py-4 text-xl font-semibold">Orders</h2>
      <ul>
        <For each={orders}>
          {(order) => (
            <li class="flex items-center gap-4 border-t border-line px-5 py-3">
              <div class="flex-1">
                <p class="font-semibold">{order.name}</p>
                <p class="text-quiet">{order.tea}</p>
              </div>
              <span class="tabular-nums">{order.bags()} ×</span>
              <button
                type="button"
                class="btn btn-sm"
                aria-label={`One more bag for ${order.name}`}
                onClick={() => order.setBags(order.bags() + 1)}
              >
                +
              </button>
              <span class="w-12 text-end tabular-nums">
                €{order.price * order.bags()}
              </span>
            </li>
          )}
        </For>
      </ul>
      <p class="flex justify-between border-t border-line px-5 py-4 font-semibold">
        Total <span class="tabular-nums">€{total()}</span>
      </p>
    </section>
  );
};
```

Press one of the buttons. The number and the price in that row change, and so does the total.

## A signal is a value that can be followed

`signal(2)` gives two functions. `bags()` reads the value, and `setBags(3)` sets it.

```ts
import { signal } from '@brishstack/js';

const [bags, setBags] = signal(2);
bags(); // 2
setBags(3);
bags(); // 3
```

What reads a signal inside the braces of JSX is written again when the signal changes. Only that: the component runs once, and the rows that did not change are left alone. So the brackets matter. `{order.bags()}` follows, and `{order.bags}` does not.

## A memo is worked out from others

`memo` keeps the result of a function until something it has read changes. You never write "and now add up the total again". It cannot be wrong, because there is nowhere to forget it.

## `For` draws a list

`For` calls your function once for each thing in the list and keeps the row as long as the thing is there. When a list grows, only the new row is made.

## Try this

Add a line below the total that says how many bags there are. It is one more `memo`.

[More about signals](https://js.brishstack.com/docs)
