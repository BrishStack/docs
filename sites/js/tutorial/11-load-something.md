# 11. Load something

The tea of the day comes from a server, and that takes time. `resource` calls a function that loads, and gives you something you read like a signal.

And until it is there? `Suspense` shows its `fallback` as long as something inside it is still loading:

```tsx check=no
<Suspense fallback={<p>One moment …</p>}>
  <Special />
</Suspense>
```

Both are in `@brishstack/js/async`.

## Your turn

1. There is no server here, so take this in its place:

```ts
const fetchSpecial = () => new Promise<string>((done) => setTimeout(() => done('Darjeeling'), 1000));
```

2. Write a component `Special`: `const [tea] = resource(fetchSpecial)`, and a line that shows `tea()`.
3. Put it into the app, in a `Suspense`.

While it loads, the rest of the shop works already. Try it.

```tsx live=only height=760 from=lesson.tsx
```
