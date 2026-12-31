# Compared with others

VitePress and Docusaurus are good, free, and used by many large projects. Here is when each fits, and what we measured.

## Which one?

| Take | When |
| --- | --- |
| **Docusaurus** | you need several versions side by side, or a blog, or React components in the text |
| **VitePress** | your project uses Vue, you want Vue components in the text, or many ready plugins |
| **press** | you want guides that read the same on GitHub, examples that are checked, and pages with very little script |

press is new: its first release was on 31 December 2026. The other two have years of use, large communities, and an answer to most questions on the web. If that matters most to you, take one of them.

## What each one does

| | press | VitePress | Docusaurus |
| --- | --- | --- | --- |
| Guides are | plain Markdown | Markdown with signs of its own, and Vue | Markdown with signs of its own, and React (MDX) |
| Search | there from the start | built in, one line turns it on; or Algolia | Algolia, or a plugin from others |
| A link to a page that is not there | stops the build | stops the build | stops the build |
| A link to a `#section` that is not there | stops the build | says nothing | warns; a setting makes it stop |
| Live examples | built in, for js and `@brishstack/js` | Vue components | React, with a package of theirs |
| TypeScript checks the examples | built in | with a plugin (Twoslash) | nothing built in |
| A guide without a translation | shows the original, and says so | is not there in that language | shows the original |
| Several versions side by side | no | nothing built in | built in |
| Blog | no | nothing built in | built in |
| Plugins from others | a few hooks, no plugins | many | many |

## What a page loads

The same four short guides, with the standard look of each tool. We opened one page and counted what the browser loaded, compressed with gzip:

| | press | VitePress | Docusaurus |
| --- | ---: | ---: | ---: |
| Script | 3.3 kB | 62.8 kB | 175.7 kB |
| CSS | 8.3 kB | 20.3 kB | 15.5 kB |
| Fonts | none | 67.8 kB | none |

**What the others give for it:** their script opens the next page without a page load, and gets it ready beforehand. In press, the setting [`softNav`](/docs/extensions#soft-navigation) does the first of the two and adds 8.7 kB. It was off here. VitePress also has a mode that sends almost no script. Its makers call it experimental.

A page of press with a [live example](/docs/writing#live-examples) loads more: about 40 kB for one with a button.

> [!NOTE]
> Checked on 30 December 2026, with VitePress 1.6.4 (search on), Docusaurus 3.10.2 (its classic preset, without the blog) and press before its first release. The rows about links and translations come from builds that we ran, and the others from the guides of [VitePress](https://vitepress.dev) and [Docusaurus](https://docusaurus.io/docs). Is something wrong or out of date? [Tell us](https://github.com/BrishStack/press/issues).

## Move your guides here

Plain Markdown moves as it is. Copy the folder, run `npx bspress build`, and it names every link that does not work. These signs have to be written in another way:

| In VitePress | In Docusaurus | In press |
| --- | --- | --- |
| `::: tip` | `:::tip` | [`> [!TIP]`](/docs/writing#notes) |
| `::: code-group` | `<Tabs>` and `<TabItem>` | [`tab=npm`](/docs/writing#tabs) after the language |
| `js{1,4-6}` | `js {1,4-6}` | [`js mark=1,4-6`](/docs/writing#code) |
| `js [file.js]` in a group | `js title="file.js"` | `js file.js` |
| `<<< @/file.js` | an import in MDX | [`from=file.js`](/docs/writing#from-a-file), for examples |
| a Vue component | a React component | a [live example](/docs/writing#live-examples) in a block of its own |
| `themeConfig.sidebar` | `sidebars.js` | [`side`](/docs/settings#side) |
| `locales`, a folder for each | `i18n/fr/…` | [`languages`](/docs/languages), a folder for each |

Did the addresses change? [`moved`](/docs/settings#moved) leads readers from the old ones to the new ones.

And the way back is open. Your guides stay plain Markdown, so you can take them to another tool.
