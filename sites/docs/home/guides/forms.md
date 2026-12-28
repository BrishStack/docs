# A form from start to finish

A good form says what is missing, goes to that place, shows that it is saving, and never loses what someone typed. Here is one that does all of it.

```tsx src/order-form.tsx live height=380
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';

type Order = { name: string; bags: number };
type Problems = Partial<Record<keyof Order, string>>;

function check(order: Order): Problems {
  const problems: Problems = {};
  if (!order.name.trim()) problems.name = 'Write the name of the customer.';
  if (!(order.bags >= 1)) problems.bags = 'Take one bag or more.';
  return problems;
}

// In place of your server. The first time, it fails.
let tries = 0;
const send = async (_order: Order) => {
  await new Promise((resolve) => setTimeout(resolve, 900));
  if (tries++ === 0) throw new Error('offline');
};

export default () => {
  const [problems, setProblems] = signal<Problems>({});
  const [saving, setSaving] = signal(false);
  const [answer, setAnswer] = signal('');

  const save = async (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault();
    if (saving()) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const order = { name: String(data.get('name')), bags: Number(data.get('bags')) };

    const found = check(order);
    setProblems(found);
    setAnswer('');
    const [first] = Object.keys(found);
    if (first) return (form.elements.namedItem(first) as HTMLElement).focus();

    setSaving(true);
    try {
      await send(order);
      form.reset();
      setAnswer(`Saved the order of ${order.name}.`);
    } catch {
      setAnswer('That did not work. Your order is still here: try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Form.Root onSubmit={save} novalidate class="w-full max-w-md">
      <FormField label="Customer" name="name" error={problems().name} />
      <FormField label="Bags" name="bags" type="number" value="1" error={problems().bags} />
      <Form.Actions>
        <p role="status" class="text-quiet">
          {answer()}
        </p>
        <Button type="submit" variant="primary" loading={saving()}>
          Save
        </Button>
      </Form.Actions>
    </Form.Root>
  );
};
```

Press "Save" with an empty name. Then write one, and press it twice more: the first time the server is not there.

## What happens, step by step

1. **`check` looks at the values.** It is a plain function that knows nothing of the page. That makes it easy to [test](testing.md), and your server can use the same one.
2. **Each field gets its own problem.** `FormField` shows it below the field and tells a screen reader that the two belong together.
3. **The focus goes to the first problem.** `form.elements` finds a field by its `name`.
4. **`loading` shows that it works.** The `if (saving()) return` stops a second order when someone presses Enter twice.
5. **Only a saved form is emptied.** After a mistake, everything that was typed is still there.

`novalidate` turns off the messages of the browser, so that people see yours. They look different in every browser, and cannot be styled.

## Send it to a server

Put this in the place of `send`:

```ts
const send = async (order: Order) => {
  const answer = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(order),
  });
  if (!answer.ok) throw new Error(`The server said ${answer.status}`);
};
```

`fetch` does not fail when the server says no, so the last line matters.

> [!IMPORTANT]
> Check everything again on the server. What runs in the browser can be changed by anyone. It is there to help people, not to keep them out.

## Ask before work is lost

When someone goes to another page with a form that is not saved, the router can ask first. [Unsaved work](https://router.brishstack.com/docs/moving#unsaved-work)

## Other fields

`FormField` takes other controls too: `as={Textarea}`, or a [Select](https://ui.brishstack.com/docs/select). Dates, files and tags have [parts of their own](https://ui.brishstack.com/docs/components), and each sends its value under its `name`, like any field.
