# 12. When it fails

A server does not always answer. For that there is `ErrorBoundary`. When something inside it fails, it shows its `fallback` in that place, and the rest of the page stays.

The `fallback` can be a function. It gets the error, and `reset`, which tries again:

```tsx check=no
<ErrorBoundary fallback={(error, reset) => <button onClick={reset}>Again</button>}>
```

## Your turn

1. This server fails the first time. Put it in place of the old one:

```ts
let asked = 0;
const fetchSpecial = () =>
  new Promise<string>((done, fail) =>
    setTimeout(() => (++asked > 1 ? done('Darjeeling') : fail(new Error('No connection'))), 1000),
  );
```

2. Put an `ErrorBoundary` around the `Suspense`, with a button that asks again.

## That was all of it

You know the parts that every app is made of. Take your shop with you: copy the code, and put it into `src/app.tsx` of [a project of your own](/docs/start).

- [Recipes](/docs/recipes): short answers to "how do I …"
- [When the page does not change](/docs/not-updating): the usual mistakes
- [The course](https://docs.brishstack.com/learn): from here to an app with styles, components, pages and a server

```tsx live=only height=760 from=lesson.tsx
```
