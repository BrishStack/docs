# 4. A component of your own

The shop has more than one tea. You do not copy the button: you make a **component**, which is a function that gives back elements. Its name has a capital letter, and you use it like a tag.

What it gets from outside are its **props**:

```tsx
function Hello(props: { name: string }) {
  return <p>Hello {props.name}</p>;
}

export default () => <Hello name="Ada" />;
```

## Your turn

1. Above the app, write a component `Tea` with the props `name` and `price`.
2. Move the signal and the button into it. The button says the name, the price and the cups.
3. In the app, put two of them: Assam for 3 euros, and Sencha for 4.

Press both. Each one counts for itself, since each has a signal of its own.

> [!TIP]
> Always write `props.name`. When you take it out with `{ name }`, it does not follow changes any more.

```tsx live=only height=760 from=lesson.tsx
```
