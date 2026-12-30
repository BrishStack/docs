# The staff room of a tea shop

A whole app made with BrishStack: signing in with a code, people and what they may do, a long form with files, English and Arabic. The parts come from `@brishstack/primitives`, and the look is its own. [Try it](https://docs.brishstack.com/examples/admin/): the password is `tea`, the code `2468`.

| File | Holds |
| --- | --- |
| `src/main.tsx` | the routes, written as tags, and who may open them |
| `src/frame.tsx` | what stands around every page |
| `src/pages/` | the pages |
| `src/look.tsx` | the look: classes, and the parts that use them |
| `src/upload.tsx` | files on their way, with a stop for each |
| `src/words.ts` | every word, in both languages |
| `src/session.ts` | who is signed in |
| `src/server.ts` | a pretend server. It checks each right again, as yours must |

BrishStack is not on npm yet. To run it now, put this repository and those of the packages beside each other, build the packages, and run `npm install` in `docs`. Then, in this folder:

```sh
npx vite                             # while you work on it
npx vite build                       # into `dist`
node --test test/admin.test.mjs      # tries what was built, in three browsers
```
