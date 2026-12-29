# Blocks

Whole parts of a page, made with the components. Try one, copy it into a file of your project, and change its words. Where the width matters, choose a device above the block.

Each one needs only what [Start](start.md) sets up. Where your own server comes in, a function at the top stands in for it.

## Sign in

Try it empty first. Then with any password, and at last with `darjeeling`.

```tsx live height=430
import { signal } from '@brishstack/js';
import { Alert } from '@brishstack/ui/alert';
import { Button } from '@brishstack/ui/button';
import { Card } from '@brishstack/ui/card';
import { Checkbox } from '@brishstack/ui/checkbox';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';
import { Link } from '@brishstack/ui/link';
import { PasswordInput } from '@brishstack/ui/password-input';
import { Text } from '@brishstack/ui/text';

// Ask your server here. It answers whether the person may come in.
const signIn = async (data: FormData) => {
  await new Promise((done) => setTimeout(done, 800));
  return data.get('password') === 'darjeeling';
};

export default () => {
  const [errors, setErrors] = signal<{ email?: string; password?: string }>({});
  const [state, setState] = signal<'ready' | 'busy' | 'wrong' | 'failed' | 'in'>('ready');

  const send = async (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const wrong = {
      ...(!String(data.get('email')).includes('@') && { email: 'Write the whole address, with an @.' }),
      ...(!data.get('password') && { password: 'Write your password.' }),
    };
    setErrors(wrong);
    const first = Object.keys(wrong)[0];
    if (first) return form.querySelector<HTMLInputElement>(`[name=${first}]`)?.focus();

    setState('busy');
    try {
      setState((await signIn(data)) ? 'in' : 'wrong');
    } catch {
      setState('failed');
    }
  };

  return (
    <Card.Root class="w-full max-w-sm">
      <Card.Title>Welcome back</Card.Title>
      <Card.Description>Sign in to see your orders.</Card.Description>
      <Form.Root onSubmit={send} novalidate>
        {state() === 'wrong' && (
          <Alert.Root variant="danger">
            <Alert.Title>Email and password do not fit</Alert.Title>
            <Alert.Description>Look at both again, or make a new password.</Alert.Description>
          </Alert.Root>
        )}
        {state() === 'failed' && (
          <Alert.Root variant="danger">
            <Alert.Title>We could not reach the shop</Alert.Title>
            <Alert.Description>Try again in a minute.</Alert.Description>
          </Alert.Root>
        )}
        <FormField label="Email" name="email" type="email" autocomplete="username" error={errors().email} />
        <FormField
          as={PasswordInput}
          label="Password"
          name="password"
          autocomplete="current-password"
          error={errors().password}
        />
        <div class="flex flex-wrap items-center justify-between gap-3 text-sm">
          <Checkbox name="stay">Stay signed in</Checkbox>
          <Link href="#new-password">Forgot password?</Link>
        </div>
        <Button type="submit" variant="primary" loading={state() === 'busy'} class="w-full">
          Sign in
        </Button>
        <Text role="status" tone="quiet" class="text-center empty:hidden">
          {state() === 'in' ? 'You are in.' : ''}
        </Text>
      </Form.Root>
    </Card.Root>
  );
};
```

- A mistake stands at its field, and the cursor goes to the first one.
- A wrong password does not say which of the two is wrong. That would tell strangers who has an account.
- `autocomplete` lets a password manager fill in both.

## A table with filters

Search, choose a state, or press Total to sort. The pages follow.

