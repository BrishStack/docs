import { ShoppingBagIcon, TrashIcon } from '@brishstack/icons/jsx';
import { For, type Renderable, Show } from '@brishstack/js';
import { Link } from '@brishstack/router';
import { Button } from '@brishstack/ui/button';
import { Card } from '@brishstack/ui/card';
import { EmptyState } from '@brishstack/ui/empty-state';
import { Heading } from '@brishstack/ui/heading';
import { IconButton } from '@brishstack/ui/icon-button';
import { NumberInput } from '@brishstack/ui/number-input';
import { Skeleton } from '@brishstack/ui/skeleton';
import { basket, known, setPacks, takeOut } from '../basket.ts';
import { type Line, MOST, money, priceOf } from '../order.ts';
import { teaOf } from '../teas.ts';
import { toaster } from '../toaster.ts';
import { Sum } from './sum.tsx';

/** What needs the basket. The server does not know it, so it draws grey lines in its place. */
export const WithBasket = (props: { children: Renderable }) => (
  <Show
    when={known()}
    fallback={
      <div role="status" aria-label="Loading" class="grid gap-4">
        <Skeleton class="h-20" />
        <Skeleton class="h-20" />
      </div>
    }
  >
    <Show
      when={basket.lines.length}
      fallback={
        <EmptyState.Root>
          <ShoppingBagIcon />
          <EmptyState.Title as="h2">Nothing in it yet</EmptyState.Title>
          <EmptyState.Actions>
            <Button as={Link} to="/teas" variant="primary">
              See all teas
            </Button>
          </EmptyState.Actions>
        </EmptyState.Root>
      }
    >
      {props.children}
    </Show>
  </Show>
);

export function Basket() {
  let heading: HTMLElement | undefined;
  const remove = (line: Line) => {
    const name = teaOf(line.id)?.name;
    const back = takeOut(line);
    // The button is gone, so the focus needs another place.
    heading?.focus();
    toaster.add({ title: `${name} is out of your basket`, action: { label: 'Undo', onClick: back } });
  };

  return (
    <>
      <Heading
        level={1}
        tabindex={-1}
        ref={(element: HTMLElement) => {
          heading = element;
        }}
      >
        Your basket
      </Heading>
      <WithBasket>
        <div class="grid items-start gap-8 md:grid-cols-[1fr_20rem]">
          <ul class="grid divide-y divide-line">
            <For each={basket.lines}>
              {(line) => {
                const name = () => teaOf(line.id)?.name ?? '';
                return (
                  <li class="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 py-4 first:pt-0 sm:grid-cols-[1fr_auto_5rem_auto]">
                    <div>
                      <Link to="/teas/:id" params={{ id: line.id }} class="font-semibold underline-offset-4 hover:underline">
                        {name()}
                      </Link>
                      <span class="block text-sm text-quiet">
                        {line.grams} g, {money(priceOf(line.id, line.grams))}
                      </span>
                    </div>
                    <NumberInput
                      aria-label={`Packs of ${name()}, ${line.grams} g`}
                      class="w-32 max-sm:order-3"
                      min={1}
                      max={MOST}
                      value={line.packs}
                      onValueChange={(packs) => packs && setPacks(line, packs)}
                    />
                    <span class="text-end tabular-nums max-sm:order-2">{money(priceOf(line.id, line.grams) * line.packs)}</span>
                    <IconButton label={`Take out ${name()}, ${line.grams} g`} variant="ghost" class="justify-self-end max-sm:order-4" onClick={() => remove(line)}>
                      <TrashIcon />
                    </IconButton>
                  </li>
                );
              }}
            </For>
          </ul>
          <Card.Root>
            <Sum lines={basket.lines} />
            <Button as={Link} to="/checkout" variant="primary">
              Check out
            </Button>
          </Card.Root>
        </div>
      </WithBasket>
    </>
  );
}
