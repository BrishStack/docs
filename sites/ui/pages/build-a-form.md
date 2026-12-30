# Build a form

A booking form from the first field to the answer of the server, in five steps. It has a list, days, a number, a choice and a box to tick, and it asks some things only when it must.

Do you need only two or three text fields? [A form from start to finish](https://docs.brishstack.com/guides/forms) is shorter.

## 1. Choose the control for each question

| The answer is | Take |
| --- | --- |
| a few words | [FormField](/docs/form-field) alone, with the right `type` |
| several lines | [Textarea](/docs/textarea) |
| one of two to five | [RadioGroup](/docs/radio-group): all are in view |
| one of more | [Select](/docs/select), or [Combobox](/docs/combobox) when people must search |
| several of a list | [Checkbox](/docs/checkbox) for each, or [MultiSelect](/docs/multi-select) |
| yes or no | [Checkbox](/docs/checkbox) |
| a small number | [NumberInput](/docs/number-input) |
| a day, or first and last day | [DatePicker](/docs/date-picker), [DateRangePicker](/docs/date-range-picker) |
| a birthday | [DateField](/docs/date-field): people know it, and type it |
| a file | [FileUpload](/docs/file-upload) |

Ask only what you need. Each question that you leave out brings more people to the end.

## 2. Put the fields in place

[Form](/docs/form) sets the space. `Row` puts two fields beside each other, where there is room. `as` tells `FormField` which control to use:

```tsx live height=430
import { today } from '@brishstack/ui/calendar';
import { DateRangePicker } from '@brishstack/ui/date-range-picker';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';
import { NumberInput } from '@brishstack/ui/number-input';
import { Select } from '@brishstack/ui/select';

export default () => (
  <Form.Root class="max-w-md">
    <FormField label="Name" name="name" autocomplete="name" />
    <FormField label="Email" name="email" type="email" autocomplete="email" />
    <FormField as={DateRangePicker} label="Your stay" startName="from" endName="to" min={today()} />
    <Form.Row>
      <Select.Root name="room">
        <FormField as={Select.Trigger} label="Room" placeholder="Choose one" />
        <Select.Content>
          <Select.Item value="garden">To the garden</Select.Item>
          <Select.Item value="lake">To the lake</Select.Item>
        </Select.Content>
      </Select.Root>
      <FormField as={NumberInput} label="Guests" name="guests" defaultValue={2} min={1} max={4} />
    </Form.Row>
  </Form.Root>
);
```

- Every control has a `name`. Only what has one is sent. For a Select it stands on `Root`.
- `autocomplete` lets the browser fill in what it knows.
- The label is always there. A `placeholder` goes away while people type, so it is no label.

## 3. Ask only when you must

Hold the answer that other questions depend on, and show them with `Show`:

```tsx live height=270
import { Show, signal } from '@brishstack/js';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';
import { RadioGroup } from '@brishstack/ui/radio-group';

export default () => {
  const [way, setWay] = signal('train');

  return (
    <Form.Root class="max-w-md">
      <RadioGroup.Root
        aria-label="How do you come?"
        name="way"
        orientation="horizontal"
        value={way()}
        onValueChange={setWay}
      >
        <RadioGroup.Item value="train">By train</RadioGroup.Item>
        <RadioGroup.Item value="car">By car</RadioGroup.Item>
      </RadioGroup.Root>
      <Show when={way() === 'car'}>
        <FormField label="Number plate" name="plate" description="For the gate of the car park." />
      </Show>
    </Form.Root>
  );
};
```

What is not shown is not on the page, so it is not sent either. Fields that nothing depends on need no signal: the form knows what is in them.

## 4. Check the answers

Read all fields at once with `FormData`, and write the check as a plain function. It gets the data and gives back the problems, by the name of the field:

```ts
type Problems = Record<string, string>;

export function check(data: FormData): Problems {
  const problems: Problems = {};
  const text = (name: string) => String(data.get(name) ?? '').trim();

  if (!text('name')) problems.name = 'Write your name.';
  if (!text('email').includes('@')) problems.email = 'Write the whole address, with an @.';
  if (!text('from')) problems.stay = 'Choose the first and the last day.';
  if (!text('room')) problems.room = 'Choose a room.';
  if (data.has('way') && text('way') === 'car' && !text('plate')) problems.plate = 'Write the number plate.';
  if (!data.has('rules')) problems.rules = 'Read the rules of the house first.';
  return problems;
}
```

- Say what to do, not what is wrong: "Choose a room", not "Invalid value".
- Check when people press the button. An error while they still type comes too early.
- Take an error away when they change that field.

Your server must check the same again: what runs in a browser can be changed by anyone.

## 5. Send it, and say what happened

There are three ends: it worked, the server said no, or nobody answered. In all but the first, everything that was typed stays.

Here is the whole form. Press the button at once to see the problems. The first time that everything is right, the server does not answer; then it does.

```tsx src/booking.tsx live height=760
import { Show, signal } from '@brishstack/js';
import { Alert } from '@brishstack/ui/alert';
import { Button } from '@brishstack/ui/button';
import { today } from '@brishstack/ui/calendar';
import { Checkbox } from '@brishstack/ui/checkbox';
import { DateRangePicker } from '@brishstack/ui/date-range-picker';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';
import { Heading } from '@brishstack/ui/heading';
import { NumberInput } from '@brishstack/ui/number-input';
import { RadioGroup } from '@brishstack/ui/radio-group';
import { Select } from '@brishstack/ui/select';
import { Text } from '@brishstack/ui/text';

type Problems = Record<string, string>;

function check(data: FormData): Problems {
  const problems: Problems = {};
  const text = (name: string) => String(data.get(name) ?? '').trim();

  if (!text('name')) problems.name = 'Write your name.';
  if (!text('email').includes('@')) problems.email = 'Write the whole address, with an @.';
  if (!text('from')) problems.stay = 'Choose the first and the last day.';
  if (!text('room')) problems.room = 'Choose a room.';
  if (text('way') === 'car' && !text('plate')) problems.plate = 'Write the number plate.';
  if (!data.has('rules')) problems.rules = 'Read the rules of the house first.';
  return problems;
}

// In place of your server. The first time, it does not answer.
let tries = 0;
const book = async (_data: FormData) => {
  await new Promise((done) => setTimeout(done, 900));
  if (tries++ === 0) throw new Error('offline');
};

export default () => {
  const [problems, setProblems] = signal<Problems>({});
  const [way, setWay] = signal('train');
  const [state, setState] = signal<'ready' | 'busy' | 'failed'>('ready');
  const [guest, setGuest] = signal('');

  // Take the error of one field away, when people change it.
  const solved = (name: string) => {
    if (problems()[name]) setProblems({ ...problems(), [name]: '' });
  };

  const send = async (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault();
    if (state() === 'busy') return;
    const form = event.currentTarget;
    const data = new FormData(form);

    const found = check(data);
    setProblems(found);
    if (Object.keys(found).length) {
      // The first wrong one, or what can have the focus in it.
      const wrong = form.querySelector<HTMLElement>('[aria-invalid=true]');
      const inside = wrong?.querySelector<HTMLElement>('[tabindex="0"], input, button');
      (inside ?? wrong)?.focus();
      return;
    }

    setState('busy');
    try {
      await book(data);
      setGuest(String(data.get('name')));
    } catch {
      setState('failed');
    }
  };

  return (
    <Show
      when={!guest()}
      fallback={
        <div class="grid w-full max-w-md gap-2">
          <Heading
            tabindex={-1}
            ref={(el: HTMLElement) => queueMicrotask(() => el.focus())}
            class="outline-none"
          >
            See you soon, {guest()}
          </Heading>
          <Text>Your room is booked. We have sent you a letter with the way to us.</Text>
        </div>
      }
    >
      <Form.Root onSubmit={send} novalidate class="max-w-md">
        <FormField
          label="Name"
          name="name"
          autocomplete="name"
          error={problems().name}
          onInput={() => solved('name')}
        />
        <FormField
          label="Email"
          name="email"
          type="email"
          autocomplete="email"
          error={problems().email}
          onInput={() => solved('email')}
        />
        <FormField
          as={DateRangePicker}
          label="Your stay"
          startName="from"
          endName="to"
          min={today()}
          error={problems().stay}
          onValueChange={() => solved('stay')}
        />
        <Form.Row>
          <Select.Root name="room" onValueChange={() => solved('room')}>
            <FormField as={Select.Trigger} label="Room" placeholder="Choose one" error={problems().room} />
            <Select.Content>
              <Select.Item value="garden">To the garden</Select.Item>
              <Select.Item value="lake">To the lake</Select.Item>
            </Select.Content>
          </Select.Root>
          <FormField as={NumberInput} label="Guests" name="guests" defaultValue={2} min={1} max={4} />
        </Form.Row>
        <RadioGroup.Root
          aria-label="How do you come?"
          name="way"
          orientation="horizontal"
          value={way()}
          onValueChange={setWay}
        >
          <RadioGroup.Item value="train">By train</RadioGroup.Item>
          <RadioGroup.Item value="car">By car</RadioGroup.Item>
        </RadioGroup.Root>
        <Show when={way() === 'car'}>
          <FormField
            label="Number plate"
            name="plate"
            error={problems().plate}
            onInput={() => solved('plate')}
          />
        </Show>
        <div class="grid gap-1.5">
          <Checkbox
            name="rules"
            aria-invalid={problems().rules ? 'true' : undefined}
            aria-describedby="rules-problem"
            onCheckedChange={() => solved('rules')}
          >
            I have read the rules of the house
          </Checkbox>
          <Text id="rules-problem" size="sm" tone="danger">
            {problems().rules}
          </Text>
        </div>
        <Show when={state() === 'failed'}>
          <Alert.Root variant="danger">
            <Alert.Title>We could not reach the house</Alert.Title>
            <Alert.Description>All you wrote is still here. Try again in a minute.</Alert.Description>
          </Alert.Root>
        </Show>
        <Form.Actions>
          <Button type="submit" variant="primary" loading={state() === 'busy'}>
            Book the room
          </Button>
        </Form.Actions>
      </Form.Root>
    </Show>
  );
};
```

What it does for people:

1. **The focus goes to the first problem.** All controls mark themselves with `aria-invalid`, so one line finds it, whatever the control is.
2. **`loading` stops a second booking.** The button keeps its size, and says that it works.
3. **Nothing is lost.** After a failure the fields are as they were.
4. **The end is said out loud.** The focus goes to the new heading, so a screen reader reads it.

## With your server

Put this in the place of `book`:

```ts
const book = async (data: FormData) => {
  const answer = await fetch('/api/bookings', { method: 'POST', body: data });
  if (!answer.ok) throw new Error(`The server said ${answer.status}`);
};
```

The server gets each field by its name. Days come as `2026-12-24`, the box as `on`, and what was not shown is missing.

Does your server find something too, such as a room that was just taken? Let it answer with the same kind of object, `{ "room": "This room was just taken." }`, and give that to `setProblems`.

## Change it

- **Its width and space:** classes on `Form.Root`, such as `max-w-2xl gap-6`.
- **One long column:** leave `Form.Row` out.
- **In a window:** put the form in a [Dialog](/docs/dialog#close-it-when-the-work-is-done).
- **In several steps:** the block [Make an account](blocks.md#make-an-account) goes from one to the next.
- **The look of every field:** [your theme](/docs/theming).