```tsx live=frame height=560
import { SearchIcon } from '@brishstack/icons/jsx';
import { For, memo, signal } from '@brishstack/js';
import { Badge } from '@brishstack/ui/badge';
import { Button } from '@brishstack/ui/button';
import { EmptyState } from '@brishstack/ui/empty-state';
import { Pagination } from '@brishstack/ui/pagination';
import { SearchInput } from '@brishstack/ui/search-input';
import { Select } from '@brishstack/ui/select';
import { Table } from '@brishstack/ui/table';
import { Text } from '@brishstack/ui/text';

const orders = [
  { id: 1049, name: 'Nadia Rahman', state: 'New', total: 36 },
  { id: 1048, name: 'Jonas Weber', state: 'New', total: 14 },
  { id: 1047, name: 'Mei Tanaka', state: 'Late', total: 64 },
  { id: 1046, name: 'Tomás Vega', state: 'Sent', total: 24 },
  { id: 1045, name: 'Amara Okafor', state: 'Sent', total: 118 },
  { id: 1044, name: 'Lena Vogt', state: 'Late', total: 9 },
  { id: 1043, name: 'Rafiq Islam', state: 'Sent', total: 52 },
  { id: 1042, name: 'Clara Dubois', state: 'New', total: 71 },
  { id: 1041, name: 'Owen Hughes', state: 'Sent', total: 33 },
  { id: 1040, name: 'Priya Nair', state: 'Sent', total: 47 },
  { id: 1039, name: 'Marek Nowak', state: 'Sent', total: 28 },
] as const;
const colour = { New: 'info', Late: 'warning', Sent: 'success' } as const;
const perPage = 5;

export default () => {
  const [query, setQuery] = signal('');
  const [state, setState] = signal('all');
  const [order, setOrder] = signal<'ascending' | 'descending' | undefined>(undefined);
  const [page, setPage] = signal(1);
  let field: HTMLInputElement | undefined;

  const found = memo(() => {
    const words = query().trim().toLowerCase();
    const list = orders.filter(
      (one) =>
        (state() === 'all' || one.state === state()) &&
        `${one.id} ${one.name}`.toLowerCase().includes(words),
    );
    if (!order()) return list;
    const way = order() === 'ascending' ? 1 : -1;
    return list.sort((a, b) => (a.total - b.total) * way);
  });
  const shown = () => found().slice((page() - 1) * perPage, page() * perPage);

  // Another list begins at its first page.
  const search = (words: string) => {
    setQuery(words);
    setPage(1);
  };
  const choose = (next: string) => {
    setState(next);
    setPage(1);
  };
  const sort = () => {
    setOrder(order() === 'descending' ? 'ascending' : 'descending');
    setPage(1);
  };

  return (
    <div class="grid w-full gap-4">
      <div class="flex flex-wrap gap-3">
        <SearchInput
          ref={(element: HTMLInputElement) => {
            field = element;
          }}
          aria-label="Search orders"
          placeholder="Name or number"
          class="min-w-48 flex-1"
          value={query()}
          onInput={(event) => search(event.currentTarget.value)}
        />
        <Select.Root value={state()} onValueChange={choose}>
          <Select.Trigger aria-label="State" class="w-40 max-sm:w-full" />
          <Select.Content>
            <Select.Item value="all">All states</Select.Item>
            <Select.Item value="New">New</Select.Item>
            <Select.Item value="Late">Late</Select.Item>
            <Select.Item value="Sent">Sent</Select.Item>
          </Select.Content>
        </Select.Root>
      </div>
      {found().length ? (
        <Table.Root aria-label="Orders">
          <Table.Header>
            <Table.Row>
              <Table.Head class="max-sm:hidden">Order</Table.Head>
              <Table.Head>Name</Table.Head>
              <Table.Head>State</Table.Head>
              <Table.Head aria-sort={order()} class="text-end">
                <button type="button" onClick={sort} class="cursor-pointer font-[inherit] underline-offset-4 hover:underline">
                  Total <span aria-hidden="true">{order() ? (order() === 'ascending' ? '↑' : '↓') : '↕'}</span>
                </button>
              </Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <For each={shown()}>
              {(one) => (
                <Table.Row>
                  <Table.Cell class="max-sm:hidden">{one.id}</Table.Cell>
                  <Table.Cell class="font-semibold whitespace-nowrap">{one.name}</Table.Cell>
                  <Table.Cell>
                    <Badge variant={colour[one.state]}>{one.state}</Badge>
                  </Table.Cell>
                  <Table.Cell class="text-end">€{one.total}</Table.Cell>
                </Table.Row>
              )}
            </For>
          </Table.Body>
        </Table.Root>
      ) : (
        <EmptyState.Root>
          <SearchIcon />
          <EmptyState.Title>No order fits</EmptyState.Title>
          <EmptyState.Description>Try fewer letters, or look in all states.</EmptyState.Description>
          <EmptyState.Actions>
            <Button
              onClick={() => {
                search('');
                choose('all');
                field?.focus();
              }}
            >
              Show all orders
            </Button>
          </EmptyState.Actions>
        </EmptyState.Root>
      )}
      <div class="flex flex-wrap items-center justify-between gap-3">
        <Text role="status" tone="quiet">
          {found().length === 1 ? '1 order' : `${found().length} orders`}
        </Text>
        {found().length > perPage && (
          <Pagination count={Math.ceil(found().length / perPage)} page={page()} onPageChange={setPage} />
        )}
      </div>
    </div>
  );
};
```

- A screen reader hears how many orders are left after each change, and which way the column is sorted.
- On a phone the number is left out, so that the total stays in sight.
- When nothing fits, one press brings all of them back, and the cursor goes to the search field, since that button is gone.
- With thousands of orders, let the server search, sort and cut into pages. The page keeps the same parts.

## Settings

Fields are saved with a button. A switch works at once. What cannot be undone asks for a word first.

