import { For, Show, signal } from '@brishstack/js';
import { Link, useRouter, type ViewProps } from '@brishstack/router';
import { Badge } from '@brishstack/ui/badge';
import { Breadcrumb } from '@brishstack/ui/breadcrumb';
import { Button } from '@brishstack/ui/button';
import { Card } from '@brishstack/ui/card';
import { ConfirmDialog } from '@brishstack/ui/confirm-dialog';
import { FormField } from '@brishstack/ui/form-field';
import { Heading } from '@brishstack/ui/heading';
import { Table } from '@brishstack/ui/table';
import { Text } from '@brishstack/ui/text';
import { Textarea } from '@brishstack/ui/textarea';
import { Timeline } from '@brishstack/ui/timeline';
import { type Order as OrderData, setNote, setState } from '../server.ts';
import { failed, toaster } from '../toaster.ts';
import { Unsaved } from '../unsaved.tsx';
import { colour, money, timeOf } from '../words.ts';

export function Order(props: ViewProps<'/orders/:id', OrderData>) {
  const router = useRouter();
  const order = () => props.data;
  const [busy, setBusy] = signal(false);

  const send = async () => {
    setBusy(true);
    try {
      await setState([order().id], 'Sent');
      router.reload();
    } catch (error) {
      failed('It was not marked as sent', error);
    } finally {
      setBusy(false);
    }
  };
  const refund = async () => {
    try {
      await setState([order().id], 'Refunded');
      toaster.add({ title: `${money(order().total)} goes back to ${order().name}`, variant: 'success' });
      router.reload();
      return true;
    } catch (error) {
      failed('Nothing was given back', error);
      return false;
    }
  };

  return (
    <>
      <Breadcrumb.Root>
        <Breadcrumb.Link as={Link} to="/orders">
          Orders
        </Breadcrumb.Link>
        <Breadcrumb.Page>{order().id}</Breadcrumb.Page>
      </Breadcrumb.Root>
      <div class="flex flex-wrap items-center gap-3">
        <Heading level={1}>Order {order().id}</Heading>
        <Badge variant={colour[order().state]}>{order().state}</Badge>
        <div class="ms-auto flex gap-2">
          <Show when={order().state !== 'Refunded'}>
            <ConfirmDialog
              title={`Give ${money(order().total)} back to ${order().name}?`}
              description="The money goes back today. This cannot be undone."
              action="Give it back"
              onConfirm={refund}
            >
              <ConfirmDialog.Trigger as={Button}>Refund</ConfirmDialog.Trigger>
            </ConfirmDialog>
          </Show>
          <Show when={order().state === 'New' || order().state === 'Late'}>
            <Button variant="primary" loading={busy()} onClick={send}>
              Mark as sent
            </Button>
          </Show>
        </div>
      </div>
      <Table.Root aria-label="Teas in this order">
        <Table.Header>
          <Table.Row>
            <Table.Head>Tea</Table.Head>
            <Table.Head class="text-end">Packs</Table.Head>
            <Table.Head class="text-end">Price</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <For each={order().lines}>
            {(line) => (
              <Table.Row>
                <Table.Cell>{line.tea}</Table.Cell>
                <Table.Cell class="text-end">{line.packs}</Table.Cell>
                <Table.Cell class="text-end">{money(line.packs * line.price)}</Table.Cell>
              </Table.Row>
            )}
          </For>
        </Table.Body>
        <Table.Footer>
          <Table.Row>
            <Table.Cell colspan={2}>Total</Table.Cell>
            <Table.Cell class="text-end">{money(order().total)}</Table.Cell>
          </Table.Row>
        </Table.Footer>
      </Table.Root>
      <div class="grid items-start gap-6 md:grid-cols-2">
        <Card.Root>
          <Card.Title as="h2">{order().name}</Card.Title>
          <Card.Description>{order().town}</Card.Description>
          <Timeline.Root class="mt-2">
            <For each={order().history}>
              {(step, at) => (
                <Timeline.Item title={step.what} time={timeOf(step.at)} current={at() === order().history.length - 1} />
              )}
            </For>
          </Timeline.Root>
        </Card.Root>
        <Card.Root>
          <Note id={order().id} note={order().note} />
        </Card.Root>
      </div>
    </>
  );
}

function Note(props: { id: number; note: string }) {
  const [text, setText] = signal(props.note);
  const [saved, setSaved] = signal(props.note);
  const [saving, setSaving] = signal(false);
  const changed = () => text() !== saved();

  const save = async (event: Event) => {
    event.preventDefault();
    const note = text();
    setSaving(true);
    try {
      await setNote(props.id, note);
      setSaved(note);
    } catch (error) {
      failed('The note is not saved', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form class="grid gap-3" onSubmit={save}>
      <FormField
        as={Textarea}
        label="Note"
        hint="only for us"
        name="note"
        rows={4}
        value={text()}
        onInput={(event) => setText(event.currentTarget.value)}
      />
      <div class="flex items-center justify-between gap-3">
        <Text role="status" tone="quiet" size="sm">
          {changed() ? 'Not saved yet' : saved() ? 'Saved' : ''}
        </Text>
        <Button type="submit" size="sm" loading={saving()}>
          Save the note
        </Button>
      </div>
      <Unsaved when={changed()} />
    </form>
  );
}
