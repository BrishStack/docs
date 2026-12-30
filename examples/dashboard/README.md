# The office of a tea shop

A whole app made with BrishStack: numbers that change by themselves, orders to filter and send, ten thousand customers, stock with Undo, settings, light and dark. [Try it](https://docs.brishstack.com/examples/dashboard/).

| File | Holds |
| --- | --- |
| `src/main.tsx` | the routes, written as tags |
| `src/office.tsx` | what stands around every page |
| `src/pages/` | the pages |
| `src/server.ts` | a pretend server. In your app, each function is a `fetch` |
| `src/live.ts` | the numbers that the server sends by itself |
| `src/look.ts` | light, dark and the colour, kept for the next visit |
| `src/unsaved.tsx` | the question before someone leaves with work that is not saved |

BrishStack is not on npm yet. To run it now, put this repository and those of the packages beside each other, build the packages, and run `npm install` in `docs`. Then, in this folder:

```sh
npx vite                                 # while you work on it
npx vite build                           # into `dist`
node --test test/dashboard.test.mjs      # tries what was built, in three browsers
```
