import { For, memo, signal } from '@brishstack/js';
import { InboxIcon, LeafIcon, MoreHorizontalIcon, TruckIcon } from '@brishstack/icons/jsx';
import { Badge } from '@brishstack/ui/badge';
import { Button } from '@brishstack/ui/button';
import { DropdownMenu } from '@brishstack/ui/dropdown-menu';

const packages = [
  ['js', 'The bags, the prices and the total: only the numbers that change are written again.', 'oklch(53% .189 257)', 'J'],
  ['ui', 'The buttons, the labels and the menus, finished and in one look.', 'oklch(53% .224 338)', 'U'],
  ['primitives', 'What a menu does: open it, use the arrow keys, press Escape.', 'oklch(53% .224 295)', 'P'],
  ['icons', 'Every sign, from one set.', 'oklch(53% .108 88)', 'I'],
  ['router', 'The three links at the side, each an address of its own.', 'oklch(53% .167 145)', 'R'],
  ['css', 'The space, the lines and the columns, written as classes.', 'oklch(53% .09 195)', 'C'],
] as const;
const start = [
  { id: 1042, name: 'Nadia Rahman', tea: 'Darjeeling', price: 18, bags: 2, state: 'New' },
  { id: 1041, name: 'Jonas Weber', tea: 'Assam', price: 14, bags: 1, state: 'Packed' },
  { id: 1040, name: 'Mei Tanaka', tea: 'Sylhet green', price: 16, bags: 4, state: 'Sent' },
];

export default () => {
  const [shown, setShown] = signal(0);
  const [bags, setBags] = signal(start.map((each) => each.bags));
  const [place, setPlace] = signal('Orders');
  const total = memo(() => start.reduce((sum, { price }, i) => sum + price * bags()[i]!, 0));
  const change = (i: number, by: number) => setBags(bags().map((n, at) => (at === i ? Math.max(1, n + by) : n)));
  // A line around each thing that the chosen package makes.
  const by = (name: string) => (packages[shown()]![0] === name ? 'outline-2 outline-offset-3 outline-(--now) rounded-sm' : '');
  return (
    <div class="w-full grid gap-4" style={`--now:light-dark(${packages[shown()]![2]}, color-mix(in oklab, ${packages[shown()]![2]} 70%, white))`}>
      <div class="flex flex-col items-center gap-2.5">
        <div class="glass-dock" role="group" aria-label="Show what a package makes">
          <For each={packages}>
            {([name, , colour], i) => (
              <button type="button" aria-pressed={String(shown() === i())} onClick={() => setShown(i())}>
                <span class="size-2.5 shrink-0" style={`background:${colour};border-radius:50% 50% 0 50%;transform:rotate(45deg)`} />{name}
              </button>
            )}
          </For>
        </div>
        <p role="status" class="text-center text-sm text-quiet">{packages[shown()]![1]}</p>
      </div>
      <div class={`grid overflow-hidden rounded-panel rounded-ee-corner border border-line bg-surface sm:grid-cols-[11rem_1fr] ${packages[shown()]![0] === 'css' ? 'outline-2 outline-offset-3 outline-(--now) [&_*]:outline [&_*]:outline-1 [&_*]:outline-dashed [&_*]:outline-(--now)' : ''}`}>
        <nav aria-label="Tea shop" class="flex gap-1 border-line p-3 max-sm:border-b sm:flex-col sm:border-e">
          <For each={[['Orders', InboxIcon], ['Stock', LeafIcon], ['Delivery', TruckIcon]] as const}>
            {([name, Sign]) => (
              <button type="button" aria-current={place() === name ? 'page' : undefined} onClick={() => setPlace(name)} class={`flex min-h-10 cursor-pointer items-center gap-2.5 rounded-row px-3 text-base text-quiet aria-[current]:bg-soft aria-[current]:text-ink ${by('router')}`}>
                <span class={`contents max-sm:hidden`}><span class={`grid ${by('icons')}`}><Sign /></span></span>{name}
              </button>
            )}
          </For>
        </nav>
        <div class="min-w-0">
          <div class="flex items-center justify-between gap-3 px-5 py-4">
            <p class="text-xl font-semibold">{place()}</p>
            <span class={by('ui')}><Button size="sm">New order</Button></span>
          </div>
          <For each={start}>
            {(order, i) => (
              <div class="flex items-center gap-4 border-t border-line px-5 py-3.5 text-base">
                <div class="min-w-0 flex-1"><p class="font-semibold">{order.name}</p><p class="text-quiet">{order.tea}</p></div>
                <span class={`max-md:hidden ${by('ui')}`}><Badge variant={order.state === 'New' ? 'info' : order.state === 'Sent' ? 'success' : undefined}>{order.state}</Badge></span>
                <div class="flex items-center gap-2">
                  <span class={`max-sm:hidden ${by('ui')}`}><Button size="sm" variant="outline" aria-label={`One bag less for ${order.name}`} onClick={() => change(i(), -1)}>−</Button></span>
                  <span class={`w-6 text-center tabular-nums ${by('js')}`}>{bags()[i()]}</span>
                  <span class={by('ui')}><Button size="sm" variant="outline" aria-label={`One bag more for ${order.name}`} onClick={() => change(i(), 1)}>+</Button></span>
                </div>
                <span class={`w-14 text-end tabular-nums ${by('js')}`}>€{order.price * bags()[i()]!}</span>
                <span class={by('primitives')}>
                  <DropdownMenu.Root>
                    <DropdownMenu.Trigger as={Button} size="sm" variant="ghost" aria-label={`Actions for ${order.name}`}><span class={`grid ${by('icons')}`}><MoreHorizontalIcon /></span></DropdownMenu.Trigger>
                    <DropdownMenu.Content><DropdownMenu.Item>Mark as packed</DropdownMenu.Item><DropdownMenu.Item>Print the label</DropdownMenu.Item></DropdownMenu.Content>
                  </DropdownMenu.Root>
                </span>
              </div>
            )}
          </For>
          <div class="flex justify-between border-t border-line px-5 py-4 text-lg font-semibold"><span>Total</span><span class={`tabular-nums ${by('js')}`}>€{total()}</span></div>
        </div>
      </div>
    </div>
  );
};
