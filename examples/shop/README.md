# A tea shop

A shop whose pages are drawn on a server: teas to find, a basket that stays, and a checkout. [Try it](https://docs.brishstack.com/examples/shop/).

| File | Holds |
| --- | --- |
| `server.js` | a plain Node server: files, pages, and the orders |
| `src/server.tsx` | draws a page, and takes an order |
| `src/main.tsx` | takes the page over in the browser |
| `src/router.tsx` | the routes, for both sides |
| `src/order.ts` | what a basket costs and whether an order is right, for both sides |
| `src/basket.ts` | the basket, kept in the browser |
| `src/theme.css` | the colours, made with `createTheme` |
| `make-pages.mjs` | makes the shop as files, for a site without a server |

BrishStack is not on npm yet. To run it now, put this repository and those of the packages beside each other, build the packages, and run `npm install` in `docs`. Then, in this folder:

```sh
npx vite                            # while you work on it, without the server part
npm run build && npm start          # as people get it: http://localhost:3000
node --test test/shop.test.mjs      # tries what was built, in three browsers
```
