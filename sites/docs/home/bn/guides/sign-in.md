# Auth আর protected routes

কিছু route শুধু authenticated user-এর জন্য। এমন route খোলার আগে router auth check করে, sign in করা না থাকলে sign-in page-এ redirect করে, আর sign in হয়ে গেলে ঠিক আগের page-এ ফিরিয়ে আনে।

```tsx src/app.tsx live height=300
import { Show, signal } from '@brishstack/js';
import { createRouter, Link, memory, Outlet, RouterView, redirect, route } from '@brishstack/router';
import { Button } from '@brishstack/ui/button';
import { FormField } from '@brishstack/ui/form-field';

const [user, setUser] = signal<string | undefined>(undefined);

const Shop = () => (
  <section class="card w-full max-w-md">
    <nav aria-label="দোকান" class="flex items-center gap-4 border-b border-line p-4">
      <Link to="/">দোকান</Link>
      <Link to="/orders">আমার অর্ডার</Link>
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
    // আসল app-এ এখানে server password verify করবে।
    setUser(String(new FormData(event.currentTarget).get('name')) || 'নাদিয়া');
    router.visit(props.search.next);
  };
  return (
    <form onSubmit={enter} class="grid gap-4">
      <FormField label="নাম" name="name" autocomplete="username" />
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
        route('/', { view: () => <p>চায়ের list সবাই দেখতে পারে।</p>, title: 'দোকান' }),
        route('/sign-in', {
          search: (query) => ({ next: query.get('next') ?? '/' }),
          view: SignIn,
          title: 'Sign in',
        }),
        // এর ভেতরের সব route protected।
        route('/', {
          before: ({ location }) => {
            if (!user()) throw redirect('/sign-in', { search: { next: location.href } });
          },
          children: [
            route('/orders', { view: () => <p>{user()}, এগুলো আপনার অর্ডার।</p>, title: 'আমার অর্ডার' }),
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

"আমার অর্ডার"-এ click করুন। আগে sign-in page আসবে, তারপর সেখান থেকে সোজা অর্ডারে।

> [!NOTE]
> এই ছোট window-র ভেতরে URL রাখার জন্যই `history: memory('/')`। নিজের app-এ line-টা বাদ দিন।

## কীভাবে কাজ করে

- **একটা `before` দিয়েই অনেক route protect করা যায়।** যে route-এর নিজের path নেই, সেটা শুধু একটা group। Group-এর যেকোনো route খোলার আগে তার `before` run করে।
- **`redirect` sign-in page-এ পাঠায়।** User আসলে কোথায় যেতে চেয়েছিল, URL-এর `next` সেটা মনে রাখে।
- **`visit` নিরাপদে `next` খোলে।** যে কেউ `/sign-in?next=//bad.example`-এর মতো একটা URL বানিয়ে ফেলতে পারে। আপনার app-এর বাইরের URL হলে `visit` সেটা খুলবেই না।

## আসল security server-এ

ওপরের সবকিছু client-side, আর browser-এর code যে কেউ বদলাতে পারে। এতে UX ভালো হয়, কিন্তু data সুরক্ষিত থাকে না।

- **প্রতিটা request server-এ authorize করুন:** user কে, আর তার permission আছে কি না। Protected page-এর পেছনের API-র বেলায়ও একই কথা।
- **Session রাখুন `HttpOnly` cookie-তে, যেটা JavaScript পড়তে পারে না:** `HttpOnly; Secure; SameSite=Lax`। `localStorage`-এ রাখবেন না, XSS হলে যেকোনো script ওখান থেকে token চুরি করতে পারে।
- **পারলে password নিজে store করবেন না।** করতেই হলে slow password hash ব্যবহার করুন, যেমন Argon2।
- **App start হলেই current user load করুন।** `/api/me`-র মতো একটা endpoint call করে response-টা `user`-এ রাখুন।

## Role আর permission

কেউ শুধু দেখবে, কেউ বদলাতেও পারবে, এমন হলে কার কী permission সেটা server থেকেই পাঠান, আর সেটা দেখে ঠিক করুন:

```ts
type User = { name: string; may: ('see' | 'change')[] };
```

যে button কারও চাপার permission নেই, সেটা তাকে দেখাবেন না। আর আবারও বলি: server-এও check করুন।

## Server rendering-এর বেলায়

তখন `user`-কে এখানকার মতো router-এর বাইরে global রাখা যাবে না, একজনের page আরেকজন দেখে ফেলবে। [প্রতি request-এ নতুন router](server.md#প্রতি-request-এ-নতুন-router)
