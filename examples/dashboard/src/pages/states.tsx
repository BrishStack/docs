import { AlertTriangleIcon, SearchIcon } from '@brishstack/icons/jsx';
import { type ErrorProps, Link } from '@brishstack/router';
import { Button } from '@brishstack/ui/button';
import { EmptyState } from '@brishstack/ui/empty-state';
import { Skeleton } from '@brishstack/ui/skeleton';

export const Loading = () => (
  <div role="status" aria-label="Loading" class="grid w-full gap-4">
    <Skeleton class="h-8 w-1/3" />
    <Skeleton class="h-24" />
    <Skeleton class="h-64" />
  </div>
);

export const Failed = (props: ErrorProps) => (
  <EmptyState.Root>
    <AlertTriangleIcon />
    <EmptyState.Title as="h1">This did not load</EmptyState.Title>
    <EmptyState.Description>{(props.error as Error).message}</EmptyState.Description>
    <EmptyState.Actions>
      <Button variant="primary" onClick={props.retry}>
        Try again
      </Button>
    </EmptyState.Actions>
  </EmptyState.Root>
);

export const Missing = () => (
  <EmptyState.Root>
    <SearchIcon />
    <EmptyState.Title as="h1">There is nothing here</EmptyState.Title>
    <EmptyState.Description>The address may be old, or have a mistake.</EmptyState.Description>
    <EmptyState.Actions>
      <Button as={Link} to="/">
        To the overview
      </Button>
    </EmptyState.Actions>
  </EmptyState.Root>
);
