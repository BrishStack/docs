# Keyboard and ARIA view

Choose a component and use it with your keys. You see what each key changes, and what a screen reader is told.

```tsx live=only height=760 from=keyboard.tsx
```

## What to look for

- **Everything can be reached.** Press Tab from the button above the component. A group, such as tabs or a menu, is one stop, and the arrow keys move inside.
- **The focus is never lost.** Open a Dialog and close it with Escape: the focus is on the button again.
- **In a Combobox the focus stays in the field.** Only a highlight moves through the list. The field points at it with `aria-activedescendant`, and the option is read out.
- **A name is always there.** An empty name means a button that says nothing. Give yours one with text or `aria-label`.

## What it is not

It works out the words from the attributes, in the order name, role, state. A real screen reader has its own words and its own order, and says more or less as people have set it. Before you publish, listen to your own page once: VoiceOver is on every Mac and iPhone, TalkBack on Android, and NVDA is free for Windows.

The guide of each component has the same list of keys, and all the attributes that its parts set.
