# 2. A value that changes

For now the page always shows the same. A shop has to count.

A value that changes goes into a **signal**. It gives you two functions, one to read and one to write:

```tsx
import { signal } from '@brishstack/js';

const [cups, setCups] = signal(0);

cups(); // 0
setCups(1);
cups(); // 1
```

In JSX, curly brackets stand for a value: `{cups()}`. When the signal changes, this one place on the page is written again.

## Your turn

1. Import `signal` in the first line.
2. The app now needs a line before its elements. So write it as `() => { … return ( … ); }`, and make the signal above the `return`.
3. Show the cups in the `<p>`, and add a button:

```tsx check=no
<button class="btn" onClick={() => setCups(cups() + 1)}>
  Add a cup
</button>
```

Press the button. Did you forget the brackets after `cups`? Then the number is not read, only named.

```tsx live=only height=760 from=lesson.tsx
```
