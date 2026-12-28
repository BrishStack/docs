# Sign-in and protected pages

Some pages are only for people who are signed in. The router asks before it opens one, and brings them back to it afterwards.

```tsx src/app.tsx live height=300
import { Show, signal } from '@brishstack/js';
import { createRouter, Link, memory, Outlet, RouterView, redirect, route } from '@brishstack/router';
import { Button } from '@brishstack/ui/button';
import { FormField } from '@brishstack/ui/form-field';

const [user, setUser] = signal<string | undefined>(undefined);

const Shop = () => (
  <section class="card w-full max-w-md">
    <nav aria-label="Shop" class="flex items-center gap-4 border-b border-line p-4">
      <Link to="/">Shop</Link>
      <Link to="/orders">My orders</Link>
      <Show when={user()}>
        <Button size="sm" class="ms-auto" onClick={signOut}>
          Sign out
        </Button>
      </Show>
    </nav>
    <div class="p-5">
      <Outlet />
    </div>
  </section>
);

const SignIn = (props: { search: { next: string } }) => {
  const enter = (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault();
    // Your server checks the password here.
    setUser(String(new FormData(event.currentTarget).get('name')) || 'Nadia');
    router.visit(props.search.next);
  };
  return (
    <form onSubmit={enter} class="grid gap-4">
      <FormField label="Name" name="name" autocomplete="username" />
      <Button type="submit" variant="primary">
        Sign in
      </Button>
    </form>
  );
};

const router = createRouter({
  history: memory('/'),
  routes: [
    route('/', {
      view: Shop,
      children: [
        route('/', { view: () => <p>Everybody can see the teas.</p>, title: 'Shop' }),
        route('/sign-in', {
          search: (query) => ({ next: query.get('next') ?? '/' }),
          view: SignIn,
          title: 'Sign in',
        }),
        // Everything in here is for people who are signed in.
        route('/', {
          before: ({ location }) => {
            if (!user()) throw redirect('/sign-in', { search: { next: location.href } });
          },
          children: [
            route('/orders', { view: () => <p>These are the orders of {user()}.</p>, title: 'My orders' }),
          ],
        }),
      ],
    }),
  ],
});

function signOut() {
  setUser(undefined);
  router.go('/');
}

export default () => <RouterView router={router} />;
```

Open "My orders". You get to the sign-in, and from there to the orders.

> [!NOTE]
> `history: memory('/')` keeps the addresses inside this small window. In your app, leave that line out.

## How it works

- **One `before` for many pages.** A route without a path of its own only holds others together. Its `before` runs ahead of each of them.
- **`redirect` goes to another page.** `next` in the address remembers where someone wanted to go.
- **`visit` opens `next` safely.** Anybody can write an address, such as `/sign-in?next=//bad.example`. `visit` refuses every one that is outside of your app.

## The part that really protects

What you see above runs in the browser, and there anyone can change it. It makes the app pleasant. It does not keep a secret.

- **Your server checks every request:** who asks, and may they see this? Also for the data behind a page that is hidden.
- **Keep the sign-in in a cookie that scripts cannot read:** `HttpOnly; Secure; SameSite=Lax`. Not in `localStorage`, where every script of the page can take it.
- **Do not store passwords yourself** if you can avoid it. If you must, use a slow hash that is made for it, such as Argon2.
- **Ask who it is when the app starts,** with a request such as `/api/me`, and put the answer into `user`.

## Different rights

When some may see and others may change, let the server send what a person may do, and look at that:

```ts
type User = { name: string; may: ('see' | 'change')[] };
```

Hide a button that somebody may not use. And again: the server checks it as well.

## Pages from a server

There, `user` must not stand outside of the router as it does here: one person would see the page of another. [One router for each request](server.md#one-router-for-each-request)
