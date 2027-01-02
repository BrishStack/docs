# Every function

All that `@brishstack/editor` gives you, with every option. The guides say when to use what. This page is for looking up.

## Which import

| Import | Brings |
| --- | --- |
| `@brishstack/editor` | `Editor` and everything of `/core` and `/dom`, for an app made with `@brishstack/js` |
| `@brishstack/editor/react`, `/preact`, `/vue`, `/solid`, `/svelte`, `/angular` | the same, [for that framework](any-framework.md) |
| `@brishstack/editor/core` | the document, its checks and [the commands](#commands). Needs no page |
| `@brishstack/editor/dom` | [`mountEditor`](#mounteditor) and the words it shows |
| `@brishstack/editor/html` | [`renderHtml`](#renderhtml) |
| `@brishstack/editor/ime` | [help for your own fields](#your-own-fields) |
| `@brishstack/editor/editor.css` | the look |

## Making an editor

### `createEditor`

`createEditor(options?)` gives an [`Editor`](#the-editor). `EditorOptions`:

| Option | Type | Default |
| --- | --- | --- |
| `document` | an [`EditorDocument`](/docs/document) | an empty one |
| `blocks` | a list of [`block()`](#block) | none |
| `marks` | a list of [`mark()`](#mark) | none |
| `allow` | names of blocks and marks that may be used | all |
| `sites` | a list of [`Site`](/docs/files#youtube-and-vimeo) | `SITES`: YouTube and Vimeo |

### `mountEditor`

`mountEditor(element, editor, options?)` shows it on the page, and gives the function that ends it. `MountOptions`, which every `<Editor>` takes too:

| Option | Type | Default |
| --- | --- | --- |
| `upload` | an `Upload`: [`(file, { signal, progress }) => Promise<Uploaded>`](/docs/files) | people give an address |
| `bar` | `true` keeps the tools for text on top | `false` |
| `count` | `false` hides the words and the reading time | `true` |
| `tools` | `false` leaves only the text | `true` |
| `shortcuts` | `false` leaves `# ` and `- ` as they are | `true` |
| `buttons` | a list of [`ToolButton`](/docs/commands#your-own-buttons) | none |
| `label` | the name of the text for people who cannot see it | |
| `labels` | [other words](/docs/look#words). `LABELS` has all, and `Labels` is their type | English |

### The editor

| On an `Editor` | |
| --- | --- |
| `document` | what to save, an `EditorDocument` |
| `selection` | a `Selection`: its `anchor` and `focus` are a `Point` each. Or `null` |
| `run(command)` | does it, and says whether it could |
| `can(command)` | asks the same, and changes nothing |
| `select(selection)` | moves the caret |
| `undo()`, `redo()` | one step back or forward |
| `setDocument(document)` | opens another one. Undo starts again |
| `subscribe(listener)` | calls you with an `EditorEvent` after each change, and gives the function that ends it |

An `EditorEvent` has `document`, `selection` and `operations`: a list of `Operation`, empty when only the caret moved.

## Commands

[How to use them](/docs/commands). Each gives a `Command`, or is one.

| Text | |
| --- | --- |
| `insertText(text)`, `insertLines(text)` | writes at the caret |
| `toggleMark(type, data?)`, `setLink(address)` | marks, and links |
| `turnInto(type, data?)` | another kind of block |
| `changeLevel(1)`, `toggleTick` | for lists |
| `splitBlock`, `joinBackward`, `joinForward` | as Enter, Backspace and Delete at an edge |
| `deleteSelection`, `deleteChosen` | the selected words, or the selected block |
| `applySign` | turns `# ` and the like, just typed, into their block |
| `hasMark(type)`, `isBlock(type, data?)` | only ask: for `editor.can()` |

| Blocks | |
| --- | --- |
| `addBlock(type, data?, id?)`, `changeBlock(id, data)` | |
| `duplicateBlock(id)`, `removeBlock(id)` | |
| `moveBlock(id, 1)`, `moveTo(id, parent, at)` | |
| `setColumns(id, count)` | |
| `onCurrent(command)` | for the block in use |

| Tables | at the cell with the caret |
| --- | --- |
| `addRow(1)`, `addColumn(1)` | `-1` for above and before |
| `removeRow`, `removeColumn` | all that the selection touches |
| `goToCell(1)` | the next cell. `-1` for the one before |

A command of your own gets an `Edit`, and gives `true` if it did something.

## Your own kinds

### `block`

`block(type, options)` gives a `BlockKind`. `BlockOptions` are `name`, `words`, `icon`, `data`, `start`, `view`, `children` and `html`: [what each is for](/docs/own-blocks#what-a-block-can-say). `DataOf` is the type that `data` describes.

### `mark`

`mark(type, options)` gives a `MarkKind`. `MarkOptions` are `data`, `view`, `html` and `grows`: [own marks](/docs/own-blocks#own-marks).

## On a server

### `checkDocument`

`checkDocument(value, options?)` gives `{ ok, problems }`. Each `Problem` has a `path` and a `message`. `CheckOptions` are `blocks`, `marks`, `allow` and `sites` as in the editor, and `limits`: `{ blocks, letters, depth }`.

### `renderHtml`

`renderHtml(document, options?)` gives the HTML as a text. It takes the same `blocks`, `marks`, `allow` and `sites`. [More](/docs/server)

### `isSafeAddress`

`isSafeAddress(value)` says whether the editor would use this address in a link.

## Your own fields

From `@brishstack/editor/ime`, for [keyboards that form words](/docs/keyboard#keyboards-that-form-words):

| | |
| --- | --- |
| `isForming(event)` | whether this key belongs to a word that is not done |
| `onFormed(field, listener)` | the text after each change, never with half a word |
| `letters(text)` | the letters as a person counts them |

## Types

`EditorDocument`, `Block` and `Mark` are [what you save](/docs/document). A `Part` is how commands see a block: a list is one for each item. `BlockProps` is what a component of yours gets, and `EditorProps` what `<Editor>` takes.
