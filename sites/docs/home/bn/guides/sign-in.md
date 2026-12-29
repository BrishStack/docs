# সাইন-ইন আর আটকানো পেজ

কিছু পেজ শুধু সাইন-ইন করা ইউজারের জন্য। এমন পেজ খোলার আগে router একবার দেখে নেয়, দরকার হলে সাইন-ইনে পাঠায়, আর কাজ শেষে ঠিক ওই পেজেই ফিরিয়ে আনে।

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
          সাইন আউট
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
    // আসল অ্যাপে সার্ভার এখানে পাসওয়ার্ড মিলিয়ে দেখবে।
    setUser(String(new FormData(event.currentTarget).get('name')) || 'নাদিয়া');
    router.visit(props.search.next);
  };
  return (
    <form onSubmit={enter} class="grid gap-4">
      <FormField label="নাম" name="name" autocomplete="username" />
      <Button type="submit" variant="primary">
        সাইন ইন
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
        route('/', { view: () => <p>চায়ের লিস্ট সবাই দেখতে পারে।</p>, title: 'দোকান' }),
        route('/sign-in', {
          search: (query) => ({ next: query.get('next') ?? '/' }),
          view: SignIn,
          title: 'সাইন ইন',
        }),
        // এর ভেতরের সব পেজ শুধু সাইন-ইন করা ইউজারের জন্য।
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

"আমার অর্ডার"-এ ক্লিক করুন। আগে সাইন-ইন আসবে, তারপর সেখান থেকে সোজা অর্ডারে।

> [!NOTE]
> এই ছোট জানালার ভেতরে ঠিকানা রাখার জন্যই `history: memory('/')`। নিজের অ্যাপে লাইনটা বাদ দিন।

## ভেতরে কী হচ্ছে

- **অনেক পেজের জন্য একটাই `before`।** যে route-এর নিজের কোনো ঠিকানা নেই, তার কাজ শুধু কয়েকটা পেজকে এক দলে রাখা। দলের যেকোনো পেজ খোলার আগে তার `before` চলে।
- **`redirect` অন্য পেজে পাঠায়।** ইউজার আসলে কোথায় যেতে চেয়েছিল, ঠিকানার `next` সেটা মনে রাখে।
- **`visit` নিরাপদে `next` খোলে।** যে কেউ `/sign-in?next=//bad.example`-এর মতো একটা ঠিকানা বানিয়ে ফেলতে পারে। আপনার অ্যাপের বাইরের ঠিকানা হলে `visit` সেটা খুলবেই না।

## আসল পাহারাটা কোথায়

ওপরের সবকিছু চলে ব্রাউজারে, আর সেখানে যে কেউ যা খুশি বদলাতে পারে। এতে অ্যাপ ব্যবহার করতে আরাম হয়, কিন্তু গোপন কিছু গোপন থাকে না।

- **প্রতিটা রিকোয়েস্ট সার্ভারে যাচাই করুন:** কে চাইছে, আর তার দেখার অনুমতি আছে কি না। যে পেজ লুকানো, তার পেছনের ডেটার বেলায়ও একই কথা।
- **সাইন-ইনের তথ্য রাখুন এমন cookie-তে, যেটা script পড়তে পারে না:** `HttpOnly; Secure; SameSite=Lax`। `localStorage`-এ রাখবেন না, পেজের যেকোনো script ওখান থেকে তুলে নিতে পারে।
- **পাসওয়ার্ড নিজে জমা না রাখতে পারলেই ভালো।** রাখতেই হলে এই কাজের জন্য বানানো ধীর hash নিন, যেমন Argon2।
- **অ্যাপ চালু হলেই জেনে নিন কে এসেছে।** `/api/me`-র মতো একটা রিকোয়েস্ট পাঠান, উত্তরটা `user`-এ রাখুন।

## সবার অনুমতি এক না হলে

কেউ শুধু দেখবে, কেউ বদলাতেও পারবে, এমন হলে কার কী অনুমতি সেটা সার্ভার থেকেই পাঠান, আর সেটা দেখে ঠিক করুন:

```ts
type User = { name: string; may: ('see' | 'change')[] };
```

যে বাটন কারও চাপার অনুমতি নেই, সেটা তাকে দেখাবেন না। আর আবারও বলি: সার্ভারেও যাচাই করুন।

## পেজ যদি সার্ভার থেকে আসে

তখন `user`-কে এখানকার মতো router-এর বাইরে রাখা যাবে না, একজনের পেজ আরেকজন দেখে ফেলবে। [প্রতি রিকোয়েস্টে নতুন router](server.md#প্রতি-রিকোয়েস্টে-নতুন-router)
