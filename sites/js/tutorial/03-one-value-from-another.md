# 3. One value from another

Each cup is 3 euros. You could make a second signal for the price, but then you would have to remember to change both.

Better: work it out. A function that reads a signal is live, just like the signal:

```tsx
import { signal } from '@brishstack/js';

const [cups] = signal(2);
const price = () => cups() * 3;

price(); // 6
```

## Your turn

1. Below the signal, write `const price = () => cups() * 3;`
2. Show it: `{cups()} cups for {price()} euros`

Now try it without the arrow: `const price = cups() * 3`, and `{price}` in the text. The price stays at 0. The function of your app runs **only once**, so this line does too. Put the arrow back.

```tsx live=only height=760 from=lesson.tsx
```
