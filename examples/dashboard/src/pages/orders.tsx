import { SearchIcon } from '@brishstack/icons/jsx';
import { For, Show, signal } from '@brishstack/js';
import { Link, Outlet, useRouter, type ViewProps } from '@brishstack/router';
import { Badge } from '@brishstack/ui/badge';
import { Button } from '@brishstack/ui/button';
import { Checkbox } from '@brishstack/ui/checkbox';
import { EmptyState } from '@brishstack/ui/empty-state';
import { Heading } from '@brishstack/ui/heading';
import { Pagination } from '@brishstack/ui/pagination';
import { SearchInput } from '@brishstack/ui/search-input';
import { Select } from '@brishstack/ui/select';
import { Table } from '@brishstack/ui/table';
import { Text } from '@brishstack/ui/text';
import { live } from '../live.ts';
import { type getOrders, type Query, setState } from '../server.ts';
import { failed, toaster } from '../toaster.ts';
import { colour, count, money, timeOf } from '../words.ts';

/**
 * Changes a part of the filter in the address. What is empty stays out of it, and another filter begins at page 1.
 * It begins with the address that is on its way: while a list loads, `props.search` is still the old filter.
 */
function useFilter() {
  const router = useRouter();
  return (part: { [Name in keyof Query]?: string | number }, replace = false) => {
    const { next, location } = router.state;
    const now = Object.fromEntries(new URLSearchParams((next ?? location).search));
    const search = Object.entries({ ...now, page: 1, ...part }).filter(([name, value]) => value && !(name === 'page' && value === 1));
    router.go('/orders', { search: Object.fromEntries(search), replace });
  };
}

/** The filters. They stay while the list below them loads. */
export function Orders(props: ViewProps<'/orders', unknown, Query>) {
  const filter = useFilter();
  return (
    <>
      <Heading level={1}>Orders</Heading>
      <div class="flex flex-wrap gap-3">
        <SearchInput
          aria-label="Search orders"
          placeholder="Name or number"
          class="min-w-48 flex-1"
          value={props.search.words}
          onInput={(event) => filter({ words: event.currentTarget.value }, true)}
        />
        <Select.Root value={props.search.state || 'all'} onValueChange={(state) => filter({ state: state === 'all' ? '' : state })}>
          <Select.Trigger aria-label="State" class="w-44 max-sm:w-full" />
          <Select.Content>
            <Select.Item value="all">All states</Select.Item>
            <Select.Item value="open">Open</Select.Item>
            <Select.Item value="New">New</Select.Item>
            <Select.Item value="Late">Late</Select.Item>
            <Select.Item value="Sent">Sent</Select.Item>
            <Select.Item value="Refunded">Refunded</Select.Item>
          </Select.Content>
        </Select.Root>
      </div>
      <Outlet />
    </>
  );
}

type Found = Awaited<ReturnType<typeof getOrders>>;

export function OrderList(props: ViewProps<'/', Found, Query>) {
  const router = useRouter();
  const filter = useFilter();
  const [marked, setMarked] = signal<number[]>([]);
  const [sending, setSending] = signal(false);

  const open = () => props.data.list.filter(({ state }) => state === 'New' || state === 'Late').map(({ id }) => id);
  // Only what is in sight: nobody should send an order that they no longer see.
  const chosen = () => open().filter((id) => marked().includes(id));
  const arrived = () => (live.now?.arrived ?? 0) - props.data.arrived;
  const order = () => ({ most: 'descending', least: 'ascending' })[props.search.sort] as 'ascending' | 'descending' | undefined;

  const send = async () => {
    const ids = chosen();
    setSending(true);
    try {
      await setState(ids, 'Sent');
      setMarked([]);
      toaster.add({ title: `${count(ids.length, 'order')} marked as sent`, variant: 'success' });
      router.reload();
    } catch (error) {
      failed('Nothing was marked as sent', error);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <div class="flex min-h-9 flex-wrap items-center gap-3">
        <Text role="status" tone="quiet" class="me-auto">
          {chosen().length ? `${chosen().length} chosen` : count(props.data.count, 'order')}
        </Text>
        <Show when={arrived() > 0}>
          <Button size="sm" variant="soft" onClick={() => router.reload()}>
            Show {count(arrived(), 'new order')}
          </Button>
        </Show>
        <Show when={chosen().length}>
          <Button size="sm" variant="primary" loading={sending()} onClick={send}>
            Mark as sent
          </Button>
        </Show>
      </div>
      <Show
        when={props.data.list.length}
        fallback={
          <EmptyState.Root>
            <SearchIcon />
            <EmptyState.Title>No order fits</EmptyState.Title>
            <EmptyState.Description>Try fewer letters, or look in all states.</EmptyState.Description>
            <EmptyState.Actions>
              <Button as={Link} to="/orders">
                Show all orders
              </Button>
            </EmptyState.Actions>
          </EmptyState.Root>
        }
      >
        <Table.Root aria-label="Orders">
          <Table.Header>
            <Table.Row>
              <Table.Head class="w-0 pe-0">
                <Checkbox
                  aria-label="Choose all open orders"
                  disabled={!open().length}
                  checked={chosen().length > 0 && (chosen().length === open().length || 'indeterminate')}
                  onCheckedChange={(on) => setMarked(on ? open() : [])}
                />
              </Table.Head>
              <Table.Head>Order</Table.Head>
              <Table.Head class="max-sm:hidden">Placed</Table.Head>
              <Table.Head>State</Table.Head>
              <Table.Head aria-sort={order()} class="text-end">
                <button
                  type="button"
                  class="cursor-pointer font-[inherit] underline-offset-4 hover:underline"
                  onClick={() => filter({ sort: props.search.sort === 'most' ? 'least' : 'most' })}
                >
                  Total <span aria-hidden="true">{order() ? (order() === 'ascending' ? '↑' : '↓') : '↕'}</span>
                </button>
              </Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <For each={props.data.list}>
              {(one) => (
                <Table.Row data-selected={chosen().includes(one.id) ? '' : undefined}>
                  <Table.Cell class="w-0 pe-0">
                    <Show when={open().includes(one.id)}>
                      <Checkbox
                        aria-label={`Choose order ${one.id}`}
                        checked={marked().includes(one.id)}
                        onCheckedChange={(on) =>
                          setMarked(on ? [...marked(), one.id] : marked().filter((id) => id !== one.id))
                        }
                      />
                    </Show>
                  </Table.Cell>
                  <Table.Cell>
                    <Link to="/orders/:id" params={{ id: one.id }} class="font-semibold underline-offset-4 hover:underline">
                      {one.name}
                    </Link>
                    <span class="block text-quiet">{one.id}</span>
                  </Table.Cell>
                  <Table.Cell class="whitespace-nowrap text-quiet max-sm:hidden">{timeOf(one.at)}</Table.Cell>
                  <Table.Cell>
                    <Badge variant={colour[one.state]}>{one.state}</Badge>
                  </Table.Cell>
                  <Table.Cell class="text-end">{money(one.total)}</Table.Cell>
                </Table.Row>
              )}
            </For>
          </Table.Body>
        </Table.Root>
      </Show>
      <Show when={props.data.pages > 1}>
        <Pagination count={props.data.pages} page={props.search.page} onPageChange={(page) => filter({ page })} />
      </Show>
    </>
  );
}