```tsx live=frame height=740
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Card } from '@brishstack/ui/card';
import { ConfirmDialog } from '@brishstack/ui/confirm-dialog';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';
import { Separator } from '@brishstack/ui/separator';
import { Switch } from '@brishstack/ui/switch';
import { createToaster, Toaster } from '@brishstack/ui/toast';

// Send it to your server here.
const save = (_what: unknown) => new Promise((done) => setTimeout(done, 600));
const toaster = createToaster();

export default () => {
  const [saving, setSaving] = signal(false);
  const [news, setNews] = signal(true);
  const [texts, setTexts] = signal(false);

  const saveProfile = async (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault();
    setSaving(true);
    try {
      await save(new FormData(event.currentTarget));
      toaster.add({ title: 'Your profile is saved', variant: 'success' });
    } catch {
      toaster.add({ title: 'Not saved. Try again.', variant: 'danger' });
    } finally {
      setSaving(false);
    }
  };
  // The switch moves at once, and goes back when the server says no.
  const change = async (name: string, set: (on: boolean) => void, on: boolean) => {
    set(on);
    try {
      await save({ [name]: on });
    } catch {
      set(!on);
      toaster.add({ title: 'Not changed. Try again.', variant: 'danger' });
    }
  };

  return (
    <div class="grid w-full max-w-xl gap-5">
      <Card.Root>
        <Card.Title>Profile</Card.Title>
        <Card.Description>Your name stands on every parcel.</Card.Description>
        <Form.Root onSubmit={saveProfile}>
          <Form.Row>
            <FormField label="Name" name="name" autocomplete="name" value="Nadia Rahman" required />
            <FormField label="Email" name="email" type="email" autocomplete="email" value="nadia@example.com" required />
          </Form.Row>
          <Form.Actions>
            <Button type="submit" variant="primary" loading={saving()}>
              Save
            </Button>
          </Form.Actions>
        </Form.Root>
      </Card.Root>

      <Card.Root>
        <Card.Title>Messages</Card.Title>
        <div class="grid gap-4">
          <Switch checked={news()} onCheckedChange={(on) => change('news', setNews, on)}>
            Tell me about new teas
          </Switch>
          <Separator />
          <Switch checked={texts()} onCheckedChange={(on) => change('texts', setTexts, on)}>
            Send a text when a parcel leaves
          </Switch>
        </div>
      </Card.Root>

      <Card.Root>
        <Card.Title>Delete the account</Card.Title>
        <Card.Description>Your orders and addresses go with it.</Card.Description>
        <Card.Footer>
          <ConfirmDialog
            title="Delete your account?"
            description="It cannot be brought back."
            action="Delete the account"
            phrase="delete"
            onConfirm={() => save('delete')}
          >
            <ConfirmDialog.Trigger as={Button} variant="danger">
              Delete the account
            </ConfirmDialog.Trigger>
          </ConfirmDialog>
        </Card.Footer>
      </Card.Root>
      <Toaster toaster={toaster} />
    </div>
  );
};
```

- Put one `Toaster` near the root of your app, not in each page. Here it is in the block, so that the block works alone.

## Make an account

Two steps: the address, then the code from the email. Here the code is `123456`.

