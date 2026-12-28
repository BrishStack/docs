# 7. Put it online

The desk is finished. Turn it into files that any server can send.

```sh
npx vite build
```

The folder `dist` now holds the whole app: a page, a script and a stylesheet. In the stylesheet are only the classes that you used. Look at it once before you upload it:

```sh
npx vite preview
```

## One thing the server must do

The address `/stock` is not a file. When someone opens it directly, the server has to answer with `index.html`, and the router does the rest. Most hosts call this a "single-page app" and have a setting for it.

| Host | Setting |
| --- | --- |
| nginx | `try_files $uri /index.html;` |
| Netlify | a file `public/_redirects` with `/* /index.html 200` |
| Cloudflare | `"not_found_handling": "single-page-application"` for the assets |
| only files, no settings | [addresses with `#`](https://router.brishstack.com/docs/moving#kinds-of-address) |

## Before you show it to others

1. Go through the whole app with the keyboard only.
2. Make the window as narrow as a phone.
3. Switch your device to dark and look again.
4. Turn off the network and add an order. What do people see?

The parts from `ui` and `primitives` do the first three. What you wrote yourself, you have to check.

## You have built it

These are the next things that a real desk needs:

- **Keep the orders after a reload.** [A store](https://js.brishstack.com/docs/store) can save itself in the browser.
- **Get them from a server.** [Load data](../guides/data.md), with waiting and errors.
- **Let only some people in.** [Sign-in and protected pages](../guides/sign-in.md)
- **Be sure that it still works tomorrow.** [Test your app](../guides/testing.md)
- **Your own colours.** The [theme builder](https://ui.brishstack.com/builder/) gives you the lines.
- **Write down how it works.** [press](https://press.brishstack.com) makes a site like this one from Markdown.
- **See how others are made.** [The examples](../examples.md) are whole apps to read.
