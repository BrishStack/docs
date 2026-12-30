# Page layouts

The frame of a whole page: where the menu is, what scrolls, and what happens on a phone. Choose a device above each one, copy it, and put your own content in.

| You make | Take |
| --- | --- |
| a website with a few pages | [a website](#a-website) |
| a tool that people work in all day | [an app](#an-app-with-a-sidebar) |
| mail, orders, tickets: many things of one kind | [a list with details](#a-list-with-details) |
| a guide, an article, your terms | [a long text](#a-long-text) |
| a page to sign in or sign up | [two halves](#two-halves) |

What goes inside, such as a table with filters or a settings form, is in [Blocks](blocks.md).

## A website

The header stays at the top. On a phone its links move into a [Sheet](/docs/sheet). The footer is at the end of the window, also when the page is short.

```tsx live=frame height=620
import { MenuIcon } from '@brishstack/icons/jsx';
import { For, signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Card } from '@brishstack/ui/card';
import { Heading } from '@brishstack/ui/heading';
import { IconButton } from '@brishstack/ui/icon-button';
import { Link } from '@brishstack/ui/link';
import { List } from '@brishstack/ui/list';
import { NavigationMenu } from '@brishstack/ui/navigation-menu';
import { Sheet } from '@brishstack/ui/sheet';
import { Text } from '@brishstack/ui/text';

// One list for the header and for the menu of a phone.
const pages = [
  { title: 'Walks', to: '#walks' },
  { title: 'Prices', to: '#prices' },
  { title: 'About us', to: '#about' },
];

const Header = () => {
  const [open, setOpen] = signal(false);

  return (
    <header class="sticky top-0 z-10 border-b border-line bg-canvas">
      <div class="mx-auto flex h-16 max-w-5xl items-center gap-4 px-5">
        <a href="#home" class="me-auto font-semibold text-ink no-underline">
          Hill Walks
        </a>
        <NavigationMenu.Root aria-label="Main" class="w-auto max-md:hidden">
          <NavigationMenu.List>
            <For each={pages}>
              {(page) => (
                <NavigationMenu.Item>
                  <NavigationMenu.Link href={page.to}>{page.title}</NavigationMenu.Link>
                </NavigationMenu.Item>
              )}
            </For>
          </NavigationMenu.List>
        </NavigationMenu.Root>
        <Button size="sm" variant="primary">
          Book
        </Button>
        <Sheet.Root open={open()} onOpenChange={setOpen}>
          <Sheet.Trigger as={IconButton} label="Menu" variant="ghost" class="md:hidden">
            <MenuIcon />
          </Sheet.Trigger>
          <Sheet.Content>
            <Sheet.Title>Menu</Sheet.Title>
            <nav aria-label="Main">
              <List.Root>
                <For each={pages}>
                  {(page) => (
                    <List.Link href={page.to} onClick={() => setOpen(false)}>
                      {page.title}
                    </List.Link>
                  )}
                </For>
              </List.Root>
            </nav>
          </Sheet.Content>
        </Sheet.Root>
      </div>
    </header>
  );
};

export default () => (
  <div class="flex min-h-dvh flex-col bg-canvas text-ink">
    <a
      href="#content"
      class="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-canvas focus:p-3"
    >
      Skip to the content
    </a>
    <Header />
    <main id="content" class="mx-auto grid w-full max-w-5xl flex-1 content-start gap-8 px-5 py-10">
      <div class="grid gap-2">
        <Heading level={1} size="xl">
          Walks for this month
        </Heading>
        <Text tone="quiet">With a guide, for everyone from 8 years.</Text>
      </div>
      <div class="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-4">
        <For each={['The lake', 'The old mill', 'The high path']}>
          {(walk) => (
            <Card.Root>
              <Card.Title as="h2">{walk}</Card.Title>
              <Card.Description>Three hours, on Saturday at 9.</Card.Description>
              <Card.Footer>
                <Button size="sm" aria-label={`Read more about ${walk.toLowerCase()}`}>
                  Read more
                </Button>
              </Card.Footer>
            </Card.Root>
          )}
        </For>
      </div>
    </main>
    <footer class="border-t border-line">
      <div class="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-6">
        <Text size="sm" tone="quiet" class="me-auto">
          Hill Walks, since 2009
        </Text>
        <Link href="#contact" class="text-sm">
          Contact
        </Link>
        <Link href="#terms" class="text-sm">
          Terms
        </Link>
      </div>
    </footer>
  </div>
);
```

- `flex-1` on `<main>` takes the room that is left, and so the footer goes to the end.
- `max-w-5xl` is how wide the page gets. It stands in the header, the content and the footer: change all three.
- The first link is for people who use the keyboard. It shows only when Tab reaches it.

## An app with a sidebar

The window itself never scrolls. The pages stay at the side, the bar at the top, and only the content moves. On a phone the sidebar opens from a button.

```tsx live=frame height=600
import { BoxIcon, HomeIcon, MenuIcon, PlusIcon, UsersIcon } from '@brishstack/icons/jsx';
import { For, signal } from '@brishstack/js';
import { Avatar } from '@brishstack/ui/avatar';
import { Button } from '@brishstack/ui/button';
import { Heading } from '@brishstack/ui/heading';
import { IconButton } from '@brishstack/ui/icon-button';
import { List } from '@brishstack/ui/list';
import { Sheet } from '@brishstack/ui/sheet';
import { Sidebar } from '@brishstack/ui/sidebar';

const pages = [
  { title: 'Home', Icon: HomeIcon },
  { title: 'Parcels', Icon: BoxIcon },
  { title: 'People', Icon: UsersIcon },
];

export default () => {
  const [page, setPage] = signal('Parcels');
  const [open, setOpen] = signal(false);

  // The same pages at the side and in the menu of a phone. With a router, `href` is enough.
  const Pages = (props: { class: string }) => (
    <Sidebar.Root aria-label="Pages" class={props.class}>
      <Sidebar.Header>Parcels</Sidebar.Header>
      <Sidebar.Group>
        <For each={pages}>
          {({ title, Icon }) => (
            <Sidebar.Item
              href={`#${title.toLowerCase()}`}
              active={page() === title}
              onClick={(event) => {
                event.preventDefault();
                setPage(title);
                setOpen(false);
              }}
            >
              <Icon /> {title}
            </Sidebar.Item>
          )}
        </For>
      </Sidebar.Group>
      <Sidebar.Footer>
        <Avatar size="sm" name="Ana Silva" /> Ana Silva
      </Sidebar.Footer>
    </Sidebar.Root>
  );

  return (
    <div class="flex h-dvh bg-canvas text-ink">
      <Pages class="w-56 shrink-0 rounded-none border-y-0 border-s-0 max-md:hidden" />
      <div class="flex min-w-0 flex-1 flex-col">
        <header class="flex h-16 shrink-0 items-center gap-3 border-b border-line px-5">
          <Sheet.Root open={open()} onOpenChange={setOpen}>
            <Sheet.Trigger as={IconButton} label="Pages" variant="ghost" class="md:hidden">
              <MenuIcon />
            </Sheet.Trigger>
            <Sheet.Content side="start" class="w-64">
              <Sheet.Title class="sr-only">Pages</Sheet.Title>
              <Pages class="w-full border-0 p-0" />
            </Sheet.Content>
          </Sheet.Root>
          <Heading level={1} size="md" class="me-auto">
            {page()}
          </Heading>
          <Button size="sm" variant="primary">
            <PlusIcon /> New
          </Button>
        </header>
        <main class="min-h-0 flex-1 overflow-y-auto p-5" tabindex={0} aria-label={page()}>
          <List.Root>
            <For each={Array.from({ length: 24 }, (_, index) => index + 1)}>
              {(number) => (
                <List.Item>
                  <List.Content title={`${page()} ${number}`} description="Changed today" />
                </List.Item>
              )}
            </For>
          </List.Root>
        </main>
      </div>
    </div>
  );
};
```

- `h-dvh` is the height of the window, also on a phone whose address bar comes and goes.
- `min-h-0` lets `<main>` get smaller than its content. Without it, the whole page would scroll.
- `min-w-0` does the same for the width, so that a wide table scrolls and does not push the page apart.
- `tabindex={0}` lets people scroll the content with the arrow keys.

## A list with details

Beside each other where there is room. On a phone, first the list, then the one that was chosen, with a way back.

```tsx live=frame height=560
import { ArrowLeftIcon } from '@brishstack/icons/jsx';
import { For, signal } from '@brishstack/js';
import { Heading } from '@brishstack/ui/heading';
import { IconButton } from '@brishstack/ui/icon-button';
import { Text } from '@brishstack/ui/text';

const letters = [
  { id: 1, from: 'Ana Silva', title: 'The keys', text: 'I left them with the neighbour.' },
  { id: 2, from: 'Ben Okafor', title: 'Lunch on Friday?', text: 'There is a new place at the river.' },
  { id: 3, from: 'Chen Li', title: 'The photos', text: 'All 240 are in the folder now.' },
];

export default () => {
  const [chosen, setChosen] = signal(1);
  // Only a phone looks at this: there, one of the two is on the screen.
  const [reads, setReads] = signal(false);
  const letter = () => letters.find(({ id }) => id === chosen())!;
  let title: HTMLHeadingElement | undefined;
  let list: HTMLElement | undefined;

  const read = (id: number) => {
    setChosen(id);
    setReads(true);
    title?.focus();
  };
  const back = () => {
    setReads(false);
    list?.querySelector<HTMLElement>('[aria-current]')?.focus();
  };

  return (
    <div class="grid h-dvh bg-canvas text-ink md:grid-cols-[18rem_minmax(0,1fr)]">
      <nav
        ref={(el: HTMLElement) => {
          list = el;
        }}
        aria-label="Letters"
        class={`overflow-y-auto border-line md:border-e ${reads() ? 'max-md:hidden' : ''}`}
      >
        <For each={letters}>
          {(each) => (
            <button
              type="button"
              aria-current={chosen() === each.id ? 'true' : undefined}
              onClick={() => read(each.id)}
              class="grid w-full gap-0.5 border-b border-line px-5 py-3.5 text-start text-sm -outline-offset-2 hover:bg-soft aria-[current=true]:bg-soft"
            >
              <span class="font-semibold">{each.from}</span>
              <span class="truncate text-quiet">{each.title}</span>
            </button>
          )}
        </For>
      </nav>
      <main class={`overflow-y-auto p-5 md:p-8 ${reads() ? '' : 'max-md:hidden'}`}>
        <div class="flex items-center gap-3">
          <IconButton label="Back to the list" variant="ghost" class="md:hidden" onClick={back}>
            <ArrowLeftIcon />
          </IconButton>
          <Heading
            level={1}
            size="lg"
            tabindex={-1}
            ref={(el: HTMLHeadingElement) => {
              title = el;
            }}
            class="outline-none"
          >
            {letter().title}
          </Heading>
        </div>
        <Text tone="quiet" class="mt-1">
          From {letter().from}
        </Text>
        <Text class="mt-6">{letter().text}</Text>
      </main>
    </div>
  );
};
```

- The focus goes along: to the title when a letter opens, and back to its row. So people without a mouse do not lose their place.
- With the [router](https://router.brishstack.com/docs/start), give each letter an address of its own. Then the back button of the phone works too.

## A long text

Lines stay short enough to read. The list of its parts stands beside the text and stays there; on a phone it comes first.

```tsx live=frame height=560
import { For } from '@brishstack/js';
import { Heading } from '@brishstack/ui/heading';
import { Link } from '@brishstack/ui/link';
import { Text } from '@brishstack/ui/text';

const parts = [
  { id: 'before', title: 'Before you go' },
  { id: 'way', title: 'On the way' },
  { id: 'there', title: 'When you are there' },
  { id: 'home', title: 'Back home' },
];

export default () => (
  <div class="min-h-dvh bg-canvas text-ink">
    <div class="mx-auto grid max-w-4xl gap-x-12 gap-y-8 px-5 py-10 md:grid-cols-[minmax(0,1fr)_12rem]">
      <main class="grid gap-8 max-md:order-2">
        <Heading level={1} size="xl">
          A week in the hills
        </Heading>
        <For each={parts}>
          {(part) => (
            <section aria-labelledby={part.id} class="grid gap-3">
              <Heading id={part.id} class="scroll-mt-6">
                {part.title}
              </Heading>
              <Text>
                Take less than you think. Two shirts are enough when you can wash one, and a small bag is
                a light one on the third day.
              </Text>
              <Text>
                Ask for the weather in the evening, not in the morning. The people of the house know the
                sky better than your phone does.
              </Text>
            </section>
          )}
        </For>
      </main>
      <nav aria-label="On this page" class="max-md:order-1">
        <div class="grid gap-2 text-sm md:sticky md:top-10">
          <p class="font-semibold">On this page</p>
          <For each={parts}>
            {(part) => (
              <Link href={`#${part.id}`} class="no-underline hover:underline">
                {part.title}
              </Link>
            )}
          </For>
        </div>
      </nav>
    </div>
  </div>
);
```

- `sticky` holds the list while its column is on the screen, and `scroll-mt-6` leaves room above a heading that a link goes to.

## Two halves

The form on one side, a picture or a sentence on the other. A phone shows only the form.

```tsx live=frame height=560
import { Button } from '@brishstack/ui/button';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';
import { Heading } from '@brishstack/ui/heading';
import { PasswordInput } from '@brishstack/ui/password-input';
import { Text } from '@brishstack/ui/text';

export default () => (
  <div class="grid min-h-dvh bg-canvas text-ink md:grid-cols-2">
    <main class="grid content-center justify-items-center p-6">
      <div class="grid w-full max-w-xs gap-6">
        <div class="grid gap-1">
          <Heading level={1} size="lg">
            Welcome back
          </Heading>
          <Text tone="quiet">Sign in to see your walks.</Text>
        </div>
        <Form.Root onSubmit={(event) => event.preventDefault()}>
          <FormField label="Email" name="email" type="email" autocomplete="username" required />
          <FormField
            as={PasswordInput}
            label="Password"
            name="password"
            autocomplete="current-password"
            required
          />
          <Button type="submit" variant="primary">
            Sign in
          </Button>
        </Form.Root>
      </div>
    </main>
    <aside class="flex items-end bg-primary p-10 text-on-primary max-md:hidden">
      <p class="max-w-sm text-2xl font-semibold">“We saw more in three hours than in ten years.”</p>
    </aside>
  </div>
);
```

For a picture, put an `<img class="size-full object-cover" alt="" />` in the `<aside>` and take its padding away. The whole form, with everything that can go wrong, is the block [Sign in](blocks.md#sign-in).

## Good to know

- Each page has one `<main>` and one `<h1>`. Screen readers let people jump to both.
- `md:` counts from 768 pixels, and `max-md:` below that. Change the word, and the layout changes at another width: [Widths](https://css.brishstack.com/docs/widths).
- Every colour here is one of [your theme](/docs/theming), so all of them work in light and dark.
