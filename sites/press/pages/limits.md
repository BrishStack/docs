# What press leaves out

press does one thing: guides in Markdown, as a site. Look here first, so that you do not find out later.

## Not there

| You need | press |
| --- | --- |
| Several versions of the guides side by side | builds one. You can build each version into a folder of its own, with [`base`](/docs/settings) |
| A blog, dates, tags, a feed | has none |
| Components in the middle of a text | runs them in [code blocks](/docs/writing#live-examples) only |
| Your own signs in Markdown, or HTML | shows them as text by default, so a guide reads the same on GitHub. Use the [`markdown` hook](/docs/extensions#markdown) if you need custom `markdown-it` rules |
| Diagrams, formulas | does not draw them. Use a picture |
| Pages that a server makes for each visitor | makes files only |
| A search for more than 1,000 pages | was not made for that |
| Examples in another framework | runs `@brishstack/js` and plain JavaScript |

## Why so little

A guide should outlive its site. It is plain Markdown, reads the same on GitHub, and can move to another tool without a change. Each sign of our own would take a part of that away.

## Already with another tool?

Guides in plain Markdown move as they are. Tags for components, and boxes written with `:::`, have to be rewritten as [notes](/docs/writing#notes) and code blocks. `bspress build` then names every link that does not work any more.
