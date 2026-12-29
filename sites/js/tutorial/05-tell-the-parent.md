# 5. Tell the parent

The total belongs to the whole shop, so the app keeps it. But the button is in `Tea`. How does the app hear of an order?

The app hands a function down, and `Tea` calls it. Values go down, and messages come up. A name such as `onOrder` tells what it is for.

## Your turn

1. In the app, make a signal `total`, and a function that adds to it:

```tsx check=no
const [total, setTotal] = signal(0);
const add = (price: number) => setTotal(total() + price);
```

2. Give `Tea` one more prop: `onOrder: (price: number) => void`.
3. When its button is pressed, it counts its cup and calls `props.onOrder(props.price)`.
4. Hand `add` to both teas, and show the total below them.

```tsx live=only height=760 from=lesson.tsx
```
