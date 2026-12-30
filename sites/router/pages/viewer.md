# Route viewer

Write your routes, type an address, and see which of them show. The router itself answers here, so your app does the same.

```tsx live=only height=720 from=viewer.tsx
```

## What to look for

- **More than one is marked.** They are drawn one inside the other: the outer one holds the menu, and the next stands at its `Outlet`.
- **The order of the lines makes no difference.** `/teas/new` goes before `/teas/:id`, because plain text is the better match. Move the lines and look.
- **A message in place of the list** is the one your app would stop with. Choose "Two that clash" to see one. [Every message](/docs/not-working#every-message) has its reason.
- **A route with others inside it** shows alone only when one of them is `/`. Take the inner `/` of `/teas` away, and `/teas` still opens: an outer route has an address of its own, but its `Outlet` stays empty.

The rules behind it are in [routes and paths](/docs/routes).
