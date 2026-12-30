import { CheckCircleIcon } from '@brishstack/icons/jsx';
import { Show } from '@brishstack/js';
import { Link } from '@brishstack/router';
import { Button } from '@brishstack/ui/button';
import { EmptyState } from '@brishstack/ui/empty-state';
import { placed } from '../basket.ts';
import { money } from '../order.ts';

export const Thanks = () => (
  <EmptyState.Root>
    <CheckCircleIcon />
    <Show when={placed()} fallback={<EmptyState.Title as="h1">Your last order is on its way to us</EmptyState.Title>}>
      {(order) => (
        <>
          <EmptyState.Title as="h1">Thank you, {order().name}</EmptyState.Title>
          <EmptyState.Description>
            Order {order().number}, {money(order().total)}.{' '}
            {order().way === 'shop' ? 'It is ready for you today.' : 'It comes in 2 to 3 days.'}
          </EmptyState.Description>
        </>
      )}
    </Show>
    <EmptyState.Actions>
      <Button as={Link} to="/teas">
        See more teas
      </Button>
    </EmptyState.Actions>
  </EmptyState.Root>
);
