# 6. A list

Teas come and go. They should stand in a list of data, not in your JSX.

`For` makes a row for each thing in a list. Between its tags you write a function that gets one thing, and gives back its row:

```tsx
import { For } from '@brishstack/js';

export default () => (
  <ul>
    <For each={['Assam', 'Sencha']}>{(name) => <li>{name}</li>}</For>
  </ul>
);
```

## Your turn

1. Above the components, make the list `teas`, with a `name` and a `price` for each.
2. Put `For` in the place of the two teas.
3. Add a third tea to the list. You need to change nothing else.

```tsx live=only height=760 from=lesson.tsx
```
