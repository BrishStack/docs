import { InboxIcon, LeafIcon, TrashIcon, TruckIcon } from '@brishstack/icons/jsx';
import { For, memo, Show, signal } from '@brishstack/js';
import { ToggleGroup } from '@brishstack/primitives/toggle-group';
import { createRouter, Link, memory, Outlet, RouterView, route } from '@brishstack/router';
import { Badge } from '@brishstack/ui/badge';
import { Button } from '@brishstack/ui/button';
import { Dialog } from '@brishstack/ui/dialog';
import { EmptyState } from '@brishstack/ui/empty-state';
import { FormField } from '@brishstack/ui/form-field';
import { IconButton } from '@brishstack/ui/icon-button';

type Order = { name: string; tea: string; total: number; state: 'New' | 'Sent' };
const stock = [
  { name: 'Assam', bags: 42 },
  { name: 'Darjeeling', bags: 7 },
  { name: 'Sylhet green', bags: 19 },
];
const [orders, setOrders] = signal<Order[]>([
  { name: 'Nadia Rahman', tea: 'Darjeeling', total: 36, state: 'New' },
  { name: 'Jonas Weber', tea: 'Assam', total: 14, state: 'New' },
  { name: 'Mei Tanaka', tea: 'Sylhet green', total: 64, state: 'Sent' },
]);

const NewOrder = () => {
  const [open, setOpen] = signal(false);
  const [problem, setProblem] = signal('');
  const save = (event: SubmitEvent) => {
    event.preventDefault();
    const name = String(new FormData(event.currentTarget as HTMLFormElement).get('name')).trim();
    if (!name) return setProblem('Write the name of the customer.');
    setOrders([{ name, tea: 'Assam', total: 14, state: 'New' }, ...orders()]);
    setProblem('');
    setOpen(false);
  };
  return (
    <Dialog.Root open={open()} onOpenChange={setOpen}>
      <Dialog.Trigger as={Button} variant="primary" size="sm">New order</Dialog.Trigger>
      <Dialog.Content size="sm">
        <Dialog.Title>New order</Dialog.Title>
        <Dialog.Description>One bag of Assam, €14.</Dialog.Description>
        <form onSubmit={save} class="grid gap-4">
          <FormField label="Customer" name="name" error={problem() || undefined} />
          <Button type="submit" variant="primary">Add the order</Button>
        </form>
      </Dialog.Content>
    </Dialog.Root>
  );
};

const tag =
  'cursor-pointer rounded-s-full rounded-e-md border-2 border-turmeric-600 py-1 ps-4 pe-3 text-base ' +
  'data-[state=on]:bg-turmeric-300 data-[state=on]:font-semibold data-[state=on]:text-black';

const Orders = () => {
  const [state, setState] = signal('All');
  const shown = memo(() => orders().filter((order) => state() === 'All' || order.state === state()));
  const total = memo(() => shown().reduce((sum, order) => sum + order.total, 0));
  return (
    <>
      <div class="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <ToggleGroup.Root aria-label="Show orders" type="single" value={state()} onValueChange={(value) => setState(value || 'All')} class="flex gap-2">
          <For each={['All', 'New', 'Sent']}>{(name) => <ToggleGroup.Item value={name} class={tag}>{name}</ToggleGroup.Item>}</For>
        </ToggleGroup.Root>
        <NewOrder />
      </div>
      <Show
        when={shown().length}
        fallback={
          <EmptyState.Root>
            <LeafIcon />
            <EmptyState.Title>Nothing to do here</EmptyState.Title>
            <EmptyState.Description>Time for a cup of your own.</EmptyState.Description>
          </EmptyState.Root>
        }
      >
        <ul>
          <For each={shown()}>
            {(order) => (
              <li class="flex items-center gap-4 border-t border-line px-5 py-3">
                <div class="min-w-0 flex-1">
                  <p class="font-semibold">{order.name}</p>
                  <p class="text-quiet">{order.tea}</p>
                </div>
                <span class="max-sm:hidden">
                  <Badge variant={order.state === 'Sent' ? 'success' : 'info'}>
                    {order.state === 'Sent' ? <TruckIcon /> : <InboxIcon />}
                    {order.state}
                  </Badge>
                </span>
                <span class="w-10 text-end tabular-nums">€{order.total}</span>
                <IconButton label={`Delete the order of ${order.name}`} variant="ghost" onClick={() => setOrders(orders().filter((each) => each !== order))}>
                  <TrashIcon />
                </IconButton>
              </li>
            )}
          </For>
        </ul>
        <p class="flex justify-between border-t border-line px-5 py-4 font-semibold">
          Total <span class="tabular-nums">€{total()}</span>
        </p>
      </Show>
    </>
  );
};

const Stock = () => (
  <ul>
    <For each={stock}>
      {(tea) => (
        <li class="flex justify-between border-t border-line px-5 py-3 first:border-t-0">
          {tea.name} <span class="tabular-nums">{tea.bags} bags</span>
        </li>
      )}
    </For>
  </ul>
);

const tab = 'rounded-row px-3 py-2 aria-[current]:bg-soft aria-[current]:font-semibold';
const Desk = () => (
  <section class="card w-full max-w-2xl">
    <nav aria-label="Desk" class="flex gap-1 border-b border-line p-3">
      <Link to="/" class={tab}>Orders</Link>
      <Link to="/stock" class={tab}>Stock</Link>
    </nav>
    <Outlet />
  </section>
);

const router = createRouter({
  history: memory('/'),
  routes: [
    route('/', {
      view: Desk,
      children: [route('/', { view: Orders, title: 'Orders' }), route('/stock', { view: Stock, title: 'Stock' })],
    }),
  ],
});

export default () => <RouterView router={router} />;
