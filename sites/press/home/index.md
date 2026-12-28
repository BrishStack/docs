---
home: true
---

# Your Markdown, as a site like this one

Write guides as you do for GitHub. press checks them, runs their examples, and makes plain, fast pages. All eight BrishStack sites are made with it.

```sh tab=npm
npm install --save-dev @brishstack/press vite
npx bspress init
```

```sh tab=pnpm
pnpm add --save-dev @brishstack/press vite
pnpm bspress init
```

```sh tab=yarn
yarn add --dev @brishstack/press vite
yarn bspress init
```

```sh tab=bun
bun add --dev @brishstack/press vite
bunx bspress init
```

[Get started](/docs/getting-started) [See how to write](/docs/writing)

```tsx live=only height=640 from=both.tsx
```

## A broken link never goes online

press follows every link, also to a heading, and also between two repositories. It looks at pictures too, and at the settings. When something is wrong it names the file and the line, and writes nothing.

[When something is wrong](/docs/getting-started#when-something-is-wrong)

```text
$ npx bspress build
@brishstack/press: 2 problems
  docs/index.md:5 there is no "watr.md"
  docs/water.md:12 there is no section "#hot" in docs/index.md
```

## Examples that are true

Write `live` after the language, and the code runs above itself. With `check`, TypeScript reads every example in every guide. So a name that changed is found by you, and not by a reader.

[Live examples](/docs/writing#live-examples)

```tsx live
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';

export default () => {
  const [cups, setCups] = signal(2);
  return (
    <Button onClick={() => setCups(cups() + 1)}>{cups()} cups</Button>
  );
};
```

## Search, with no server behind it

Press `/` on this page. The search finds the section, not only the page, and runs in the browser. What a reader types is sent to nobody. There is nothing to set up and nothing to pay.

[Search](/docs/writing#search)

| Press | |
| --- | --- |
| `/`, Ctrl K, ⌘ K | opens the search on any page |
| ↑ ↓ | choose a result |
| Enter | opens it |
| Ctrl Enter, ⌘ Enter | opens it in a new tab |

## In more than one language

Translate one guide after another. What is not translated yet shows the original, and says so. Arabic and Hebrew run from right to left. The words around the guides come in English and Bangla, and you can add others.

[Languages](/docs/settings#languages)

```ts press.config.ts
import { defineConfig } from '@brishstack/press';

export default defineConfig({
  languages: {
    en: { name: 'English' },
    bn: { name: 'বাংলা', from: 'bn' },
  },
});
```

## Your look, or your own parts

It starts in black and white, light and dark. Change the values in one CSS file. When that is not enough, put your own header, footer or first page in place of ours. That is how these eight sites are made.

[Theme](/docs/settings#theme)

```css tab="Your values"
@theme {
  --color-primary: #7c2d92;
  --radius-control: 6px;
  --font-sans: "Tea Sans", sans-serif;
}
```

```ts tab="Your parts"
import { defineConfig } from '@brishstack/press';
import { html } from '@brishstack/web/html';

export default defineConfig({
  parts: {
    Footer: () => html`<footer>Made with a lot of tea.</footer>`,
  },
});
```

## Fast, and what it cannot do

All eight BrishStack sites, 210 pages with their live examples, build in about 18 seconds sequentially (1.3 to 2.6 seconds per site). A page without an example loads 2.6 kB of script gzipped (`assets/press.js`, plus an optional 7.8 kB `assets/soft.js` when `softNav` is enabled). Every page ships static HTML with OpenGraph, Twitter Card, JSON-LD, and `llms.txt` — and press stays focused on guides: there are no versions side by side, no blog, and no components inside a sentence.

[Navigation, SEO, and hooks](/docs/extensions) [What press leaves out](/docs/limits)

| | press |
| --- | --- |
| Guides, reference, a first page | yes |
| Several repositories in one site | yes |
| Reads well without JavaScript | yes |
| Several versions side by side | no |
| Blog, feeds, tags | no |
| Your own Markdown signs or HTML | no |

## Goes with

press brings these along. You need to know none of them to write a guide.

- [The examples run on it](https://js.brishstack.com) `js`
- [The values of the theme](https://css.brishstack.com) `css`
- [Components for your examples](https://ui.brishstack.com) `ui`

## You have the guides already

Point press at your `docs` folder. It needs no settings, and changes no file.

[Get started](/docs/getting-started) [See the settings](/docs/settings)
