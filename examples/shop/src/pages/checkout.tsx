import { For, Show, signal } from '@brishstack/js';
import { useRouter } from '@brishstack/router';
import { Alert } from '@brishstack/ui/alert';
import { Button } from '@brishstack/ui/button';
import { Card } from '@brishstack/ui/card';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';
import { Heading } from '@brishstack/ui/heading';
import { RadioGroup } from '@brishstack/ui/radio-group';
import { Select } from '@brishstack/ui/select';
import { Textarea } from '@brishstack/ui/textarea';
import { basket, empty, setPlaced } from '../basket.ts';
import { check, costOf, money, type Person, type Problems, towns } from '../order.ts';
import { send } from '../send.ts';
import { teaOf } from '../teas.ts';
import { WithBasket } from './basket.tsx';
import { Sum } from './sum.tsx';

export const Checkout = () => (
  <>
    <Heading level={1}>Checkout</Heading>
    <WithBasket>
      <OrderForm />
    </WithBasket>
  </>
);

function OrderForm() {
  const router = useRouter();
  const [way, setWay] = signal('home');
  const [problems, setProblems] = signal<Problems>({});
  const [failed, setFailed] = signal('');
  const [sending, setSending] = signal(false);

  const place = async (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault();
    if (sending()) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const text = (name: string) => String(data.get(name) ?? '');
    const person: Person = { name: text('name'), phone: text('phone'), way: way(), town: text('town'), address: text('address') };
    const lines = basket.lines.map((line) => ({ ...line }));

    /** Shows what is wrong, and goes to the first of it. */
    const show = (found: Problems) => {
      setProblems(found);
      setFailed(found.lines ?? '');
      const first = (['name', 'phone', 'town', 'address'] as const).find((name) => found[name]);
      if (first) form.querySelector<HTMLElement>(`#order-${first}`)?.focus();
      return Object.keys(found).length > 0;
    };
    if (show(check(person, lines))) return;

    setSending(true);
    try {
      const { placed, problems } = await send(person, lines);
      if (problems) return void show(problems);
      setPlaced(placed);
      empty();
      router.go('/thanks', { replace: true });
    } catch {
      setFailed('Your order did not reach us. Everything is still here: try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div class="grid items-start gap-8 md:grid-cols-[1fr_20rem]">
      <Form.Root onSubmit={place} novalidate id="order">
        <FormField id="order-name" label="Name" name="name" autocomplete="name" required error={problems().name} />
        <FormField id="order-phone" label="Mobile number" name="phone" type="tel" autocomplete="tel" required description="The driver calls before coming." error={problems().phone} />
        <RadioGroup.Root aria-label="How you get it" name="way" value={way()} onValueChange={setWay}>
          <RadioGroup.Item value="home" description="In 2 to 3 days">
            To your door
          </RadioGroup.Item>
          <RadioGroup.Item value="shop" description="12 Lake Road, Dhaka. Ready today">
            Pick it up
          </RadioGroup.Item>
        </RadioGroup.Root>
        <Show when={way() === 'home'}>
          <Select.Root name="town">
            <FormField as={Select.Trigger} id="order-town" label="Town" placeholder="Choose" error={problems().town} />
            <Select.Content>
              <For each={towns}>{(town) => <Select.Item value={town}>{town}</Select.Item>}</For>
            </Select.Content>
          </Select.Root>
          <FormField as={Textarea} id="order-address" label="Address" name="address" autocomplete="street-address" rows={3} required error={problems().address} />
        </Show>
      </Form.Root>
      <Card.Root class="md:sticky md:top-24">
        <ul class="grid gap-1 text-sm">
          <Lines />
        </ul>
        <Sum lines={basket.lines} way={way()} />
        <Show when={failed()}>
          <Alert.Root variant="danger" role="alert">
            <Alert.Description>{failed()}</Alert.Description>
          </Alert.Root>
        </Show>
        <Button type="submit" form="order" variant="primary" loading={sending()}>
          Order for {money(costOf(basket.lines, way()).total)}
        </Button>
        <p class="text-sm text-quiet">You pay when you get it.</p>
      </Card.Root>
    </div>
  );
}

const Lines = () => (
  <For each={basket.lines}>
    {(line) => (
      <li>
        {line.packs} × {teaOf(line.id)?.name}, {line.grams} g
      </li>
    )}
  </For>
);
