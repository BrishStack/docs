import { For } from '@brishstack/js';
import type { ViewProps } from '@brishstack/router';
import { store } from '@brishstack/store';
import { Badge } from '@brishstack/ui/badge';
import { Heading } from '@brishstack/ui/heading';
import { NumberInput } from '@brishstack/ui/number-input';
import { Table } from '@brishstack/ui/table';
import { Text } from '@brishstack/ui/text';
import { setAmount, type Tea } from '../server.ts';
import { failed, toaster } from '../toaster.ts';
import { money } from '../words.ts';

/** Whether there is enough left. On a phone it stands under the name. */
const Left = (props: { tea: Tea }) => (
  <Badge variant={props.tea.amount === 0 ? 'danger' : props.tea.amount < props.tea.least ? 'warning' : 'neutral'}>
    {props.tea.amount === 0 ? 'Gone' : props.tea.amount < props.tea.least ? 'Low' : 'Enough'}
  </Badge>
);

export function Stock(props: ViewProps<'/stock', Tea[]>) {
  const [state, setState] = store({ teas: props.data });
  const show = (id: number, amount: number) => setState('teas', (tea) => tea.id === id, 'amount', amount);

  /** Teas that were changed a moment ago: what they were, and the timer that saves them. */
  const waiting = new Map<number, { before: number; timer: number }>();

  /** Shows it at once, and puts the old amount back when the server does not take it. */
  const save = async ({ id, name }: Tea, before: number, after: number, undo = true) => {
    show(id, after);
    try {
      await setAmount(id, after);
      toaster.add({
        title: `${name}: ${before} is now ${after}`,
        variant: 'success',
        action: undo ? { label: 'Undo', onClick: () => save({ id, name } as Tea, after, before, false) } : undefined,
      });
    } catch (error) {
      if (!waiting.has(id)) show(id, before);
      failed(`${name} is still ${before}`, error);
    }
  };
  /** Several quick steps are one change, with one Undo. */
  const change = (tea: Tea, amount: number | null) => {
    if (amount === null || amount === tea.amount) return;
    const before = waiting.get(tea.id)?.before ?? tea.amount;
    clearTimeout(waiting.get(tea.id)?.timer);
    show(tea.id, amount);
    const timer = window.setTimeout(() => {
      waiting.delete(tea.id);
      if (amount !== before) save(tea, before, amount);
    }, 700);
    waiting.set(tea.id, { before, timer });
  };

  return (
    <>
      <div class="grid gap-1">
        <Heading level={1}>Stock</Heading>
        <Text tone="quiet">In packs of 100 g. What you change is saved by itself.</Text>
      </div>
      <Table.Root aria-label="Teas">
        <Table.Header>
          <Table.Row>
            <Table.Head>Tea</Table.Head>
            <Table.Head class="max-sm:hidden">Kind</Table.Head>
            <Table.Head class="text-end max-sm:hidden">Price</Table.Head>
            <Table.Head class="max-sm:hidden">State</Table.Head>
            <Table.Head>Packs</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <For each={state.teas}>
            {(tea) => (
              <Table.Row>
                <Table.Cell class="font-semibold">
                  {tea.name}
                  <span class="mt-1 block sm:hidden">
                    <Left tea={tea} />
                  </span>
                </Table.Cell>
                <Table.Cell class="text-quiet max-sm:hidden">{tea.kind}</Table.Cell>
                <Table.Cell class="text-end max-sm:hidden">{money(tea.price)}</Table.Cell>
                <Table.Cell class="max-sm:hidden">
                  <Left tea={tea} />
                </Table.Cell>
                <Table.Cell class="w-0">
                  <NumberInput
                    aria-label={`Packs of ${tea.name}`}
                    class="w-32"
                    min={0}
                    max={999}
                    value={tea.amount}
                    onValueChange={(amount) => change(tea, amount)}
                  />
                </Table.Cell>
              </Table.Row>
            )}
          </For>
        </Table.Body>
      </Table.Root>
    </>
  );
}
