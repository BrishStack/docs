# Data fetching

Server থেকে data আসতে সময় লাগে, কখনো কখনো আসেই না। তাই তিনটা state-ই handle করতে হবে: loading, success আর error।

## `load` নাকি `resource`

| Data-টা কার | কী দিয়ে | কখন load হয় |
| --- | --- | --- |
| পুরো page-এর, যেমন একটা অর্ডার | [route-এর `load`](https://router.brishstack.com/docs/loading) | Page দেখানোর আগেই |
| Page-এর একটা অংশের, যেমন পাশের একটা list | `resource` | ওই component render হওয়ার সময় |

`load` দিলে নতুন page রেডি না হওয়া পর্যন্ত আগের page-টাই থাকে। পারলে এটাই নিন। Layout shift হয় না, আর data না থাকলে 404-ও দেখানো যায়।

## Loading আর error state

```tsx live height=300
import { For, signal } from '@brishstack/js';
import { ErrorBoundary, resource, Suspense } from '@brishstack/js/async';
import { Button } from '@brishstack/ui/button';
import { Skeleton } from '@brishstack/ui/skeleton';

// আপাতত এটাই আপনার server।
const [works, setWorks] = signal(true);
const getTeas = async () => {
  const isUp = works();
  await new Promise((resolve) => setTimeout(resolve, 1200));
  if (!isUp) throw new Error('Server down।');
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
        Reload করুন
      </Button>
    </>
  );
};

export default () => (
  <section class="card w-full max-w-sm p-5">
    <label class="mb-4 flex items-center gap-2">
      <input type="checkbox" class="checkbox" checked onChange={(event) => setWorks(event.currentTarget.checked)} />
      Server চালু
    </label>
    <ErrorBoundary
      fallback={(_error, reset) => (
        <div role="alert">
          <p class="mb-3">চায়ের list load হয়নি।</p>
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

"Reload করুন" চাপুন: নতুন list না আসা পর্যন্ত পুরোনোটাই থাকবে। এবার server বন্ধ করে আরেকবার চাপুন।

- **Data load না হওয়া পর্যন্ত `Suspense` fallback দেখায়।** এখানে fallback হলো `Skeleton`, size আসল content-এর মতোই, তাই layout shift হয় না।
- **Error হলে `ErrorBoundary` catch করে।** `reset` অংশটা আবার render করে, request-ও আবার যায়।
- **`teas()` হলো data, আর `teas.loading` বলে request চলছে কি না।**

## Parameter বদলালে refetch

`resource`-এর প্রথম argument-এ source signal-টা দিন। ওটা বদলালে নিজেই refetch করে, আর পুরোনো request-এর response দেরিতে এলে ignore করে:

```tsx
import { signal } from '@brishstack/js';
import { resource } from '@brishstack/js/async';

const [word, setWord] = signal('');
const [found] = resource(word, (text, { signal }) =>
  fetch(`/api/teas?find=${encodeURIComponent(text)}`, { signal }).then((answer) => {
    if (!answer.ok) throw new Error(`Server error: ${answer.status}`);
    return answer.json();
  }),
);
```

ভেতরের `signal`-টা `fetch`-কে দিয়ে দিন, তাহলে যে request আর লাগবে না, browser সেটা abort করে দেবে। `word` যতক্ষণ `false`, `null` বা `undefined`, ততক্ষণ কোনো request যায় না।

## Optimistic update

`mutate` server-এর response-এর আগেই local value update করে। তাই UI সঙ্গে সঙ্গে বদলায়, server-এ save হয় পরে:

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

Request fail করলে আগের list-এ rollback হয়। সেটা user-কেও জানান, যেমন একটা [Toast](https://ui.brishstack.com/docs/toast) দিয়ে।

## আরও পড়ুন

- [`resource`-এর সবকিছু](https://js.brishstack.com/docs/async)
- [পুরো page-এর loading আর error state](https://router.brishstack.com/docs/loading#waiting-and-errors)
- [Server rendering-এর সঙ্গে data](server.md)
