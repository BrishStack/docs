---
title: React বা Vue থেকে আসছেন?
---

# React বা Vue থেকে আসছেন?

তাহলে বেশির ভাগ জিনিস আপনি জানেনই: component, props, JSX বা template, state। আলাদা শুধু একটা ব্যাপার, বাকিটা সেখান থেকেই আসে।

**Component চলে মাত্র একবার।** একবার render হয়ে গেলেই তার কাজ শেষ। পরে কোনো state বদলালে DOM-এর ঠিক সেই জায়গাটুকুই update হয়, যেখানে value-টা ব্যবহার হয়েছে। পুরো component-এর re-render হয় না।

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

যতবার খুশি button চাপুন, ওই ১ আর বাড়বে না।

## পাশাপাশি মিলিয়ে দেখুন

| React | Vue | এখানে |
| --- | --- | --- |
| `const [n, setN] = useState(0)` | `const n = ref(0)` | `const [n, setN] = signal(0)` |
| Value পড়তে `n` | `n.value` | `n()` |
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

- **Dependency array।** `memo` আর `effect` নিজেরাই dependency track করে।
- **`useCallback` আর `React.memo`।** Re-render-ই যেহেতু নেই, memoize করারও কিছু নেই।
- **Rules of hooks।** `signal` একটা সাধারণ function। `if`-এর ভেতরে, loop-এ, এমনকি component-এর বাইরেও call করতে পারেন।
- **List-এর key।** কোন row কার, `For` সেটা data দেখেই চিনে নেয়।

## যেখানে সবাই একবার হোঁচট খায়

**Props destructure করবেন না।** করলে value-টা একবারই পড়া হয়, পরে আর বদলায় না:

```tsx
// প্রথম নামটাই থেকে যাবে, আর বদলাবে না।
const Wrong = ({ name }: { name: string }) => <p>{name}</p>;

// নাম বদলালে এটাও বদলাবে।
const Right = (props: { name: string }) => <p>{props.name}</p>;
```

কয়েকটা props আলাদা করে ভেতরে পাঠাতে চাইলে `splitProps` ব্যবহার করুন।

**Signal-কে call করতে ভুলবেন না।** `cups` একটা function, আসল value হলো `cups()`। React-এর অভ্যাসে হিসাবের মধ্যে শুধু `cups` লিখে ফেললে TypeScript আপনাকে ধরিয়ে দেবে।

**হিসাব করুন function বা `memo`-র ভেতরে,** component-এর মাঝখানে খোলা line-এ না:

```tsx
// একবার হিসাব হলো, ব্যস, আর হবে না।
const wrong = cups() * 2;

// cups বদলালে এটাও বদলাবে।
const right = () => cups() * 2;
```

**Early return করবেন না।** `if (!user()) return <SignIn />` লিখলে condition-টা একবারই check হয়, পরে user sign in করলেও কিছু বদলায় না। এর বদলে লিখুন `<Show when={user()} fallback={<SignIn />}>`।

**`onChange` না, `onInput`।** Field-এ প্রতিটা অক্ষর type করার সঙ্গে সঙ্গে কিছু করতে চাইলে এটাই লাগবে। এখানে event-গুলো browser-এর নিজের event।

**পুরোনো list বদলাবেন না, নতুন list দিন।** ঠিক React-এর মতো: `setTeas([...teas(), 'আসাম'])`। Vue-তে হলে `push` করতেন। Nested data সরাসরি mutate করতে চাইলে আছে [store](https://js.brishstack.com/docs/store)।

## আপনার চেনা tool, এখানে যার নাম

| ব্যবহার করতেন | এখানে | |
| --- | --- | --- |
| Tailwind CSS | [css](https://css.brishstack.com/docs/from-tailwind) | Class-এর নামগুলো একই |
| Radix, Headless UI, Reka | [primitives](https://primitives.brishstack.com) | Headless, মানে behaviour আছে, style নেই |
| shadcn/ui, Vuetify | [ui](https://ui.brishstack.com) | Ready-made component |
| React Router, Vue Router | [router](https://router.brishstack.com) | js ছাড়াও চলে |
| Zustand, Pinia | [store](https://js.brishstack.com/docs/store) | js-এর ভেতরেই আছে |
| VitePress, Docusaurus | [press](https://press.brishstack.com) | Markdown থেকে docs |

## একসঙ্গে চালানো যাবে?

`css`, `icons` আর `router`-এর core আজই React বা Vue app-এ বসাতে পারেন। কিন্তু `js` দিয়ে বানানো component ওসবের ভেতরে বসে না, কারণ এটা নিজেই একটা framework। পরখ করে দেখতে চাইলে এমন একটা page দিয়ে শুরু করুন, যেটা বাকি app থেকে আলাদা।

আর যদি অন্যদের বানানো প্রচুর component লাগে, বা এমন লোক লাগে যারা tool-টা আগে থেকেই জানে, তাহলে যেখানে আছেন সেখানেই থাকুন। React আর Vue-তে দুটোই পাবেন। এটা এখনো [নতুন](project.md#status)।
