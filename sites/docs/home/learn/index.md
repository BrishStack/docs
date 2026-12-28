---
title: Build an order desk
---

# Build an order desk

You build an order desk for a tea shop: a list of orders, a form for a new one, a filter, and a second page for the stock. It takes about an hour. After each step you have something that works, so you can stop anywhere.

This is where it ends. Try it: add an order, filter the list, open the stock.

```tsx live=only height=470 from=final.tsx
```

## What you need to know

HTML, a little CSS and a little JavaScript. You do not need to know a framework. The code is TypeScript, and where a type is needed we say why.

## The steps

| Step | You learn | Package |
| --- | --- | --- |
| [1. A list with classes](classes.md) | space, lines and colours without a stylesheet of your own | css |
| [2. Numbers that change](signals.md) | how a page follows its data | js |
| [3. Finished parts](components.md) | buttons, a dialog and a form that checks itself | ui |
| [4. Icons](icons.md) | signs that everybody can read, also by ear | icons |
| [5. A part of your own](own-parts.md) | a filter in your own look that works by keyboard | primitives |
| [6. A second page](pages.md) | addresses, links and the Back button | router |
| [7. Put it online](online.md) | a finished build, and what a server must do | |

## Follow along

- **In the browser.** Below each example is "Open in playground". It opens the code of that step, ready to change. Nothing to install.
- **On your machine.** Set up the small app from [Start](../start.md) and put the code of each step in `src/app.tsx`. From step 3 on you need more packages. The step says which.

[Begin with step 1](classes.md)
