# 3. Finished parts

A desk needs new orders. That means a button, a window over the page, a form, and an answer when something is missing. All of these are ready in `ui`.

```tsx src/app.tsx live height=440
import { For, memo, signal } from '@brishstack/js';
import { Badge } from '@brishstack/ui/badge';
import { Button } from '@brishstack/ui/button';
import { Dialog } from '@brishstack/ui/dialog';
import { FormField } from '@brishstack/ui/form-field';

type Order = { name: string; tea: string; total: number; sent: boolean };

const [orders, setOrders] = signal<Order[]>([
  { name: 'Nadia Rahman', tea: 'Darjeeling', total: 36, sent: false },
  { name: 'Jonas Weber', tea: 'Assam', total: 14, sent: false },
  { name: 'Mei Tanaka', tea: 'Sylhet green', total: 64, sent: true },
]);

const NewOrder = () => {
  const [open, setOpen] = signal(false);
  const [problem, setProblem] = signal('');

  const save = (event: SubmitEvent) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget as HTMLFormElement);
    const name = String(form.get('name')).trim();
    if (!name) return setProblem('Write the name of the customer.');
    setOrders([{ name, tea: 'Assam', total: 14, sent: false }, ...orders()]);
    setProblem('');
    setOpen(false);
  };

  return (
    <Dialog.Root open={open()} onOpenChange={setOpen}>
      <Dialog.Trigger as={Button} variant="primary" size="sm">
        New order
      </Dialog.Trigger>
      <Dialog.Content size="sm">
        <Dialog.Title>New order</Dialog.Title>
        <Dialog.Description>One bag of Assam, €14.</Dialog.Description>
        <form onSubmit={save} class="grid gap-4">
          <FormField label="Customer" name="name" error={problem() || undefined} />
          <Button type="submit" variant="primary">
            Add the order
          </Button>
        </form>
      </Dialog.Content>
    </Dialog.Root>
  );
};

export default () => {
  const total = memo(() => orders().reduce((sum, order) => sum + order.total, 0));

  return (
    <section class="card w-full max-w-xl">
      <div class="flex items-center justify-between px-5 py-4">
        <h2 class="text-xl font-semibold">Orders</h2>
        <NewOrder />
      </div>
      <ul>
        <For each={orders()}>
          {(order) => (
            <li class="flex items-center gap-4 border-t border-line px-5 py-3">
              <div class="flex-1">
                <p class="font-semibold">{order.name}</p>
                <p class="text-quiet">{order.tea}</p>
              </div>
              <Badge variant={order.sent ? 'success' : 'info'}>
                {order.sent ? 'Sent' : 'New'}
              </Badge>
              <span class="w-12 text-end tabular-nums">€{order.total}</span>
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

Open the dialog and press "Add the order" with an empty field. Then write a name.

On your machine this needs `ui`, `primitives` and `icons`, and one line in `src/app.css`: `@import "@brishstack/ui/theme.css";` below the first import. [Set up ui](https://ui.brishstack.com/docs)

## What you did not have to write

- The focus goes into the dialog and comes back to the button.
- Escape and a click beside it close it. The page behind it cannot be reached meanwhile.
- `FormField` joins the label, the field and the error, so that a screen reader says them together.

## A list is changed by making a new one

`setOrders([…, ...orders()])` gives the signal a new list. Adding to the old one with `push` would change nothing on the page: the signal would still hold the same list, and would not notice.

## The type

`signal<Order[]>` says what is in the list. Now your editor knows `order.total`, and tells you when you write `order.totel`.

## Try this

Let the form ask for the tea too. A [Select](https://ui.brishstack.com/docs/select) or a [RadioGroup](https://ui.brishstack.com/docs/radio-group) takes a `name` like the field does.
