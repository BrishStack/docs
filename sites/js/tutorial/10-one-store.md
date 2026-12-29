# 10. All in one place

Order an Assam, then take it out. The total still has its price in it. The cups are in `Tea` and the total is in the app, and they do not know of each other.

When data belongs together, keep it in one place. A **store** holds a whole object. You read it like any object, and it is live as a signal is:

```tsx
import { store } from '@brishstack/store';

const [state, setState] = store({ open: true, teas: [{ name: 'Assam', cups: 0 }] });

state.teas[0]?.cups; // 0
setState('teas', 0, 'cups', 1); // the way to the value, then the value
```

## Your turn

1. Put `open` and `teas` into a store. Each tea has its `cups` now.
2. The total needs no signal any more. Work it out, as you did with the price in step 3.
3. You can take the component `Tea` apart again: its row only reads from the store.

This is a big step, so look at **Show me** when you like. Then order an Assam and take it out once more. The total is right, and nobody had to think of it.

```tsx live=only height=760 from=lesson.tsx
```
