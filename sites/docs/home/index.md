---
home: true
title: BrishStack
---

# Build the whole front of your app

Nine packages made for each other. Take all of them, or only the one you need.

[Start with a small app](start.md) [Open the playground](playground.md)

```tsx live=only height=480 from=desk.tsx
```

## What do you want to do?

Each package has a site of its own, with guides, examples and something to try.

[Not sure? Compare them](packages.md)

- [Show data that changes](https://js.brishstack.com) `js`
- [Style a page with classes](https://css.brishstack.com) `css`
- [Use finished buttons, forms and menus](https://ui.brishstack.com) `ui`
- [Give your own design the right behaviour](https://primitives.brishstack.com) `primitives`
- [Move between pages](https://router.brishstack.com) `router`
- [Find an icon](https://icons.brishstack.com) `icons`
- [Let people write](https://editor.brishstack.com) `editor`
- [Write guides like these](https://press.brishstack.com) `press`
- [Create, run, and check everything](/cli) `cli`

## They fit without glue

The button takes the icon, the icon takes the size of the text, and the number follows the data. There is no adapter between them and nothing to set up twice.

[Try this code](playground.md)

```tsx live
import { ShoppingBagIcon } from '@brishstack/icons/jsx';
import { memo, signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';

export default () => {
  const [bags, setBags] = signal(2);
  const total = memo(() => bags() * 18);

  return (
    <Button size="lg" onClick={() => setBags(bags() + 1)}>
      <ShoppingBagIcon /> {bags()} bags, €{total()}
    </Button>
  );
};
```

## You can read where it is weak

These are new packages by one person, first released on 31 December 2026. We say what has been tested, what has not, and where another tool is faster.

[Where the project stands](project.md)

| | |
| --- | --- |
| Browsers | The last two versions of Chrome, Edge, Firefox and Safari |
| Checked by hand on a phone | Three components on Android. Not yet on an iPhone |
| Compared with | [React, Preact, Vue, Svelte, Solid and Angular](https://js.brishstack.com/docs/compare), and Tailwind CSS |
| Licence | MIT, for all of it |

## Learn it by making something

One order desk for a tea shop, from an empty page to a finished app. Each of the seven steps works by itself, so you can stop after any of them.

[Begin the course](learn/index.md) [See finished apps](examples.md)
