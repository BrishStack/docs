import { memo, signal } from '@brishstack/js';
import { Link, type ViewProps } from '@brishstack/router';
import { Avatar } from '@brishstack/ui/avatar';
import { Heading } from '@brishstack/ui/heading';
import { SearchInput } from '@brishstack/ui/search-input';
import { Text } from '@brishstack/ui/text';
import { VirtualList } from '@brishstack/ui/virtual-list';
import type { Customer } from '../server.ts';
import { count, money } from '../words.ts';

/** All ten thousand are here at once. Only those in sight are on the page. */
export function Customers(props: ViewProps<'/customers', Customer[]>) {
  const [words, setWords] = signal('');
  const found = memo(() => {
    const text = words().trim().toLowerCase();
    return text ? props.data.filter(({ name, town }) => `${name} ${town}`.toLowerCase().includes(text)) : props.data;
  });

  let list: HTMLElement | undefined;
  /** Another search begins at the top. */
  const search = (next: string) => {
    setWords(next);
    list?.scrollTo(0, 0);
  };

  return (
    <>
      <Heading level={1}>Customers</Heading>
      <SearchInput
        aria-label="Search customers"
        placeholder="Name or town"
        value={words()}
        onInput={(event) => search(event.currentTarget.value)}
      />
      <Text role="status" tone="quiet">
        {count(found().length, 'customer')}
      </Text>
      <VirtualList
        ref={(element: HTMLElement) => {
          list = element;
        }}
        aria-label="Customers"
        count={found().length}
        // The rest of the window, below what stands above it.
        height={Math.max(300, innerHeight - 260)}
        itemSize={60}
      >
        {(index) => {
          const one = () => found()[index];
          return (
            <>
              <Avatar size="sm" name={one()?.name ?? ''} aria-hidden="true" />
              <span class="min-w-0 flex-1">
                <Link
                  to="/orders"
                  search={{ words: one()?.name }}
                  class="block truncate font-semibold underline-offset-4 hover:underline"
                >
                  {one()?.name}
                </Link>
                <span class="text-quiet">{one()?.town}</span>
              </span>
              <span class="text-end tabular-nums">
                {money(one()?.spent ?? 0)}
                <span class="block text-quiet">{count(one()?.orders ?? 0, 'order')}</span>
              </span>
            </>
          );
        }}
      </VirtualList>
    </>
  );
}
