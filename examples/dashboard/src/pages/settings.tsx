import { For, signal } from '@brishstack/js';
import type { ViewProps } from '@brishstack/router';
import { store } from '@brishstack/store';
import { Button } from '@brishstack/ui/button';
import { Card } from '@brishstack/ui/card';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';
import { Heading } from '@brishstack/ui/heading';
import { RadioGroup } from '@brishstack/ui/radio-group';
import { SegmentedControl } from '@brishstack/ui/segmented-control';
import { Switch } from '@brishstack/ui/switch';
import { Text } from '@brishstack/ui/text';
import { colours, look, type Mode, setColour, setMode } from '../look.ts';
import { mood, type Shop, setShop } from '../server.ts';
import { failed, toaster } from '../toaster.ts';
import { Unsaved } from '../unsaved.tsx';

export const Settings = (props: ViewProps<'/settings', Shop>) => (
  <>
    <Heading level={1}>Settings</Heading>
    <Card.Root>
      <Card.Title as="h2">The shop</Card.Title>
      <Card.Description>This stands on every bill.</Card.Description>
      <ShopForm shop={props.data} />
    </Card.Root>
    <Card.Root>
      <Card.Title as="h2">The look</Card.Title>
      <Card.Description>Only for you, on this device.</Card.Description>
      <SegmentedControl.Root aria-label="Light or dark" class="w-fit" value={look.mode} onValueChange={(mode) => setMode(mode as Mode)}>
        <SegmentedControl.Item value="system">As the device</SegmentedControl.Item>
        <SegmentedControl.Item value="light">Light</SegmentedControl.Item>
        <SegmentedControl.Item value="dark">Dark</SegmentedControl.Item>
      </SegmentedControl.Root>
      <RadioGroup.Root
        aria-label="Colour"
        orientation="horizontal"
        class="flex flex-wrap gap-2"
        value={look.colour}
        onValueChange={(colour) => setColour(colour).catch((error) => failed('The colour stays as it is', error))}
      >
        <For each={colours}>
          {(colour) => (
            <RadioGroup.Item value={colour} class="capitalize">
              {colour}
            </RadioGroup.Item>
          )}
        </For>
      </RadioGroup.Root>
    </Card.Root>
    <Card.Root>
      <Card.Title as="h2">The pretend server</Card.Title>
      <Card.Description>See what this app does on a bad day. A reload of the page brings the good days back.</Card.Description>
      <Switch
        defaultChecked={mood.slow}
        onCheckedChange={(on) => {
          mood.slow = on;
        }}
      >
        Every answer takes two seconds
      </Switch>
      <Switch
        defaultChecked={mood.fails}
        onCheckedChange={(on) => {
          mood.fails = on;
        }}
      >
        No answer comes
      </Switch>
    </Card.Root>
  </>
);

function ShopForm(props: { shop: Shop }) {
  const [shop, change] = store({ ...props.shop });
  const [saved, setSaved] = signal({ ...props.shop });
  const [saving, setSaving] = signal(false);
  const changed = () => (Object.keys(saved()) as (keyof Shop)[]).some((name) => shop[name] !== saved()[name]);

  const save = async (event: Event) => {
    event.preventDefault();
    const next = { ...shop };
    setSaving(true);
    try {
      await setShop(next);
      setSaved(next);
      toaster.add({ title: 'The shop is saved', variant: 'success' });
    } catch (error) {
      failed('The shop is not saved', error);
    } finally {
      setSaving(false);
    }
  };
  const field = (name: keyof Shop) => ({
    name,
    get value() {
      return shop[name];
    },
    onInput: (event: InputEvent & { currentTarget: HTMLInputElement }) => change(name, event.currentTarget.value),
  });

  return (
    <Form.Root onSubmit={save}>
      <Form.Row>
        <FormField label="Name" required {...field('name')} />
        <FormField label="Email" type="email" required {...field('email')} />
      </Form.Row>
      <Form.Row>
        <FormField label="Phone" type="tel" {...field('phone')} />
        <FormField label="Address" {...field('address')} />
      </Form.Row>
      <Form.Actions>
        <Text role="status" tone="quiet" size="sm">
          {changed() ? 'Not saved yet' : ''}
        </Text>
        <Button type="submit" variant="primary" loading={saving()}>
          Save
        </Button>
      </Form.Actions>
      <Unsaved when={changed()} />
    </Form.Root>
  );
}
