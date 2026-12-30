---
title: Coming from React or Vue
---

# Coming from React or Vue

You know most of this already: components, props, JSX or templates, state. One thing is different, and the rest follows from it.

**A component runs once.** It builds its part of the page and is done. Later, only the places that read a changed value are written again, not the component around them.

```tsx live height=170
import { signal } from '@brishstack/js';

let runs = 0;

export default () => {
  const [cups, setCups] = signal(1);
  runs++;
  return (
    <div class="grid justify-items-center gap-3">
      <button class="btn" onClick={() => setCups(cups() + 1)}>
        {cups()} cups
      </button>
      <p class="text-quiet">This component ran {runs} time.</p>
    </div>
  );
};
```

Press as often as you like: it stays at one.

## The same things, side by side

| React | Vue | Here |
| --- | --- | --- |
| `const [n, setN] = useState(0)` | `const n = ref(0)` | `const [n, setN] = signal(0)` |
| read it: `n` | `n.value` | `n()` |
| `useMemo(() => n * 2, [n])` | `computed(() => n.value * 2)` | `memo(() => n() * 2)` |
| `useEffect(() => …, [n])` | `watchEffect(() => …)` | `effect(() => …)` |
| `useEffect(() => …, [])` | `onMounted(() => …)` | `onMount(() => …)` |
| `{open && <Menu />}` | `v-if="open"` | `<Show when={open()}>` |
| `list.map(…)` with a `key` | `v-for` with a `:key` | `<For each={list()}>`, no key |
| `className`, `htmlFor` | `class`, `for` | `class`, `for` |
| `useContext(Shop)` | `inject('shop')` | `useContext(Shop)` |
| `children` | a slot | `props.children` |
| `<Suspense>`, error boundary | `<Suspense>`, `onErrorCaptured` | `<Suspense>`, `<ErrorBoundary>` |

## What you can forget

- **Lists of dependencies.** A `memo` or an `effect` sees by itself what it reads.
- **`useCallback` and `React.memo`.** Nothing runs again, so there is nothing to save.
- **Rules of hooks.** `signal` is a normal function. Call it in an `if`, in a loop, or outside of any component.
- **Keys in lists.** `For` knows its rows by the thing itself.

## What trips people up

**Do not take props apart.** That reads them once, and they never change again:

```tsx
// Stays at the first name for ever.
const Wrong = ({ name }: { name: string }) => <p>{name}</p>;

// Follows it.
const Right = (props: { name: string }) => <p>{props.name}</p>;
```

To pass some of them on, use `splitProps`.

**Call the signal.** `cups` is a function, `cups()` is the value. In a React habit you write `{cups}` in a calculation, and TypeScript stops you.

**Work things out in a function or a `memo`,** not in a line of the component:

```tsx
// Worked out once, and never again.
const wrong = cups() * 2;

// Follows cups.
const right = () => cups() * 2;
```

**Do not leave early.** `if (!user()) return <SignIn />` is decided once. Use `<Show when={user()} fallback={<SignIn />}>`.

**`onInput`, not `onChange`,** for each letter in a field. Events are those of the browser.

**Make a new list, do not change the old one.** `setTeas([...teas(), 'Assam'])`, as in React. In Vue you would write `push`. For deep data that you change in place there is [the store](https://js.brishstack.com/docs/store).

## What else you know, and its place here

| You use | Here | |
| --- | --- | --- |
| Tailwind CSS | [css](https://css.brishstack.com/docs/from-tailwind) | the same class names |
| Radix, Headless UI, Reka | [primitives](https://primitives.brishstack.com) | behaviour without a look |
| shadcn/ui, Vuetify | [ui](https://ui.brishstack.com) | finished components |
| React Router, Vue Router | [router](https://router.brishstack.com) | routes as tags; [also made for](https://router.brishstack.com/docs/any-framework) React, Preact, Vue, Solid, Svelte and Angular |
| Zustand, Pinia | [the store](https://js.brishstack.com/docs/store) | part of js |
| VitePress, Docusaurus | [press](https://press.brishstack.com) | guides from Markdown |

## Can you mix them?

`css`, `icons`, `primitives` and `router` work in a React or Vue app today, and in Preact, Solid, Svelte and Angular. Components made with `js` do not go inside of one: they are a framework of their own. To try it, begin with one page that stands alone.

How the two do beside each other, in size and speed: [compared with others](https://js.brishstack.com/docs/compare).

And stay where you are if you need many ready parts from others, or people who know the tool already. React and Vue have both, and this is [new](project.md#status).
