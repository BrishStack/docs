# 7. A field to write in

Now the shop can get a new tea while it is open. For that the list has to change, so it goes into a signal too.

A field is followed with two things: `value` shows the signal in it, and `onInput` writes each letter back.

The most important point is how you add to the list. Give the signal a **new** list, with the old ones in it:

```tsx check=no
setTeas([...teas(), { name: 'Oolong', price: 3 }]);
```

With `teas().push(…)` it would still be the same list, and nothing on the page would change.

## Your turn

1. Move the list into the app, as a signal: `const [teas, setTeas] = signal([…])`. In `For`, it is `teas()` now.
2. Make a signal `name` for the field.
3. Add a `<form>` with an `<input>` and a button. In its `onSubmit`, call `event.preventDefault()`, add the tea, and empty the field.

Add a tea with Enter as well. The others keep their cups: `For` only adds the new row.

```tsx live=only height=760 from=lesson.tsx
```