```tsx live height=440
import { Show, signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Card } from '@brishstack/ui/card';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';
import { PasswordInput } from '@brishstack/ui/password-input';
import { PinInput } from '@brishstack/ui/pin-input';
import { Text } from '@brishstack/ui/text';

const wait = () => new Promise((done) => setTimeout(done, 700));
// Make the account and send the code here.
const sendCode = (_email: string, _password: string) => wait();
// Ask your server whether the code is right.
const checkCode = (code: string) => wait().then(() => code === '123456');

export default () => {
  const [email, setEmail] = signal('');
  const [password, setPassword] = signal('');
  const [step, setStep] = signal<'form' | 'code' | 'done'>('form');
  const [busy, setBusy] = signal(false);
  const [error, setError] = signal('');
  const isLong = () => password().length >= 8;
  let title: HTMLElement | undefined;

  /** Shows that something is under way, and says so when it fails. */
  const run = async (what: () => Promise<void>) => {
    setBusy(true);
    setError('');
    try {
      await what();
    } catch {
      setError('That did not work. Try again in a minute.');
    } finally {
      setBusy(false);
    }
  };
  const send = (event: SubmitEvent) => {
    event.preventDefault();
    if (!isLong()) return setError('Use at least 8 letters for the password.');
    run(async () => {
      await sendCode(email(), password());
      setStep('code');
    });
  };
  const check = (code: string) =>
    run(async () => {
      if (!(await checkCode(code))) {
        setError('This is not the code. Look at the newest email.');
        return;
      }
      setStep('done');
      // The field is gone, so go to the words that took its place.
      title?.focus();
    });

  return (
    <Card.Root class="w-full max-w-sm">
      <Card.Title
        tabindex={-1}
        ref={(element: HTMLElement) => {
          title = element;
        }}
        class="outline-none"
      >
        {{ form: 'Make an account', code: 'Look at your email', done: 'Welcome' }[step()]}
      </Card.Title>
      <Show when={step() === 'form'}>
        <Card.Description>To follow your parcels and order again.</Card.Description>
        <Form.Root onSubmit={send}>
          <FormField
            label="Email"
            type="email"
            autocomplete="username"
            required
            value={email()}
            onInput={(event) => setEmail(event.currentTarget.value)}
          />
          <FormField
            as={PasswordInput}
            label="Password"
            autocomplete="new-password"
            required
            onInput={(event) => setPassword(event.currentTarget.value)}
            strength={
              isLong() ? { score: 3, text: 'Good. Longer is stronger.' } : { score: password() ? 1 : 0, text: 'At least 8 letters.' }
            }
            error={error() || undefined}
          />
          <Button type="submit" variant="primary" loading={busy()} class="w-full">
            Go on
          </Button>
        </Form.Root>
      </Show>
      <Show when={step() === 'code'}>
        <Card.Description>We sent six digits to {email()}.</Card.Description>
        <FormField
          as={PinInput}
          label="Code"
          autofocus
          onComplete={check}
          description={busy() ? 'Checking …' : 'It works for ten minutes.'}
          error={error() || undefined}
        />
        <Button
          variant="ghost"
          onClick={() => {
            setStep('form');
            setPassword('');
            setError('');
          }}
        >
          Another address
        </Button>
      </Show>
      <Show when={step() === 'done'}>
        <Text>Your account is ready.</Text>
      </Show>
    </Card.Root>
  );
};
```

- The password is judged by its length only. Rules such as "one sign and one digit" make people choose worse ones.
- The code is checked once all six digits are there, also when it is pasted.

## The first page of an office

The pages at the side, some numbers, and what came in last. On a phone the pages open from a button.

```tsx live=frame height=670
import { BoxIcon, HomeIcon, MenuIcon, SettingsIcon, UsersIcon } from '@brishstack/icons/jsx';
import { For } from '@brishstack/js';
import { Avatar } from '@brishstack/ui/avatar';
import { Badge } from '@brishstack/ui/badge';
import { Card } from '@brishstack/ui/card';
import { Heading } from '@brishstack/ui/heading';
import { IconButton } from '@brishstack/ui/icon-button';
import { Link } from '@brishstack/ui/link';
import { List } from '@brishstack/ui/list';
import { Sheet } from '@brishstack/ui/sheet';
import { Sidebar } from '@brishstack/ui/sidebar';
import { Stat } from '@brishstack/ui/stat';

const orders = [
  { id: 1049, name: 'Nadia Rahman', tea: 'Darjeeling, 200 g', state: 'New' },
  { id: 1048, name: 'Jonas Weber', tea: 'Assam, 100 g', state: 'New' },
  { id: 1047, name: 'Mei Tanaka', tea: 'Sylhet green, 500 g', state: 'Late' },
] as const;

// The same pages at the side and in the menu of a phone.
const Pages = (props: { class?: string }) => (
  <Sidebar.Root aria-label="Office" class={props.class}>
    <Sidebar.Header>Tea house</Sidebar.Header>
    <Sidebar.Group label="Work">
      <Sidebar.Item href="#home" active>
        <HomeIcon /> Today
      </Sidebar.Item>
      <Sidebar.Item href="#orders">
        <BoxIcon /> Orders <Sidebar.Badge>8</Sidebar.Badge>
      </Sidebar.Item>
      <Sidebar.Item href="#people">
        <UsersIcon /> Customers
      </Sidebar.Item>
      <Sidebar.Item href="#settings">
        <SettingsIcon /> Settings
      </Sidebar.Item>
    </Sidebar.Group>
  </Sidebar.Root>
);

export default () => (
  <div class="grid w-full items-start gap-6 md:grid-cols-[13rem_minmax(0,1fr)]">
    <Pages class="max-md:hidden" />
    <div class="grid min-w-0 gap-6">
      <header class="flex items-center gap-3">
        <Sheet.Root>
          <Sheet.Trigger as={IconButton} label="Pages" variant="ghost" class="md:hidden">
            <MenuIcon />
          </Sheet.Trigger>
          <Sheet.Content side="start">
            <Sheet.Title class="sr-only">Pages</Sheet.Title>
            <Pages class="w-full border-0" />
          </Sheet.Content>
        </Sheet.Root>
        <Heading level={3} size="lg" class="me-auto">
          Today
        </Heading>
        <Avatar name="Nadia Rahman" />
      </header>
      <Card.Root>
        <div class="grid grid-cols-2 gap-5 lg:grid-cols-4">
          <Stat label="Sales" value="€1,240" change="12% more" trend="up" />
          <Stat label="Orders" value="38" change="5 more" trend="up" />
          <Stat label="Late" value="3" change="2 more" trend="up" tone="danger" />
          <Stat label="Sent back" value="1" change="1 less" trend="down" tone="success" />
        </div>
      </Card.Root>
      <Card.Root>
        <div class="flex items-baseline justify-between gap-3">
          <Card.Title>New orders</Card.Title>
          <Link href="#orders" class="text-sm">
            All orders
          </Link>
        </div>
        <List.Root>
          <For each={orders}>
            {(order) => (
              <List.Link href={`#${order.id}`}>
                <Avatar name={order.name} />
                <List.Content title={order.name} description={order.tea} />
                <Badge variant={order.state === 'Late' ? 'warning' : 'info'}>{order.state}</Badge>
              </List.Link>
            )}
          </For>
        </List.Root>
      </Card.Root>
    </div>
  </div>
);
```

- The pages are written once and stand in two places. CSS shows the right one, so nothing jumps while the page loads.
- Each number says in words how it moved. The arrow and its colour do not reach everyone.

## An order

What was bought, where it goes, and how far it is.

```tsx live=frame height=650
import { For, signal } from '@brishstack/js';
import { Badge } from '@brishstack/ui/badge';
import { Button } from '@brishstack/ui/button';
import { Card } from '@brishstack/ui/card';
import { ConfirmDialog } from '@brishstack/ui/confirm-dialog';
import { DescriptionList } from '@brishstack/ui/description-list';
import { Heading } from '@brishstack/ui/heading';
import { Table } from '@brishstack/ui/table';
import { Text } from '@brishstack/ui/text';
import { Timeline } from '@brishstack/ui/timeline';

