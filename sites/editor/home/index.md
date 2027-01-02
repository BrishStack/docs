---
home: true
---

# People write, you get plain JSON

A text editor made of blocks: titles, lists, tasks, tables, pictures, videos, columns, and your own. For BrishStack, React, Preact, Vue, Solid, Svelte and Angular, or a page without any of them.

```sh tab=npm
npm install @brishstack/editor
```

```sh tab=pnpm
pnpm add @brishstack/editor @brishstack/icons @brishstack/primitives @brishstack/signals
```

```sh tab=yarn
yarn add @brishstack/editor @brishstack/icons @brishstack/primitives @brishstack/signals
```

```sh tab=bun
bun add @brishstack/editor
```

[Get started](/docs/start) [Use it with your framework](/docs/any-framework)

```tsx live=only height=620 from=write.tsx
```

## The same editor, in your framework

One component, and the options have the same names everywhere. A text written in one framework opens in any other. Your app loads only the part for yours.

[Find your framework](/docs/any-framework)

```tsx tab=BrishStack check=no
import { Editor, type EditorDocument } from '@brishstack/editor';
import '@brishstack/editor/editor.css';
import { signal } from '@brishstack/js';

export function App() {
  const [document, setDocument] = signal<EditorDocument | undefined>(undefined);
  return (
    <>
      <Editor document={document()} onChange={setDocument} />
      <p>{document()?.blocks.length ?? 0} blocks</p>
    </>
  );
}
```

```tsx tab=React check=no
import { Editor, type EditorDocument } from '@brishstack/editor/react';
import '@brishstack/editor/editor.css';
import { useState } from 'react';

export function App() {
  const [document, setDocument] = useState<EditorDocument>();
  return (
    <>
      <Editor document={document} onChange={setDocument} />
      <p>{document?.blocks.length ?? 0} blocks</p>
    </>
  );
}
```

```tsx tab=Preact check=no
import { Editor, type EditorDocument } from '@brishstack/editor/preact';
import '@brishstack/editor/editor.css';
import { useState } from 'preact/hooks';

export function App() {
  const [document, setDocument] = useState<EditorDocument>();
  return (
    <>
      <Editor document={document} onChange={setDocument} />
      <p>{document?.blocks.length ?? 0} blocks</p>
    </>
  );
}
```

```vue tab=Vue check=no
<script setup lang="ts">
import { Editor, type EditorDocument } from '@brishstack/editor/vue';
import '@brishstack/editor/editor.css';
import { shallowRef } from 'vue';

const document = shallowRef<EditorDocument>();
</script>

<template>
  <Editor v-model:document="document" />
  <p>{{ document?.blocks.length ?? 0 }} blocks</p>
</template>
```

```tsx tab=Solid check=no
import { Editor, type EditorDocument } from '@brishstack/editor/solid';
import '@brishstack/editor/editor.css';
import { createSignal } from 'solid-js';

export function App() {
  const [document, setDocument] = createSignal<EditorDocument>();
  return (
    <>
      <Editor document={document()} onChange={setDocument} />
      <p>{document()?.blocks.length ?? 0} blocks</p>
    </>
  );
}
```

```svelte tab=Svelte check=no
<script lang="ts">
import { Editor, type EditorDocument } from '@brishstack/editor/svelte';
import '@brishstack/editor/editor.css';

let document = $state.raw<EditorDocument>();
</script>

<Editor bind:document />
<p>{document?.blocks.length ?? 0} blocks</p>
```

```ts tab=Angular check=no
import { Component, signal } from '@angular/core';
import { Editor, type EditorDocument } from '@brishstack/editor/angular';

@Component({
  selector: 'app-root',
  imports: [Editor],
  template: `
    <bs-editor [(document)]="document" />
    <p>{{ document()?.blocks?.length ?? 0 }} blocks</p>
  `,
})
export class App {
  document = signal<EditorDocument | undefined>(undefined);
}
```

## A block can be anything you build

A product, a poll, a cup of tea. Give it a name, its data and a component of your framework. People find it in the same list as all others, and it is saved in the same JSON.

[Make your own block](/docs/own-blocks)

```tsx live=only height=330 from=own.tsx
```

## Your server can check it, and show it

Anybody can send anything. `checkDocument` says what is wrong, and where. `renderHtml` makes HTML in which no script can hide, so your readers load no editor at all.

[On a server](/docs/server)

```ts check=no
import { checkDocument } from '@brishstack/editor/core';
import { renderHtml } from '@brishstack/editor/html';

const sent = JSON.parse(body); // from the browser
const { ok, problems } = checkDocument(sent);
const html = ok ? renderHtml(sent) : undefined;
```

## Your hands stay on the keys

Everything works without a mouse: moving blocks, tables, columns, pictures, and every tool.

[All keys](/docs/keyboard)

| Type | You get |
| --- | --- |
| `/` | the list of all blocks |
| `# ` | a title |
| `- ` | a list |
| `[] ` | a task |
| Alt+Shift+↑ | the block one step up |

## What it weighs, and what is missing

Minified and compressed. A test fails when one of them grows past its limit. Not there yet: several people writing in one text at once. By hand it was tried in Chrome on an Android phone; iPhones and screen readers not yet.

[What nobody has tried yet](/docs/not-working)

| An app that uses | Loads |
| --- | ---: |
| The whole editor, at most | 57 kB |
| Its styles | 3.8 kB |
| Only the document, its checks and commands | 5 kB |
| Only the HTML of a document | 4.3 kB |

## Goes with

The editor works without these.

- [Buttons and forms around it](https://ui.brishstack.com) `ui`
- [Pages with addresses](https://router.brishstack.com) `router`

## Five steps, and you are writing

Install it, put it on a page, and keep what people write.

[Get started](/docs/start) [See what is saved](/docs/document)
