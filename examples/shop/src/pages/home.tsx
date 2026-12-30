import { For } from '@brishstack/js';
import { Link, type ViewProps } from '@brishstack/router';
import { Button } from '@brishstack/ui/button';
import { Heading } from '@brishstack/ui/heading';
import { FREE_FROM, money } from '../order.ts';
import { kinds, type Tea } from '../teas.ts';
import { cards, TeaCard } from './card.tsx';
import { Cup } from './cup.tsx';

export const Home = (props: ViewProps<'/', Tea[]>) => (
  <>
    <section class="grid items-center gap-6 sm:grid-cols-[1fr_auto]">
      <div class="grid justify-items-start gap-4">
        <h1 class="font-heading text-4xl/tight font-semibold text-balance sm:text-5xl/tight">Tea from near and far</h1>
        <p class="max-w-prose text-lg text-quiet">
          Twelve teas, packed in Dhaka on the day you order. Delivery is free from {money(FREE_FROM)}.
        </p>
        <Button as={Link} to="/teas" variant="primary" size="lg">
          See all teas
        </Button>
      </div>
      <Cup colour="#c8742a" class="w-56 max-sm:hidden" />
    </section>
    <section class="grid gap-4">
      <Heading level={2}>What people like</Heading>
      <ul class={cards}>
        <For each={props.data}>{(tea) => <TeaCard tea={tea} />}</For>
      </ul>
    </section>
    <nav aria-label="Kinds of tea" class="flex flex-wrap gap-2">
      <For each={kinds}>
        {(kind) => (
          <Button as={Link} to="/teas" search={{ kind }}>
            {kind}
          </Button>
        )}
      </For>
    </nav>
  </>
);