const items = [
  { name: 'Darjeeling, first harvest', bags: 2, price: 14 },
  { name: 'Assam', bags: 1, price: 8 },
];
const delivery = 4;
const total = items.reduce((sum, { bags, price }) => sum + bags * price, delivery);

// Tell your server here.
const callOff = () => new Promise<void>((done) => setTimeout(done, 700));

export default () => {
  const [isOff, setOff] = signal(false);
  let title: HTMLElement | undefined;

  return (
    <div class="grid w-full gap-5">
      <header class="flex flex-wrap items-center gap-3">
        <Heading
          level={3}
          size="lg"
          tabindex={-1}
          ref={(element: HTMLElement) => {
            title = element;
          }}
          class="outline-none"
        >
          Order 1049
        </Heading>
        <span role="status" class="me-auto">
          <Badge variant={isOff() ? 'neutral' : 'info'}>{isOff() ? 'Called off' : 'Packed'}</Badge>
        </span>
        {!isOff() && (
          <ConfirmDialog
            title="Call off order 1049?"
            description="You get your money back in two or three days."
            action="Call it off"
            labels={{ cancel: 'Keep it' }}
            onConfirm={async () => {
              await callOff();
              setOff(true);
              // Its button is gone, so go to the top of the order.
              title?.focus();
            }}
          >
            <ConfirmDialog.Trigger as={Button}>Call off</ConfirmDialog.Trigger>
          </ConfirmDialog>
        )}
      </header>
      <div class="grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_15rem]">
        <Table.Root aria-label="What you bought">
          <Table.Header>
            <Table.Row>
              <Table.Head>Tea</Table.Head>
              <Table.Head class="text-end">Bags</Table.Head>
              <Table.Head class="text-end">Price</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <For each={items}>
              {({ name, bags, price }) => (
                <Table.Row>
                  <Table.Cell>{name}</Table.Cell>
                  <Table.Cell class="text-end">{bags}</Table.Cell>
                  <Table.Cell class="text-end">€{bags * price}</Table.Cell>
                </Table.Row>
              )}
            </For>
          </Table.Body>
          <Table.Footer>
            <Table.Row>
              <Table.Cell colspan={2}>Together, with €{delivery} for delivery</Table.Cell>
              <Table.Cell class="text-end">€{total}</Table.Cell>
            </Table.Row>
          </Table.Footer>
        </Table.Root>
        <div class="grid gap-5">
          <Card.Root>
            <Card.Title>Delivery</Card.Title>
            {isOff() ? (
              <Text>We will not send this order.</Text>
            ) : (
              <Timeline.Root>
                <Timeline.Item title="Ordered" time="Monday, 18:02" />
                <Timeline.Item title="Packed" time="Today, 9:10" current />
              </Timeline.Root>
            )}
          </Card.Root>
          <Card.Root>
            <Card.Title>Goes to</Card.Title>
            <DescriptionList.Root>
              <DescriptionList.Term>Name</DescriptionList.Term>
              <DescriptionList.Details>Nadia Rahman</DescriptionList.Details>
              <DescriptionList.Term>Street</DescriptionList.Term>
              <DescriptionList.Details>Lake Road 12</DescriptionList.Details>
              <DescriptionList.Term>Town</DescriptionList.Term>
              <DescriptionList.Details>Dhaka 1205</DescriptionList.Details>
            </DescriptionList.Root>
          </Card.Root>
        </div>
      </div>
    </div>
  );
};
```

- The two buttons of the question say what they do. "Cancel" would mean two things here.

## A basket

Change the number of bags, take one out, or bring it back.

```tsx live height=440
import { ShoppingCartIcon, TrashIcon } from '@brishstack/icons/jsx';
import { For, signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Card } from '@brishstack/ui/card';
import { EmptyState } from '@brishstack/ui/empty-state';
import { IconButton } from '@brishstack/ui/icon-button';
import { NumberInput } from '@brishstack/ui/number-input';
import { Separator } from '@brishstack/ui/separator';
import { Text } from '@brishstack/ui/text';

