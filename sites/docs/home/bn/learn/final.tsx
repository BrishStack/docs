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

type Order = { name: string; tea: string; total: number; state: 'নতুন' | 'পাঠানো' };
const stock = [
  { name: 'আসাম', bags: 42 },
  { name: 'দার্জিলিং', bags: 7 },
  { name: 'সিলেট গ্রিন', bags: 19 },
];
const [orders, setOrders] = signal<Order[]>([
  { name: 'নাদিয়া রহমান', tea: 'দার্জিলিং', total: 360, state: 'নতুন' },
  { name: 'তানভীর হাসান', tea: 'আসাম', total: 140, state: 'নতুন' },
  { name: 'মেহজাবিন আলম', tea: 'সিলেট গ্রিন', total: 640, state: 'পাঠানো' },
]);

const NewOrder = () => {
  const [open, setOpen] = signal(false);
  const [problem, setProblem] = signal('');
  const save = (event: SubmitEvent) => {
    event.preventDefault();
    const name = String(new FormData(event.currentTarget as HTMLFormElement).get('name')).trim();
    if (!name) return setProblem('কাস্টমারের নাম লিখুন।');
    setOrders([{ name, tea: 'আসাম', total: 140, state: 'নতুন' }, ...orders()]);
    setProblem('');
    setOpen(false);
  };
  return (
    <Dialog.Root open={open()} onOpenChange={setOpen}>
      <Dialog.Trigger as={Button} variant="primary" size="sm">নতুন অর্ডার</Dialog.Trigger>
      <Dialog.Content size="sm">
        <Dialog.Title>নতুন অর্ডার</Dialog.Title>
        <Dialog.Description>এক প্যাকেট আসাম, ৳140।</Dialog.Description>
        <form onSubmit={save} class="grid gap-4">
          <FormField label="কাস্টমার" name="name" error={problem() || undefined} />
          <Button type="submit" variant="primary">অর্ডার যোগ করুন</Button>
        </form>
      </Dialog.Content>
    </Dialog.Root>
  );
};

const tag =
  'cursor-pointer rounded-s-full rounded-e-md border-2 border-turmeric-600 py-1 ps-4 pe-3 text-base ' +
  'data-[state=on]:bg-turmeric-300 data-[state=on]:font-semibold data-[state=on]:text-black';

const Orders = () => {
  const [state, setState] = signal('সব');
  const shown = memo(() => orders().filter((order) => state() === 'সব' || order.state === state()));
  const total = memo(() => shown().reduce((sum, order) => sum + order.total, 0));
  return (
    <>
      <div class="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <ToggleGroup.Root aria-label="অর্ডার ফিল্টার" type="single" value={state()} onValueChange={(value) => setState(value || 'সব')} class="flex gap-2">
          <For each={['সব', 'নতুন', 'পাঠানো']}>{(name) => <ToggleGroup.Item value={name} class={tag}>{name}</ToggleGroup.Item>}</For>
        </ToggleGroup.Root>
        <NewOrder />
      </div>
      <Show
        when={shown().length}
        fallback={
          <EmptyState.Root>
            <LeafIcon />
            <EmptyState.Title>এখানে কোনো কাজ নেই</EmptyState.Title>
            <EmptyState.Description>এবার নিজের জন্য এক কাপ চা হোক।</EmptyState.Description>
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
                  <Badge variant={order.state === 'পাঠানো' ? 'success' : 'info'}>
                    {order.state === 'পাঠানো' ? <TruckIcon /> : <InboxIcon />}
                    {order.state}
                  </Badge>
                </span>
                <span class="w-10 text-end tabular-nums">৳{order.total}</span>
                <IconButton label={`অর্ডার মুছুন: ${order.name}`} variant="ghost" onClick={() => setOrders(orders().filter((each) => each !== order))}>
                  <TrashIcon />
                </IconButton>
              </li>
            )}
          </For>
        </ul>
        <p class="flex justify-between border-t border-line px-5 py-4 font-semibold">
          মোট <span class="tabular-nums">৳{total()}</span>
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
          {tea.name} <span class="tabular-nums">{tea.bags} প্যাকেট</span>
        </li>
      )}
    </For>
  </ul>
);

const tab = 'rounded-row px-3 py-2 aria-[current]:bg-soft aria-[current]:font-semibold';
const Desk = () => (
  <section class="card w-full max-w-2xl">
    <nav aria-label="ডেস্ক" class="flex gap-1 border-b border-line p-3">
      <Link to="/" class={tab}>অর্ডার</Link>
      <Link to="/stock" class={tab}>স্টক</Link>
    </nav>
    <Outlet />
  </section>
);

const router = createRouter({
  history: memory('/'),
  routes: [
    route('/', {
      view: Desk,
      children: [route('/', { view: Orders, title: 'অর্ডার' }), route('/stock', { view: Stock, title: 'স্টক' })],
    }),
  ],
});

export default () => <RouterView router={router} />;
