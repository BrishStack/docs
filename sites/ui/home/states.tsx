import { For, Show, signal } from '@brishstack/js';
import { InboxIcon } from '@brishstack/icons/jsx';
import { Alert } from '@brishstack/ui/alert';
import { Button } from '@brishstack/ui/button';
import { EmptyState } from '@brishstack/ui/empty-state';
import { List } from '@brishstack/ui/list';
import { SegmentedControl } from '@brishstack/ui/segmented-control';
import { Skeleton } from '@brishstack/ui/skeleton';

export default () => {
  const [state, setState] = signal('waits');
  return (
    <div class="grid w-full gap-5 p-5 text-start sm:p-7">
      <SegmentedControl.Root aria-label="The list" value={state()} onValueChange={setState} class="w-fit max-w-full">
        <SegmentedControl.Item value="waits">Loading</SegmentedControl.Item>
        <SegmentedControl.Item value="empty">Empty</SegmentedControl.Item>
        <SegmentedControl.Item value="wrong">Failed</SegmentedControl.Item>
        <SegmentedControl.Item value="there">There</SegmentedControl.Item>
      </SegmentedControl.Root>
      <div class="grid min-h-60 content-center" aria-busy={String(state() === 'waits')}>
        <Show when={state() === 'waits'}><div class="grid gap-6"><For each={[1, 2, 3]}>{() => <div class="grid gap-2"><Skeleton class="h-5 w-1/3" /><Skeleton class="w-2/3" /></div>}</For></div></Show>
        <Show when={state() === 'empty'}>
          <EmptyState.Root><InboxIcon /><EmptyState.Title>No orders yet</EmptyState.Title><EmptyState.Description>The first one will show up here.</EmptyState.Description><EmptyState.Actions><Button variant="primary">Copy the link to your shop</Button></EmptyState.Actions></EmptyState.Root>
        </Show>
        <Show when={state() === 'wrong'}>
          <div class="grid gap-4"><Alert.Root variant="danger"><Alert.Title>The orders did not load</Alert.Title><Alert.Description>You seem to be offline. Nothing is lost.</Alert.Description></Alert.Root><Button class="w-fit" onClick={() => setState('waits')}>Try again</Button></div>
        </Show>
        <Show when={state() === 'there'}>
          <List.Root><For each={[['Nadia Rahman', 'Darjeeling, 2 bags'], ['Jonas Weber', 'Assam, 1 bag'], ['Mei Tanaka', 'Sylhet green, 4 bags']]}>{([name, what]) => <List.Item><List.Content title={name} description={what} /></List.Item>}</For></List.Root>
        </Show>
      </div>
    </div>
  );
};
