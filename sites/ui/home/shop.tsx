import { For, memo, signal } from '@brishstack/js';
import { PlusIcon } from '@brishstack/icons/jsx';
import { Badge } from '@brishstack/ui/badge';
import { Button } from '@brishstack/ui/button';
import { today } from '@brishstack/ui/calendar';
import { DatePicker } from '@brishstack/ui/date-picker';
import { Dialog } from '@brishstack/ui/dialog';
import { FormField } from '@brishstack/ui/form-field';
import { SegmentedControl } from '@brishstack/ui/segmented-control';
import { Select } from '@brishstack/ui/select';
import { Slider } from '@brishstack/ui/slider';
import { Switch } from '@brishstack/ui/switch';
import { Table } from '@brishstack/ui/table';
import { createTheme, type ThemeOptions } from '@brishstack/ui/theme';
import { ThemeScope } from '@brishstack/ui/theme-scope';
import { createToaster, Toaster } from '@brishstack/ui/toast';

const looks: { name: string; dark?: boolean; options: ThemeOptions }[] = [
  { name: 'As it comes', options: {} },
  { name: 'Garden', options: { color: 'jade', grey: 'sage', radius: 16, corner: 16, size: 42 } },
  { name: 'Desk', options: { color: 'cobalt', grey: 'steel', radius: 4, corner: 4, size: 32 } },
  { name: 'Bakery', options: { color: 'chili', grey: 'sand', radius: 20, corner: 2, size: 44, font: 'Georgia, serif' } },
  { name: 'Night', dark: true, options: { color: 'turmeric', grey: 'heather', radius: 10, corner: 2 } },
];
const css = looks.map(({ options }, at) => createTheme({ ...options, selector: `.look-${at}` }).css).join('\n');
const orders = [
  { id: 1042, name: 'Nadia Rahman', tea: 'Darjeeling', state: 'New', variant: 'info', price: 36 },
  { id: 1041, name: 'Jonas Weber', tea: 'Assam', state: 'Late', variant: 'warning', price: 14 },
  { id: 1040, name: 'Mei Tanaka', tea: 'Sylhet green', state: 'Sent', variant: 'success', price: 64 },
  { id: 1039, name: 'Tomás Vega', tea: 'Earl Grey', state: 'Sent', variant: 'success', price: 24 },
] as const;
const written = (options: ThemeOptions) => { const list = Object.entries(options).map(([name, value]) => `${name}: ${typeof value === 'string' ? `'${value}'` : value}`); return list.length ? `createTheme({ ${list.join(', ')} })` : 'createTheme()'; };

export default () => {
  const [at, setAt] = signal(0);
  const [show, setShow] = signal('all');
  const shown = memo(() => orders.filter(({ state }) => show() === 'all' || (state === 'Sent') === (show() === 'sent')));
  const [grams, setGrams] = signal([250]);
  const toaster = createToaster();
  return (
    <div class="w-full text-start">
      <style>{css}</style>
      <div class="mb-4 flex flex-wrap gap-1.5" role="group" aria-label="Theme">
        <For each={looks}>{({ name }, i) => <button type="button" aria-pressed={String(at() === i())} onClick={() => setAt(i())} class="min-h-10 cursor-pointer rounded-full border border-(--brand-line) bg-surface px-4 text-base aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-canvas">{name}</button>}</For>
      </div>
      <ThemeScope class={`look-${at()} ${looks[at()]!.dark ? 'dark' : ''}`} style="background:none">
        <div class="grid gap-5 rounded-panel border border-line bg-canvas p-4 font-sans sm:p-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div class="grid min-w-0 content-start gap-4">
          <div class="flex flex-wrap items-center gap-3">
            <p class="me-auto text-2xl font-semibold">Orders</p>
            <SegmentedControl.Root aria-label="Show" value={show()} onValueChange={setShow}>
              <SegmentedControl.Item value="all">All</SegmentedControl.Item>
              <SegmentedControl.Item value="open">Open</SegmentedControl.Item>
              <SegmentedControl.Item value="sent">Sent</SegmentedControl.Item>
            </SegmentedControl.Root>
            <Dialog.Root>
              <Dialog.Trigger as={Button} variant="primary"><PlusIcon /> New order</Dialog.Trigger>
              <Dialog.Content>
                <Dialog.Title>New order</Dialog.Title>
                <Dialog.Body><FormField label="Name" value="Lena Vogt" /><FormField label="Bags" value="2" inputmode="numeric" description="100 grams each." /></Dialog.Body>
                <Dialog.Footer>
                  <Dialog.Close as={Button}>Cancel</Dialog.Close>
                  <Dialog.Close as={Button} variant="primary" onClick={() => toaster.add({ title: 'The order is saved', variant: 'success' })}>Save</Dialog.Close>
                </Dialog.Footer>
              </Dialog.Content>
            </Dialog.Root>
          </div>
          <Table.Root aria-label="Orders">
            <Table.Header><Table.Row><Table.Head>Name</Table.Head><Table.Head class="max-sm:hidden">Tea</Table.Head><Table.Head>State</Table.Head><Table.Head class="text-end">Total</Table.Head></Table.Row></Table.Header>
            <Table.Body>
              <For each={shown()}>
                {(order) => <Table.Row><Table.Cell class="font-semibold">{order.name}</Table.Cell><Table.Cell class="text-quiet max-sm:hidden">{order.tea}</Table.Cell><Table.Cell><Badge variant={order.variant}>{order.state}</Badge></Table.Cell><Table.Cell class="text-end">€{order.price}</Table.Cell></Table.Row>}
              </For>
            </Table.Body>
          </Table.Root>
        </div>
        <div class="grid content-start gap-4 rounded-panel border border-line bg-surface p-5">
          <FormField as={DatePicker} label="Delivery day" min={today()} value={today()} />
          <div class="grid gap-1.5">
            <span class="text-sm font-semibold" id="roast-name">Leaves</span>
            <Select.Root defaultValue="whole">
              <Select.Trigger aria-labelledby="roast-name" />
              <Select.Content><Select.Item value="whole">Whole</Select.Item><Select.Item value="broken">Broken</Select.Item><Select.Item value="powder">Powder</Select.Item></Select.Content>
            </Select.Root>
          </div>
          <div class="grid gap-1.5"><p class="flex justify-between text-sm"><span class="font-semibold">Grams</span><span class="tabular-nums">{grams()[0]}</span></p><Slider label="Grams" value={grams()} onValueChange={setGrams} min={50} max={500} step={50} /></div>
          <Switch defaultChecked>Tell me when it leaves</Switch>
          <Button variant="primary" size="lg" onClick={() => toaster.add({ title: 'The label is printed', variant: 'success' })}>Print the label</Button>
        </div>
        </div>
      </ThemeScope>
      <p class="mt-3 font-mono text-sm break-words" role="status">{written(looks[at()]!.options)}</p>
      <Toaster toaster={toaster} />
    </div>
  );
};