const start = [
  { id: 'darjeeling', name: 'Darjeeling', price: 14 },
  { id: 'assam', name: 'Assam', price: 8 },
  { id: 'jasmine', name: 'Jasmine', price: 11 },
];

export default () => {
  const [teas, setTeas] = signal(start);
  const [bags, setBags] = signal<Record<string, number>>({ darjeeling: 2, assam: 1, jasmine: 1 });
  const [gone, setGone] = signal('');
  const total = () => teas().reduce((sum, { id, price }) => sum + price * (bags()[id] ?? 1), 0);
  let back: HTMLButtonElement | undefined;
  let title: HTMLElement | undefined;

  const takeOut = (id: string, name: string) => {
    setTeas(teas().filter((tea) => tea.id !== id));
    setGone(name);
    // The button that was pressed is gone, so go to the one that brings it back.
    back?.focus();
  };
  const bringBack = () => {
    setTeas(start.filter((tea) => teas().includes(tea) || tea.name === gone()));
    setGone('');
    title?.focus();
  };

  return (
    <Card.Root class="w-full max-w-md">
      <Card.Title
        tabindex={-1}
        ref={(element: HTMLElement) => {
          title = element;
        }}
        class="outline-none"
      >
        Your basket
      </Card.Title>
      {teas().length ? (
        <>
          <ul class="grid gap-4">
            <For each={teas()}>
              {({ id, name, price }) => (
                <li class="flex items-center gap-3">
                  <div class="min-w-0 flex-1">
                    <p class="truncate font-semibold">{name}</p>
                    <Text tone="quiet" size="sm">
                      €{price} a bag
                    </Text>
                  </div>
                  <NumberInput
                    aria-label={`Bags of ${name}`}
                    class="w-28"
                    min={1}
                    max={20}
                    value={bags()[id] ?? 1}
                    onValueChange={(count) => setBags({ ...bags(), [id]: count ?? 1 })}
                  />
                  <IconButton label={`Take out ${name}`} variant="ghost" onClick={() => takeOut(id, name)}>
                    <TrashIcon />
                  </IconButton>
                </li>
              )}
            </For>
          </ul>
          <Separator />
          <p class="flex justify-between font-semibold" role="status">
            Together <span class="tabular-nums">€{total()}</span>
          </p>
          <Button variant="primary">Check out</Button>
        </>
      ) : (
        <EmptyState.Root>
          <ShoppingCartIcon />
          <EmptyState.Title>Nothing in it yet</EmptyState.Title>
          <EmptyState.Description>Your teas will wait here for you.</EmptyState.Description>
        </EmptyState.Root>
      )}
      <Button
        ref={(element: HTMLButtonElement) => {
          back = element;
        }}
        variant="ghost"
        class={gone() ? '' : 'invisible'}
        onClick={bringBack}
      >
        Bring back {gone()}
      </Button>
    </Card.Root>
  );
};
```

- Taking something out needs no question first, since one press brings it back.
- The place for that button is always there, so nothing on the page jumps.

## Check out

Delivery, payment, and a last look. People can go back without losing what they wrote.

```tsx live height=520
import { Show, signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Card } from '@brishstack/ui/card';
import { DescriptionList } from '@brishstack/ui/description-list';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';
import { RadioGroup } from '@brishstack/ui/radio-group';
import { Stepper } from '@brishstack/ui/stepper';

