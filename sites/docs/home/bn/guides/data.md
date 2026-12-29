# ডেটা আনা

সার্ভার থেকে ডেটা আসতে সময় লাগে, কখনো কখনো আসেই না। তাই তিন অবস্থাতেই পেজটা ঠিকঠাক দেখাতে হবে: যখন আসছে, যখন এসে গেছে, আর যখন আনতে গিয়ে ঝামেলা হলো।

## দুইভাবে আনা যায়, কখন কোনটা

| ডেটাটা কার | কী দিয়ে | কখন আসে |
| --- | --- | --- |
| পুরো পেজের, যেমন একটা অর্ডার | [route-এর `load`](https://router.brishstack.com/docs/loading) | পেজ দেখানোর আগেই |
| পেজের একটা অংশের, যেমন পাশের একটা লিস্ট | `resource` | ওই অংশটা আঁকার সময় |

`load` দিলে নতুন পেজ রেডি না হওয়া পর্যন্ত আগের পেজটাই থাকে। পারলে এটাই নিন। পেজে কিছু লাফালাফি করে না, আর যে পেজ আসলে নেই, সে সেটা বলেও দিতে পারে।

## যে অংশ ডেটার জন্য অপেক্ষা করে

```tsx live height=300
import { For, signal } from '@brishstack/js';
import { ErrorBoundary, resource, Suspense } from '@brishstack/js/async';
import { Button } from '@brishstack/ui/button';
import { Skeleton } from '@brishstack/ui/skeleton';

// আপাতত এটাই আপনার সার্ভার।
const [works, setWorks] = signal(true);
const getTeas = async () => {
  const isUp = works();
  await new Promise((resolve) => setTimeout(resolve, 1200));
  if (!isUp) throw new Error('সার্ভার ঘুমাচ্ছে।');
  return ['আসাম', 'দার্জিলিং', 'সিলেট গ্রিন'];
};

const Teas = () => {
  const [teas, { refetch }] = resource(getTeas);
  return (
    <>
      <ul class="mb-4" aria-busy={teas.loading ? 'true' : 'false'}>
        <For each={teas()}>{(tea) => <li>{tea}</li>}</For>
      </ul>
      <Button loading={teas.loading} onClick={() => refetch()}>
        আবার আনুন
      </Button>
    </>
  );
};

export default () => (
  <section class="card w-full max-w-sm p-5">
    <label class="mb-4 flex items-center gap-2">
      <input type="checkbox" class="checkbox" checked onChange={(event) => setWorks(event.currentTarget.checked)} />
      সার্ভার চালু
    </label>
    <ErrorBoundary
      fallback={(_error, reset) => (
        <div role="alert">
          <p class="mb-3">চায়ের লিস্ট আনা গেল না।</p>
          <Button onClick={reset}>আবার চেষ্টা করুন</Button>
        </div>
      )}
    >
      <Suspense
        fallback={
          <div class="grid gap-2">
            <Skeleton class="h-5" />
            <Skeleton class="h-5" />
            <Skeleton class="h-5" />
          </div>
        }
      >
        <Teas />
      </Suspense>
    </ErrorBoundary>
  </section>
);
```

"আবার আনুন" চাপুন: নতুন লিস্ট না আসা পর্যন্ত পুরোনোটাই থাকবে। এবার সার্ভার বন্ধ করে আরেকবার চাপুন।

- **ডেটা না আসা পর্যন্ত `Suspense` অন্য কিছু দেখায়।** এখানে `Skeleton`, যেটার মাপ আসল জিনিসটার মতোই। তাই ডেটা এলে পেজ লাফ দেয় না।
- **ঝামেলা হলে `ErrorBoundary` ধরে ফেলে।** `reset` অংশটা আবার আঁকে, তাতে সার্ভারের কাছেও আবার চাওয়া হয়।
- **`teas()` হলো ডেটা, আর `teas.loading` বলে নতুন কিছু আসছে কি না।**

## খোঁজার শব্দ বদলে গেলে

`resource`-কে আগে বলে দিন কী খুঁজছেন। ওটা বদলালে সে নিজেই আবার আনে, আর আগের খোঁজের ফল দেরিতে এলে ফেলে দেয়:

```tsx
import { signal } from '@brishstack/js';
import { resource } from '@brishstack/js/async';

const [word, setWord] = signal('');
const [found] = resource(word, (text, { signal }) =>
  fetch(`/api/teas?find=${encodeURIComponent(text)}`, { signal }).then((answer) => {
    if (!answer.ok) throw new Error(`সার্ভার বলেছে ${answer.status}`);
    return answer.json();
  }),
);
```

ভেতরের `signal`-টা `fetch`-কে দিয়ে দিন, তাহলে যে রিকোয়েস্ট আর লাগবে না, ব্রাউজার সেটা থামিয়ে দেবে। `word` যতক্ষণ `false`, `null` বা `undefined`, ততক্ষণ কিছুই আনা হয় না।

## সঙ্গে সঙ্গে দেখিয়ে দিন

`mutate` সার্ভারকে না জিজ্ঞেস করেই ভ্যালু বসিয়ে দেয়। তাই ইউজার যা করল, সেটা তখনই দেখানো যায়, সার্ভারকে জানানো যায় পরে:

```ts
import { resource } from '@brishstack/js/async';

const [teas, { mutate, refetch }] = resource(getTeas);

const add = async (name: string) => {
  const before = teas() ?? [];
  mutate([...before, name]);
  try {
    await send(name);
    await refetch();
  } catch {
    mutate(before);
  }
};
```

ফেল করলে আগের লিস্ট ফিরে আসে। সেটা ইউজারকেও জানান, যেমন একটা [Toast](https://ui.brishstack.com/docs/toast) দিয়ে।

## আরও পড়ুন

- [`resource`-এর সবকিছু](https://js.brishstack.com/docs/async)
- [পুরো পেজের অপেক্ষা আর এরর](https://router.brishstack.com/docs/loading#waiting-and-errors)
- [প্রথম পেজের সঙ্গেই ডেটা](server.md)
