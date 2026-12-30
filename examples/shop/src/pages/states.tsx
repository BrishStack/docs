import { type ErrorProps, Link } from '@brishstack/router';
import { Button } from '@brishstack/ui/button';
import { EmptyState } from '@brishstack/ui/empty-state';

export const Failed = (props: ErrorProps) => (
  <EmptyState.Root>
    <EmptyState.Title as="h1">This did not load</EmptyState.Title>
    <EmptyState.Description>Are you online? Nothing in your basket is lost.</EmptyState.Description>
    <EmptyState.Actions>
      <Button variant="primary" onClick={props.retry}>
        Try again
      </Button>
    </EmptyState.Actions>
  </EmptyState.Root>
);

export const Missing = () => (
  <EmptyState.Root>
    <EmptyState.Title as="h1">We have no such page</EmptyState.Title>
    <EmptyState.Description>The tea may be gone, or the address has a mistake.</EmptyState.Description>
    <EmptyState.Actions>
      <Button as={Link} to="/teas" variant="primary">
        See all teas
      </Button>
    </EmptyState.Actions>
  </EmptyState.Root>
);