const steps = [{ title: 'Delivery' }, { title: 'Payment' }, { title: 'Last look' }];
const ways: Record<string, string> = { card: 'Card', bank: 'Bank transfer', door: 'At the door' };

// Send the order to your server here.
const order = (_what: unknown) => new Promise<void>((done) => setTimeout(done, 800));

export default () => {
  const [step, setStep] = signal(1);
  const [name, setName] = signal('');
  const [street, setStreet] = signal('');
  const [way, setWay] = signal('card');
  const [busy, setBusy] = signal(false);
  const [error, setError] = signal('');
  let title: HTMLElement | undefined;

  const go = (next: number) => {
    setStep(next);
    setError('');
    // So that a screen reader reads where people are now.
    title?.focus();
  };
  const next = async (event: SubmitEvent) => {
    event.preventDefault();
    if (step() < steps.length) return go(step() + 1);
    setBusy(true);
    try {
      await order({ name: name(), street: street(), way: way() });
      go(step() + 1);
    } catch {
      setError('The order did not get through. Nothing was paid. Try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card.Root class="w-full max-w-lg">
      <Stepper aria-label="Order" current={step()} steps={steps} />
      <Card.Title
        tabindex={-1}
        ref={(element: HTMLElement) => {
          title = element;
        }}
        class="outline-none"
      >
        {steps[step() - 1]?.title ?? 'Thank you'}
      </Card.Title>
      <Show when={step() <= steps.length} fallback={<p>Your tea leaves tomorrow. We sent you an email.</p>}>
        <Form.Root onSubmit={next}>
          <Show when={step() === 1}>
            <FormField
              label="Name"
              autocomplete="name"
              required
              value={name()}
              onInput={(event) => setName(event.currentTarget.value)}
            />
            <FormField
              label="Street and number"
              autocomplete="address-line1"
              required
              value={street()}
              onInput={(event) => setStreet(event.currentTarget.value)}
            />
          </Show>
          <Show when={step() === 2}>
            <RadioGroup.Root aria-label="How to pay" value={way()} onValueChange={setWay}>
              <RadioGroup.Item value="card">Card</RadioGroup.Item>
              <RadioGroup.Item value="bank" description="We send it when the money is here">
                Bank transfer
              </RadioGroup.Item>
              <RadioGroup.Item value="door" description="€2 more">
                At the door
              </RadioGroup.Item>
            </RadioGroup.Root>
          </Show>
          <Show when={step() === 3}>
            <DescriptionList.Root>
              <DescriptionList.Term>Goes to</DescriptionList.Term>
              <DescriptionList.Details>
                {name()}, {street()}
              </DescriptionList.Details>
              <DescriptionList.Term>Payment</DescriptionList.Term>
              <DescriptionList.Details>{ways[way()]}</DescriptionList.Details>
              <DescriptionList.Term>Together</DescriptionList.Term>
              <DescriptionList.Details>€{way() === 'door' ? 42 : 40}</DescriptionList.Details>
            </DescriptionList.Root>
          </Show>
          <p role="alert" class="text-sm text-danger-text empty:hidden">
            {error()}
          </p>
          <Form.Actions>
            {step() > 1 && (
              <Button disabled={busy()} onClick={() => go(step() - 1)}>
                Back
              </Button>
            )}
            <Button type="submit" variant="primary" loading={busy()}>
              {step() === steps.length ? 'Order and pay' : 'Go on'}
            </Button>
          </Form.Actions>
        </Form.Root>
      </Show>
    </Card.Root>
  );
};
```

- The last button says that it costs money.
- For the number of a card, use the fields of your payment service. Then it never passes through your server.

## People and their rights

Ask somebody in, change what they may do, or take them out.

```tsx live=frame height=560
import { CloseIcon } from '@brishstack/icons/jsx';
import { For, signal } from '@brishstack/js';
import { Avatar } from '@brishstack/ui/avatar';
import { Button } from '@brishstack/ui/button';
import { Card } from '@brishstack/ui/card';
import { ConfirmDialog } from '@brishstack/ui/confirm-dialog';
import { FormField } from '@brishstack/ui/form-field';
import { IconButton } from '@brishstack/ui/icon-button';
import { List } from '@brishstack/ui/list';
import { Select } from '@brishstack/ui/select';
import { createToaster, Toaster } from '@brishstack/ui/toast';

const toaster = createToaster();
const first = [
  { email: 'nadia@example.com', name: 'Nadia Rahman', right: 'owner' },
  { email: 'jonas@example.com', name: 'Jonas Weber', right: 'edit' },
  { email: 'mei@example.com', name: 'Mei Tanaka', right: 'read' },
];

export default () => {
  const [people, setPeople] = signal(first);
  const [error, setError] = signal('');
  let field: HTMLInputElement | undefined;

  const ask = (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get('email')).trim().toLowerCase();
    if (!email.includes('@')) return setError('Write the whole address, with an @.');
    if (people().some((one) => one.email === email)) return setError('This person is here already.');
    setError('');
    setPeople([...people(), { email, name: email, right: 'read' }]);
    event.currentTarget.reset();
    toaster.add({ title: `We wrote to ${email}`, variant: 'success' });
  };
  const change = (email: string, right: string) =>
    setPeople(people().map((one) => (one.email === email ? { ...one, right } : one)));

  return (
    <Card.Root class="w-full max-w-2xl">
      <Card.Title>People</Card.Title>
      <form class="flex items-start gap-3" onSubmit={ask} novalidate>
        <FormField
          label="Email"
          name="email"
          type="email"
          autocomplete="off"
          ref={(element: HTMLInputElement) => {
            field = element;
          }}
          error={error() || undefined}
          class="min-w-0 flex-1"
        />
        <Button type="submit" variant="primary" class="mt-[1.6rem]">
          Ask in
        </Button>
      </form>
      <List.Root>
        <For each={people()} key={(one) => one.email}>
          {(one) => (
            <List.Item>
              <Avatar name={one.name} class="max-sm:hidden" />
              <List.Content title={one.name} description={one.email} />
              {one.right === 'owner' ? (
                <span class="px-3 text-sm text-quiet">Owner</span>
              ) : (
                <>
                  <Select.Root defaultValue={one.right} onValueChange={(right) => change(one.email, right)}>
                    <Select.Trigger aria-label={`What ${one.name} may do`} class="w-32" />
                    <Select.Content>
                      <Select.Item value="read">Can read</Select.Item>
                      <Select.Item value="edit">Can change</Select.Item>
                    </Select.Content>
                  </Select.Root>
                  <ConfirmDialog
                    title={`Take out ${one.name}?`}
                    description="They cannot open the shop any more. You can ask them in again."
                    action="Take out"
                    onConfirm={() => {
                      setPeople(people().filter(({ email }) => email !== one.email));
                      // The row with its button is gone.
                      field?.focus();
                    }}
                  >
                    <ConfirmDialog.Trigger as={IconButton} variant="ghost" label={`Take out ${one.name}`}>
                      <CloseIcon />
                    </ConfirmDialog.Trigger>
                  </ConfirmDialog>
                </>
              )}
            </List.Item>
          )}
        </For>
      </List.Root>
      <Toaster toaster={toaster} />
    </Card.Root>
  );
};
```

- The owner has no select, so nobody can lock everyone out. Check that on your server too.

## Send photos

Drop them, see how far each one is, and take out a wrong one.

```tsx live height=420
import { For, signal } from '@brishstack/js';
import { Card } from '@brishstack/ui/card';
import { FileUpload } from '@brishstack/ui/file-upload';

interface Photo {
  name: string;
  /** How much of it was sent, in percent. A signal, so that only this changes in its row. */
  done: () => number;
  error?: string;
}

// This only counts. For real progress send the file with XMLHttpRequest, and read `upload.onprogress`.
const send = (_file: File, tell: (percent: number) => void) => {
  let percent = 0;
  const timer = setInterval(() => {
    percent = Math.min(100, percent + 10);
    tell(percent);
    if (percent === 100) clearInterval(timer);
  }, 150);
};

export default () => {
  const [photos, setPhotos] = signal<Photo[]>([]);

  const add = (files: File[], rejected: { file: File; reason: string }[]) => {
    const right = files.map((file) => {
      const [done, setDone] = signal(0);
      send(file, setDone);
      return { name: file.name, done };
    });
    const wrong = rejected.map(({ file, reason }) => ({
      name: file.name,
      done: () => 0,
      error: reason === 'size' ? 'Larger than 10 MB.' : 'This is not a picture.',
    }));
    setPhotos([...photos(), ...right, ...wrong]);
  };

  return (
    <Card.Root class="w-full max-w-md">
      <Card.Title>Photos of the tea</Card.Title>
      <FileUpload.Root
        label="Drop photos here"
        hint="Up to 10 MB each"
        accept="image/*"
        maxSize={10_000_000}
        multiple
        onFiles={add}
      />
      <ul>
        <For each={photos()}>
          {(photo) => (
            <FileUpload.Item
              name={photo.name}
              error={photo.error}
              progress={photo.error || photo.done() === 100 ? undefined : photo.done()}
              note={photo.done() === 100 ? 'Sent' : undefined}
              onRemove={() => setPhotos(photos().filter((other) => other !== photo))}
            />
          )}
        </For>
      </ul>
    </Card.Root>
  );
};
```

- A file that does not fit stays in the list with its reason. The others go on.
