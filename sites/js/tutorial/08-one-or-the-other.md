# 8. One or the other

A tea can be sold out. Then its row goes away. And when none is left, the shop should say so.

`Show` has two sides. It shows what is between its tags when `when` is true, and `fallback` when it is not:

```tsx
import { Show, signal } from '@brishstack/js';

export default () => {
  const [open] = signal(true);
  return (
    <Show when={open()} fallback={<p>Closed</p>}>
      <p>Come in!</p>
    </Show>
  );
};
```

## Your turn

1. Beside each tea, add a button that takes it out. `filter` gives a new list without it:

```tsx check=no
onClick={() => setTeas(teas().filter((each) => each !== tea))}
```

2. Put a `Show` around the list, with a `fallback` for the empty shop.

Take out all teas, then add one.

```tsx live=only height=760 from=lesson.tsx
```
