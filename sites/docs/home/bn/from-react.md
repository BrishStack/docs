---
title: React বা Vue থেকে আসছেন?
---

# React বা Vue থেকে আসছেন?

তাহলে বেশির ভাগ জিনিস আপনি জানেনই: component, props, JSX বা template, state। আলাদা শুধু একটা ব্যাপার, বাকিটা সেখান থেকেই আসে।

**Component চলে মাত্র একবার।** সে নিজের অংশটুকু বানিয়ে দিয়ে ছুটি নেয়। পরে কোনো ভ্যালু বদলালে শুধু সেই জায়গাটাই বদলায়, যেখানে ভ্যালুটা দেখানো হচ্ছে। পুরো component আর চলে না।

```tsx live height=170
import { signal } from '@brishstack/js';

let runs = 0;

export default () => {
  const [cups, setCups] = signal(1);
  runs++;
  return (
    <div class="grid justify-items-center gap-3">
      <button class="btn" onClick={() => setCups(cups() + 1)}>
        {cups()} কাপ
      </button>
      <p class="text-quiet">এই component চলেছে {runs} বার।</p>
    </div>
  );
};
```

যতবার খুশি বাটন চাপুন, ওই ১ আর বাড়বে না।

## পাশাপাশি মিলিয়ে দেখুন

| React | Vue | এখানে |
| --- | --- | --- |
| `const [n, setN] = useState(0)` | `const n = ref(0)` | `const [n, setN] = signal(0)` |
| ভ্যালু পড়তে `n` | `n.value` | `n()` |
| `useMemo(() => n * 2, [n])` | `computed(() => n.value * 2)` | `memo(() => n() * 2)` |
| `useEffect(() => …, [n])` | `watchEffect(() => …)` | `effect(() => …)` |
| `useEffect(() => …, [])` | `onMounted(() => …)` | `onMount(() => …)` |
| `{open && <Menu />}` | `v-if="open"` | `<Show when={open()}>` |
| `list.map(…)`, সঙ্গে `key` | `v-for`, সঙ্গে `:key` | `<For each={list()}>`, key লাগে না |
| `className`, `htmlFor` | `class`, `for` | `class`, `for` |
| `useContext(Shop)` | `inject('shop')` | `useContext(Shop)` |
| `children` | slot | `props.children` |
| `<Suspense>`, error boundary | `<Suspense>`, `onErrorCaptured` | `<Suspense>`, `<ErrorBoundary>` |

## যেগুলো ভুলে যেতে পারেন

- **Dependency array।** `memo` আর `effect` নিজেরাই বুঝে নেয় কোন কোন ভ্যালু পড়ছে।
- **`useCallback` আর `React.memo`।** কিছুই তো দ্বিতীয়বার চলে না, বাঁচানোরও কিছু নেই।
- **Hook-এর নিয়মকানুন।** `signal` একটা সাধারণ ফাংশন। `if`-এর ভেতরে, লুপে, এমনকি component-এর বাইরেও ডাকতে পারেন।
- **লিস্টের key।** কোন সারি কার, `For` সেটা ডেটা দেখেই চিনে নেয়।

## যেখানে সবাই একবার হোঁচট খায়

**Props destructure করবেন না।** করলে ভ্যালুটা একবারই পড়া হয়, পরে আর বদলায় না:

```tsx
// প্রথম নামটাই থেকে যাবে, আর বদলাবে না।
const Wrong = ({ name }: { name: string }) => <p>{name}</p>;

// নাম বদলালে এটাও বদলাবে।
const Right = (props: { name: string }) => <p>{props.name}</p>;
```

কয়েকটা props আলাদা করে ভেতরে পাঠাতে চাইলে `splitProps` ব্যবহার করুন।

**Signal-কে ডাকতে ভুলবেন না।** `cups` একটা ফাংশন, আসল ভ্যালু হলো `cups()`। React-এর অভ্যাসে হিসাবের মধ্যে শুধু `cups` লিখে ফেললে TypeScript আপনাকে ধরিয়ে দেবে।

**হিসাব করুন ফাংশন বা `memo`-র ভেতরে,** component-এর মাঝখানে খোলা লাইনে না:

```tsx
// একবার হিসাব হলো, ব্যস, আর হবে না।
const wrong = cups() * 2;

// cups বদলালে এটাও বদলাবে।
const right = () => cups() * 2;
```

**আগেভাগে return করবেন না।** `if (!user()) return <SignIn />` লিখলে সিদ্ধান্তটা একবারই হয়, পরে ইউজার সাইন ইন করলেও কিছু বদলায় না। এর বদলে লিখুন `<Show when={user()} fallback={<SignIn />}>`।

**`onChange` না, `onInput`।** ফিল্ডে প্রতিটা অক্ষর লেখার সঙ্গে সঙ্গে কিছু করতে চাইলে এটাই লাগবে। এখানে event-গুলো ব্রাউজারের নিজের event।

**পুরোনো লিস্ট বদলাবেন না, নতুন লিস্ট দিন।** ঠিক React-এর মতো: `setTeas([...teas(), 'আসাম'])`। Vue-তে হলে `push` করতেন। ভেতরে অনেক স্তরের ডেটা সরাসরি বদলাতে চাইলে আছে [store](https://js.brishstack.com/docs/store)।

## আপনার চেনা টুল, এখানে যার নাম

| ব্যবহার করতেন | এখানে | |
| --- | --- | --- |
| Tailwind CSS | [css](https://css.brishstack.com/docs/from-tailwind) | ক্লাসের নামগুলো একই |
| Radix, Headless UI, Reka | [primitives](https://primitives.brishstack.com) | behaviour আছে, ডিজাইন নেই |
| shadcn/ui, Vuetify | [ui](https://ui.brishstack.com) | রেডিমেড component |
| React Router, Vue Router | [router](https://router.brishstack.com) | js ছাড়াও চলে |
| Zustand, Pinia | [store](https://js.brishstack.com/docs/store) | js-এর ভেতরেই আছে |
| VitePress, Docusaurus | [press](https://press.brishstack.com) | Markdown থেকে ডকস |

## একসঙ্গে চালানো যাবে?

`css`, `icons` আর `router`-এর core আজই React বা Vue অ্যাপে বসাতে পারেন। কিন্তু `js` দিয়ে বানানো component ওসবের ভেতরে বসে না, কারণ এটা নিজেই একটা framework। পরখ করে দেখতে চাইলে এমন একটা পেজ দিয়ে শুরু করুন, যেটা বাকি অ্যাপ থেকে আলাদা।

আর যদি অন্যদের বানানো প্রচুর component লাগে, বা এমন লোক লাগে যারা টুলটা আগে থেকেই জানে, তাহলে যেখানে আছেন সেখানেই থাকুন। React আর Vue-তে দুটোই পাবেন। এটা এখনো [নতুন](project.md#এখন-কী-অবস্থা)।
