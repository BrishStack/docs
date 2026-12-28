# Examples

Ten small apps, each a project of its own with its tests. Copy a folder and it runs. Five are there twice, once in JSX and once in `html` templates, so you can compare.

| App | What it shows | Source |
| --- | --- | --- |
| Todos | a store, a list, and saving in the browser | [JSX](https://github.com/BrishStack/js/tree/main/examples/jsx/todos), [html](https://github.com/BrishStack/js/tree/main/examples/html/todos) |
| Countries | a search that waits for you to stop typing, loading, and trying again | [JSX](https://github.com/BrishStack/js/tree/main/examples/jsx/countries), [html](https://github.com/BrishStack/js/tree/main/examples/html/countries) |
| Tea shop | a basket, prices worked out from it, a dialog, and going back in time | [JSX](https://github.com/BrishStack/js/tree/main/examples/jsx/cart), [html](https://github.com/BrishStack/js/tree/main/examples/html/cart) |
| Sign up | every kind of field, and a name that a server checks | [JSX](https://github.com/BrishStack/js/tree/main/examples/jsx/signup), [html](https://github.com/BrishStack/js/tree/main/examples/html/signup) |
| People | sort, filter, turn pages and select in a thousand rows | [JSX](https://github.com/BrishStack/js/tree/main/examples/jsx/grid), [html](https://github.com/BrishStack/js/tree/main/examples/html/grid) |
| Kanban | a board with cards to drag, and a dialog to edit them | [JSX](https://github.com/BrishStack/js/tree/main/examples/jsx/kanban) |
| Notes | Markdown with a safe preview, tags and search | [JSX](https://github.com/BrishStack/js/tree/main/examples/jsx/notes) |
| Blog | pages from a Node server, taken over in the browser | [JSX](https://github.com/BrishStack/js/tree/main/examples/jsx/blog) |
| Pomodoro | a timer that cleans up after itself, and a ring in SVG | [html](https://github.com/BrishStack/js/tree/main/examples/html/pomodoro) |
| Expenses | a budget with totals by kind, light and dark | [html](https://github.com/BrishStack/js/tree/main/examples/html/expenses) |

## Run one

```sh
git clone https://github.com/BrishStack/js.git
cd js
npm install
npm run build
cd examples/jsx/kanban
npm run dev
```

Open the address it prints, `http://localhost:2747/`. `npm test` runs the tests of the example.

## Only a look

Most guides here have examples that run on the page. To change one and see what happens, open the [playground](https://docs.brishstack.com/playground).
