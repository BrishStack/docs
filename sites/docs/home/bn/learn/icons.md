# ৪. আইকন

চেনা আইকন লেখার চেয়ে আগে চোখে পড়ে। এখানে তিনটা জায়গায় আইকন কাজে দেবে: অর্ডারের অবস্থায়, প্রতি সারির বাটনে, আর লিস্ট খালি হয়ে গেলে।

```tsx src/app.tsx live height=390
import { CheckIcon, LeafIcon, TrashIcon, TruckIcon } from '@brishstack/icons/jsx';
import { For, Show, signal } from '@brishstack/js';
import { Badge } from '@brishstack/ui/badge';
import { EmptyState } from '@brishstack/ui/empty-state';
import { IconButton } from '@brishstack/ui/icon-button';

const [orders, setOrders] = signal([
  { name: 'নাদিয়া রহমান', tea: 'দার্জিলিং', sent: false },
  { name: 'তানভীর হাসান', tea: 'আসাম', sent: false },
  { name: 'মেহজাবিন আলম', tea: 'সিলেট গ্রিন', sent: true },
]);

export default () => (
  <section class="card w-full max-w-xl">
    <h2 class="px-5 py-4 text-xl font-semibold">অর্ডার</h2>
    <Show
      when={orders().length}
      fallback={
        <EmptyState.Root>
          <LeafIcon />
          <EmptyState.Title>সব অর্ডার শেষ</EmptyState.Title>
          <EmptyState.Description>এবার নিজের জন্য এক কাপ চা হোক।</EmptyState.Description>
        </EmptyState.Root>
      }
    >
      <ul>
        <For each={orders()}>
          {(order) => (
            <li class="flex items-center gap-4 border-t border-line px-5 py-3">
              <div class="flex-1">
                <p class="font-semibold">{order.name}</p>
                <p class="text-quiet">{order.tea}</p>
              </div>
              <Badge variant={order.sent ? 'success' : 'info'}>
                {order.sent ? <TruckIcon /> : <CheckIcon />}
                {order.sent ? 'পাঠানো হয়েছে' : 'প্যাক করা'}
              </Badge>
              <IconButton
                label={`অর্ডার মুছুন: ${order.name}`}
                variant="ghost"
                onClick={() => setOrders(orders().filter((each) => each !== order))}
              >
                <TrashIcon />
              </IconButton>
            </li>
          )}
        </For>
      </ul>
    </Show>
  </section>
);
```

তিনটাই মুছে দিন, তাহলে খালি লিস্টটা দেখতে পাবেন।

## আইকন আসলে একটা অক্ষরের মতো

পাশের লেখা যত বড়, আইকনও তত বড়। রংও লেখারটাই। তাই ব্যাজের আইকনগুলো ছোট আর রঙিন, অথচ কোথাও সেটা বলে দিতে হয়নি। বড় চাইলে `size={24}` দিন, বা একটা ক্লাস।

## বাটনের একটা নাম লাগে

লেখার পাশে আইকন থাকলে সেটা শুধু সাজসজ্জা, screen reader ওটা বাদ দিয়ে যায়। কিন্তু বাটনে শুধু আইকন থাকলে এমন একটা নাম লাগবে, যেটা পড়ে শোনানো যায়। `IconButton` তাই `label` ছাড়া চলবেই না। আর শুধু "মুছুন" না লিখে "নাদিয়া রহমানের অর্ডার মুছুন" ধরনের কিছু লিখুন। একই নামের তিনটা বাটন শুনে কেউ বুঝবে না কোনটা কার।

## `Show` দিয়ে বেছে দেখানো

`when` সত্যি হলে `Show` ভেতরের জিনিস দেখায়, না হলে `fallback`। খালি লিস্ট দেখলে মানুষ ভাবে কিছু একটা ভেঙে গেছে। তাই কেন খালি, সেটা বলে দিন।

## নিজে করে দেখুন

"প্যাক করা"-র জন্য আরও মানানসই একটা আইকন খুঁজে বের করুন, [৩০৪টার মধ্যে](https://icons.brishstack.com/docs/all)।
