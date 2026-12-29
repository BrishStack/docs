# 9. Coming and going

The shop wants a clock that says how long it has been open. A timer is not a part of the page, so you have to start it, and also stop it.

- `onMount` runs once, when the component is on the page.
- `onCleanup` runs when it leaves.

```tsx check=no
onMount(() => {
  const timer = setInterval(…, 1000);
  onCleanup(() => clearInterval(timer));
});
```

Without the second one, the timer would go on for ever, also when nobody sees the clock.

## Your turn

1. Write a component `Clock`, with a signal for the seconds and the timer.
2. In the app, make a signal `open`, and a button that switches it.
3. Show the clock with `Show` while the shop is open.

Close the shop and open it again. The clock begins at 0: it is a new one.

```tsx live=only height=760 from=lesson.tsx
```
