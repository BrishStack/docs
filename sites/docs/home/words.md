# Words we use

One line for each, in the order in which you will probably meet them.

## Data that changes

| Word | Means | |
| --- | --- | --- |
| signal | a value that tells the page when it changes | [Learn](learn/signals.md) |
| memo | a value worked out from others. It is worked out again only when one of them changed | [Learn](learn/signals.md) |
| effect | code that runs again when something changed that it reads | [js](https://js.brishstack.com/docs) |
| store | one object with the data of a whole app, that you can change deep inside | [js](https://js.brishstack.com/docs/store) |
| resource | data from a server, with "still waiting" and "it failed" | [Guide](guides/data.md) |

## Pages and parts

| Word | Means | |
| --- | --- | --- |
| component | a function that gives a part of a page | [Learn](learn/components.md) |
| props | what you hand to a component | [js](https://js.brishstack.com/docs) |
| JSX | HTML written inside of JavaScript. The compiler turns it into code | [js](https://js.brishstack.com/docs/compiler) |
| primitive | a component with behaviour and no look: keyboard, focus and what a screen reader is told | [primitives](https://primitives.brishstack.com/docs) |
| part | one piece of a larger component, such as `Dialog.Title` | [ui](https://ui.brishstack.com/docs) |
| Suspense | shows something else while the data inside is on its way | [Guide](guides/data.md) |

## Look

| Word | Means | |
| --- | --- | --- |
| class | a short name that does one thing, such as `p-4` for space on all sides | [css](https://css.brishstack.com/docs) |
| variant, in a class | says when it counts: `hover:`, `dark:`, `md:` | [css](https://css.brishstack.com/docs/variants) |
| variant, of a component | one of its looks, such as `primary` or `outline` | [ui](https://ui.brishstack.com/docs/button) |
| theme | the list of colours, corners and fonts that all parts read | [Guide](guides/theme.md) |
| token | one value of a theme, such as `--color-primary` | [css](https://css.brishstack.com/docs/themes) |
| stroke and fill | the two ways each icon is drawn: with lines, or filled | [icons](https://icons.brishstack.com/docs/look) |

## Addresses and servers

| Word | Means | |
| --- | --- | --- |
| route | says which address shows what | [router](https://router.brishstack.com/docs) |
| param | the part of an address that changes, such as `42` in `/orders/42` | [router](https://router.brishstack.com/docs/routes) |
| server rendering | a server draws the page, so that it shows before any script runs | [Guide](guides/server.md) |
| hydrate | the browser takes over such a page and makes it work | [Guide](guides/server.md#go-on-in-the-browser) |

## Tools

| Word | Means | |
| --- | --- | --- |
| build | turns what you wrote into the files that go online | [Learn](learn/online.md) |
| compiler | the program that does it: one for JSX, one for classes | [js](https://js.brishstack.com/docs/compiler) |
| live example | code in a guide that runs on the page, checked each time the page is made | [press](https://press.brishstack.com/docs/writing) |
