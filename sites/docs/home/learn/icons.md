# 4. Icons

A sign is found faster than a word, once people know it. Three places here are worth one: the state of an order, a button in each row, and the empty list.

```tsx src/app.tsx live height=390
import { CheckIcon, LeafIcon, TrashIcon, TruckIcon } from '@brishstack/icons/jsx';
import { For, Show, signal } from '@brishstack/js';
import { Badge } from '@brishstack/ui/badge';
import { EmptyState } from '@brishstack/ui/empty-state';
import { IconButton } from '@brishstack/ui/icon-button';

const [orders, setOrders] = signal([
  { name: 'Nadia Rahman', tea: 'Darjeeling', sent: false },
  { name: 'Jonas Weber', tea: 'Assam', sent: false },
  { name: 'Mei Tanaka', tea: 'Sylhet green', sent: true },
]);

export default () => (
  <section class="card w-full max-w-xl">
    <h2 class="px-5 py-4 text-xl font-semibold">Orders</h2>
    <Show
      when={orders().length}
      fallback={
        <EmptyState.Root>
          <LeafIcon />
          <EmptyState.Title>All orders are done</EmptyState.Title>
          <EmptyState.Description>Time for a cup of your own.</EmptyState.Description>
        </EmptyState.Root>
      }
    >
      <ul>
        <For each={orders()}>
          {(order) => (
            <li class="flex items-center gap-4 border-t border-line px-5 py-3">
              <div class="flex-1">
                <p class="font-semibold">{order.name}</p>
                <p class="text-quiet">{order.tea}</p>
              </div>
              <Badge variant={order.sent ? 'success' : 'info'}>
                {order.sent ? <TruckIcon /> : <CheckIcon />}
                {order.sent ? 'Sent' : 'Packed'}
              </Badge>
              <IconButton
                label={`Delete the order of ${order.name}`}
                variant="ghost"
                onClick={() => setOrders(orders().filter((each) => each !== order))}
              >
                <TrashIcon />
              </IconButton>
            </li>
          )}
        </For>
      </ul>
    </Show>
  </section>
);
```

Delete all three to see the empty list.

## An icon is a letter

It is as large as the text around it and has its colour. That is why the ones in the badges are small and coloured, and nobody had to say so. For a larger one, give it `size={24}` or a class.

## A button needs a name

Beside a word, an icon is only decoration, and a screen reader skips it. When it stands alone, the button needs words that can be heard. `IconButton` insists on a `label`. "Delete the order of Nadia Rahman" is better than "Delete": three buttons with the same name are no help.

## `Show` chooses

`Show` draws its content while `when` is true, and `fallback` otherwise. An empty list is a place where people wonder whether something is broken. Say why it is empty.

## Try this

Find a better sign for "Packed" among [all 304](https://icons.brishstack.com/docs/all).
