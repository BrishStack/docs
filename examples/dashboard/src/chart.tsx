import { For, signal } from '@brishstack/js';
import { SegmentedControl } from '@brishstack/ui/segmented-control';
import { Table } from '@brishstack/ui/table';
import type { Now } from './server.ts';
import { dayOf, money } from './words.ts';

/** The lowest round number that is not below `most`: 1, 2 or 5 with zeros. */
const roundUp = (most: number) => {
  const zeros = 10 ** Math.floor(Math.log10(Math.max(most, 1)));
  return ([1, 2, 5].find((step) => step * zeros >= most) ?? 10) * zeros;
};

/** Sales for each day, as bars and as a table. */
export function Chart(props: { days: Now['days'] }) {
  const [range, setRange] = signal('7');
  const [chosen, setChosen] = signal<number | undefined>(undefined);
  const days = () => props.days.slice(-Number(range()));
  const top = () => roundUp(Math.max(...days().map(({ total }) => total)));
  const named = () => {
    const day = days().find(({ id }) => id === chosen());
    if (day) return `${dayOf(day.id)}: ${money(day.total)}`;
    return `${money(days().reduce((sum, { total }) => sum + total, 0))} in ${range()} days`;
  };

  return (
    <div class="grid gap-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <p class="font-semibold tabular-nums">{named()}</p>
        <SegmentedControl.Root aria-label="Days" value={range()} onValueChange={setRange}>
          <SegmentedControl.Item value="7">7 days</SegmentedControl.Item>
          <SegmentedControl.Item value="30">30 days</SegmentedControl.Item>
        </SegmentedControl.Root>
      </div>
      <div aria-hidden="true" class="grid grid-cols-[auto_1fr] gap-x-3 text-xs text-quiet tabular-nums">
        <div class="flex h-44 flex-col justify-between text-end leading-none">
          <span>{money(top())}</span>
          <span>{money(top() / 2)}</span>
          <span>0</span>
        </div>
        <div class="relative h-44">
          <div class="absolute inset-0 flex flex-col justify-between py-1.5">
            <div class="border-t border-line" />
            <div class="border-t border-line" />
            <div class="border-t border-edge" />
          </div>
          <div class="absolute inset-x-0 inset-y-1.5 flex" onPointerLeave={() => setChosen(undefined)}>
            <For each={days()}>
              {(day) => (
                <div class="flex min-w-0 flex-1 items-end justify-center px-px" onPointerEnter={() => setChosen(day.id)}>
                  <div
                    class="w-full max-w-10 rounded-t-sm bg-primary transition-opacity"
                    style={{ height: `${(day.total / top()) * 100}%`, opacity: chosen() && chosen() !== day.id ? '0.4' : '1' }}
                  />
                </div>
              )}
            </For>
          </div>
        </div>
        <div class="col-start-2 flex justify-between pt-1.5">
          <span>{dayOf(days()[0]?.id ?? 0)}</span>
          <span>Today</span>
        </div>
      </div>
      <details class="text-sm">
        <summary class="w-fit cursor-pointer text-quiet">The numbers</summary>
        <Table.Root aria-label="Sales for each day" class="mt-3 max-h-72 overflow-y-auto">
          <Table.Header>
            <Table.Row>
              <Table.Head>Day</Table.Head>
              <Table.Head class="text-end">Sales</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <For each={days().toReversed()}>
              {(day) => (
                <Table.Row>
                  <Table.Cell>{dayOf(day.id)}</Table.Cell>
                  <Table.Cell class="text-end">{money(day.total)}</Table.Cell>
                </Table.Row>
              )}
            </For>
          </Table.Body>
        </Table.Root>
      </details>
    </div>
  );
}
