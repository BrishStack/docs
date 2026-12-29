# ৩. রেডিমেড component

ডেস্কে তো নতুন অর্ডারও নিতে হবে। তার মানে একটা বাটন, পেজের ওপর একটা ডায়ালগ, একটা ফর্ম, আর কিছু বাদ পড়লে সেটা বলে দেওয়া। `ui`-তে এর সবই বানানো আছে।

```tsx src/app.tsx live height=440
import { For, memo, signal } from '@brishstack/js';
import { Badge } from '@brishstack/ui/badge';
import { Button } from '@brishstack/ui/button';
import { Dialog } from '@brishstack/ui/dialog';
import { FormField } from '@brishstack/ui/form-field';

type Order = { name: string; tea: string; total: number; sent: boolean };

const [orders, setOrders] = signal<Order[]>([
  { name: 'নাদিয়া রহমান', tea: 'দার্জিলিং', total: 360, sent: false },
  { name: 'তানভীর হাসান', tea: 'আসাম', total: 140, sent: false },
  { name: 'মেহজাবিন আলম', tea: 'সিলেট গ্রিন', total: 640, sent: true },
]);

const NewOrder = () => {
  const [open, setOpen] = signal(false);
  const [problem, setProblem] = signal('');

  const save = (event: SubmitEvent) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget as HTMLFormElement);
    const name = String(form.get('name')).trim();
    if (!name) return setProblem('কাস্টমারের নাম লিখুন।');
    setOrders([{ name, tea: 'আসাম', total: 140, sent: false }, ...orders()]);
    setProblem('');
    setOpen(false);
  };

  return (
    <Dialog.Root open={open()} onOpenChange={setOpen}>
      <Dialog.Trigger as={Button} variant="primary" size="sm">
        নতুন অর্ডার
      </Dialog.Trigger>
      <Dialog.Content size="sm">
        <Dialog.Title>নতুন অর্ডার</Dialog.Title>
        <Dialog.Description>এক প্যাকেট আসাম, ৳140।</Dialog.Description>
        <form onSubmit={save} class="grid gap-4">
          <FormField label="কাস্টমার" name="name" error={problem() || undefined} />
          <Button type="submit" variant="primary">
            অর্ডার যোগ করুন
          </Button>
        </form>
      </Dialog.Content>
    </Dialog.Root>
  );
};

export default () => {
  const total = memo(() => orders().reduce((sum, order) => sum + order.total, 0));

  return (
    <section class="card w-full max-w-xl">
      <div class="flex items-center justify-between px-5 py-4">
        <h2 class="text-xl font-semibold">অর্ডার</h2>
        <NewOrder />
      </div>
      <ul>
        <For each={orders()}>
          {(order) => (
            <li class="flex items-center gap-4 border-t border-line px-5 py-3">
              <div class="flex-1">
                <p class="font-semibold">{order.name}</p>
                <p class="text-quiet">{order.tea}</p>
              </div>
              <Badge variant={order.sent ? 'success' : 'info'}>
                {order.sent ? 'পাঠানো হয়েছে' : 'নতুন'}
              </Badge>
              <span class="w-12 text-end tabular-nums">৳{order.total}</span>
            </li>
          )}
        </For>
      </ul>
      <p class="flex justify-between border-t border-line px-5 py-4 font-semibold">
        মোট <span class="tabular-nums">৳{total()}</span>
      </p>
    </section>
  );
};
```

ডায়ালগ খুলে নাম না লিখেই "অর্ডার যোগ করুন" চাপুন। তারপর একটা নাম লিখে আবার চাপুন।

নিজের কম্পিউটারে করলে `ui`, `primitives` আর `icons` লাগবে। আর `src/app.css`-এ প্রথম import-এর নিচে এই লাইনটা দিন: `@import "@brishstack/ui/theme.css";`। [ui সেটআপ করুন](https://ui.brishstack.com/docs)

## যেগুলো আপনাকে লিখতে হলো না

- ডায়ালগ খুললে focus ভেতরে যায়, বন্ধ হলে আবার বাটনে ফেরে।
- Escape চাপলে বা বাইরে ক্লিক করলে বন্ধ হয়। খোলা থাকলে পেছনের পেজে কিছু করা যায় না।
- `FormField` নিজেই লেবেল, ফিল্ড আর এরর জুড়ে দেয়, তাই screen reader তিনটা একসঙ্গে পড়ে শোনায়।

## লিস্ট বদলানো মানে নতুন লিস্ট দেওয়া

`setOrders([…, ...orders()])` signal-কে একদম নতুন একটা লিস্ট দেয়। পুরোনোটায় `push` করলে পেজে কিছুই হতো না, কারণ signal-এর হাতে তখনো সেই একই লিস্ট, সে টেরই পেত না।

## Type-টা কেন

`signal<Order[]>` বলে দেয় লিস্টে কী আছে। এখন আপনার editor `order.total` চেনে, আর ভুলে `order.totel` লিখলে সঙ্গে সঙ্গে ধরিয়ে দেয়।

## নিজে করে দেখুন

ফর্মে কোন চা চাই, সেটাও জিজ্ঞেস করুন। [Select](https://ui.brishstack.com/docs/select) আর [RadioGroup](https://ui.brishstack.com/docs/radio-group) দুটোই ফিল্ডের মতো `name` নেয়।
