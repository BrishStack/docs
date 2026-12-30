# Examples

Whole things to read, copy and change. Each is a folder in a repository, and runs by itself.

## Whole apps

Three sides of one tea shop. Each is made from nothing but what you would install.

### The office

[![The office of Leaf & Co, with the sales of the week](shots/dashboard.jpg)](https://docs.brishstack.com/examples/dashboard/)

For the people who work there. [Open the office](https://docs.brishstack.com/examples/dashboard/), or [read the source](https://github.com/BrishStack/docs/tree/main/examples/dashboard).

| Page | Look at |
| --- | --- |
| Overview | numbers that change by themselves, and a chart made of plain elements |
| Orders | a filter that stays in the address, and several orders sent at once |
| One order | a note that is not lost, and a question before money goes back |
| Customers | ten thousand people, and only those in sight on the page |
| Stock | changes that save themselves, with Undo |
| Settings | light, dark and five colours. Make the server slow, or let it fail, and see what the app does |

The server is made up and lives in the page. A reload brings everything back.

### The shop

[![The first page of the shop of Leaf & Co, with four teas](shots/shop.jpg)](https://docs.brishstack.com/examples/shop/)

For the people who buy. The pages are drawn on a server, so they show before any script runs. [Open the shop](https://docs.brishstack.com/examples/shop/), or [read the source](https://github.com/BrishStack/docs/tree/main/examples/shop).

| Page | Look at |
| --- | --- |
| All teas | kinds and search, which are links and a form: they also work without a script |
| One tea | sizes and packs, with the price on the button |
| Basket | still there tomorrow, with Undo |
| Checkout | says what is missing and goes there. A failed order loses nothing |

The source has a small Node server that checks every order and works out the price itself. Here in the docs the pages are ready-made, and an order goes nowhere.

### The staff room

[![The people of Leaf & Co, with their roles](shots/admin.jpg)](https://docs.brishstack.com/examples/admin/)

Who works there, and what they may do. It has a look of its own: the parts come from `primitives`, not from `ui`. [Open the staff room](https://docs.brishstack.com/examples/admin/), or [read the source](https://github.com/BrishStack/docs/tree/main/examples/admin).

| Page | Look at |
| --- | --- |
| Sign in | a password, then a code. Afterwards you are on the page you wanted |
| People | a list to search, and a question before someone is removed |
| One person | a long form that says what is missing and goes there, files that show how far they are, and a question before unsaved work is lost |
| Rights | what each role may do. Sign in as a packer, and pages are gone |
| Every page | Arabic, from right to left. Change the language in the middle of a form, and nothing is lost |

The password is always `tea`, and the code `2468`.

## Small apps

Made with js. Five are there twice: in JSX, and in `html` templates that need no build.

| App | What it shows | Source |
| --- | --- | --- |
| Tea shop | a basket, prices worked out from it, a dialog, and going back in time | [JSX](https://github.com/BrishStack/js/tree/main/examples/jsx/cart), [html](https://github.com/BrishStack/js/tree/main/examples/html/cart) |
| Kanban | a board with cards to drag, and a dialog to edit them | [JSX](https://github.com/BrishStack/js/tree/main/examples/jsx/kanban) |
| People | sort, filter, turn pages and select in a thousand rows | [JSX](https://github.com/BrishStack/js/tree/main/examples/jsx/grid), [html](https://github.com/BrishStack/js/tree/main/examples/html/grid) |
| Blog | pages from a Node server, taken over in the browser | [JSX](https://github.com/BrishStack/js/tree/main/examples/jsx/blog) |

[All ten apps](https://js.brishstack.com/docs/examples), and how to run them.

## Sites

Made with css, in plain HTML. A picture leads to the source. All names and stories in them are made up.

- [![The first page of Looma](shots/ecommerce.jpg)](https://github.com/BrishStack/css/tree/main/examples/ecommerce) **Looma.** A shop for the home: list, product, basket.
- [![The first page of The Meridian](shots/news.jpg)](https://github.com/BrishStack/css/tree/main/examples/news) **The Meridian.** A newspaper: front page, article, opinion.
- [![The first page of Pulse](shots/social.jpg)](https://github.com/BrishStack/css/tree/main/examples/social) **Pulse.** A network: the feed, messages and a profile.
- [![The first page of Kestrel](shots/startup.jpg)](https://github.com/BrishStack/css/tree/main/examples/startup) **Kestrel.** A young company, dark, with docs and a list of changes.
- [![The first page of Aarav & Maya](shots/wedding.jpg)](https://github.com/BrishStack/css/tree/main/examples/wedding) **Aarav & Maya.** A wedding: the story, the day, the answer card.
- [![The first page of Field Manual](shots/wiki.jpg)](https://github.com/BrishStack/css/tree/main/examples/wiki) **Field Manual.** A handbook with a list of pages at the side.

[All eleven sites](https://css.brishstack.com/docs/examples), and how to run them.

## Single parts

Every component has an example that runs on its page: [84 in ui](https://ui.brishstack.com/docs/components), with a finished look, and [45 in primitives](https://primitives.brishstack.com/docs/components), for your own. "Open in playground" below an example here takes you to its code, ready to change.

## Your colours on a whole screen

The [theme builder](https://ui.brishstack.com/builder/) shows a whole screen in your colours, corners and font, and gives you the few lines of CSS for it.
