# Which package

Eight packages, each with one job. Take the one you need.

## By what you want to do

| You want to | Take | It works with |
| --- | --- | --- |
| style a page with classes | [css](https://css.brishstack.com) | anything that has HTML |
| show data that changes | [js](https://js.brishstack.com) | a page with or without a build |
| have finished buttons, forms and menus | [ui](https://ui.brishstack.com) | js |
| keep your own look, and get the behaviour | [primitives](https://primitives.brishstack.com) | js |
| draw icons | [icons](https://icons.brishstack.com) | anything that has HTML |
| move between pages without a reload | [router](https://router.brishstack.com) | js, a plain page, or another framework |
| make a site from Markdown | [press](https://press.brishstack.com) | no app needed |
| start a project, add parts and check it from the terminal | [cli](cli.md) | all of them |

## What each one brings along

Required runtime dependencies install automatically with `npm`, `pnpm`, `yarn`, and `bun`. What your visitors load depends only on what you import.

| Package | What it is | Needs |
| --- | --- | --- |
| cli | interactive `brishstack` / `bstack` CLI and `create-brishstack` wizard | nothing (delegates to installed package CLIs) |
| css | classes, and a compiler for them | nothing |
| js | signals, components, a store, and the DOM | nothing. JSX needs its compiler while you build |
| icons | 304 icons and 32 brand logos | nothing. The JSX components need js |
| router | addresses, pages and their data | nothing. The JSX components need js |
| primitives | menus, dialogs, dates and more, 45 in all, without a look | js |
| ui | 84 components with a look | js, css, primitives, icons |
| press | a generator for sites like this one | all the others (with router optional for `softNav`), plus Vite and TypeScript |

## Three questions that come up

**primitives or ui?** With ui you start with something finished and change its [colours, corners and font](https://ui.brishstack.com/docs/theming). With primitives you start with no look at all. The two mix: ui is made of primitives, and the parts have the same names.

**Can I use this with React or Vue?** css and icons work anywhere, and router comes ready for [React](https://router.brishstack.com/docs/react), [Vue](https://router.brishstack.com/docs/vue), Solid and Svelte. Together, js, primitives and ui are a framework of their own. They do not go inside a React tree. [Coming from React or Vue](from-react.md)

**Can a server draw the pages?** Yes, with js, router, icons and css. The components of primitives and ui are made for the browser, and are drawn there. [How to put both together](guides/server.md)

## When another tool is the better choice

- You need something that many teams have used for years. All of this is new, and [not released yet](project.md#status).
- You need ready parts from others, such as charts or maps. There are none for js yet.
- You must support browsers older than the [last two versions](project.md#browsers).
