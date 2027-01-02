# Find your framework

One package, with a part for each framework. Take the guide for your app:

| Your app | Import from | Guide |
| --- | --- | --- |
| BrishStack | `@brishstack/editor` | [BrishStack](/docs/brishstack) |
| React | `@brishstack/editor/react` | [React](/docs/react) |
| Preact | `@brishstack/editor/preact` | [Preact](/docs/preact) |
| Vue | `@brishstack/editor/vue` | [Vue](/docs/vue) |
| Solid | `@brishstack/editor/solid` | [Solid](/docs/solid) |
| Svelte | `@brishstack/editor/svelte` | [Svelte](/docs/svelte) |
| Angular | `@brishstack/editor/angular` | [Angular](/docs/angular) |
| a plain page, anything else | `@brishstack/editor/core` and `/dom` | [Plain page](/docs/plain-page) |

All of them have the same options, the same look and the same document. A text written in one opens in any other. Your app loads only the part that you import.

## Something else

With another framework, give the editor an empty element when your component starts, and end it when the component goes away:

```ts
import { createEditor } from '@brishstack/editor/core';
import { mountEditor } from '@brishstack/editor/dom';
import '@brishstack/editor/editor.css';

export function start(place: HTMLElement) {
  // Call what this gives when your component goes away.
  return mountEditor(place, createEditor());
}
```

The framework must leave the inside of that element alone. [More about the plain editor](/docs/plain-page)
