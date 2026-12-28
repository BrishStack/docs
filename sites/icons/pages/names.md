# Names for screen readers

One question decides it: does the page say the same thing in words, right beside the icon?

## There is a word beside it

Do nothing. The icon is hidden from screen readers, so "Delete" is not read twice.

```tsx
import { TrashIcon } from '@brishstack/icons/jsx';

export const Delete = () => <button><TrashIcon /> Delete</button>;
```

## It stands alone

Give it a name, on the icon or on the button. One of them is enough.

```tsx
import { TrashIcon } from '@brishstack/icons/jsx';

export const Delete = () => <button><TrashIcon label="Delete" /></button>;
```

```html
<button aria-label="Delete"><bs-icon name="trash"></bs-icon></button>
```

Say what happens, not what is drawn: "Delete", not "Bin". When there are many of the same button, say which: "Delete order 1042".

## It carries news

A warning sign must not be the only thing that says so. Write a word as well, or give the icon a `label`. A colour alone is not enough either.
