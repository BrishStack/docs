# Save and open

Nothing is installed yet? [Start](start.md) goes from an empty folder to a page that runs.

The document is JSON. Save it as it is, and give it back later:

```ts save.ts
import type { EditorDocument } from '@brishstack/editor/core';

let waiting: ReturnType<typeof setTimeout> | undefined;
/** For `onChange`. Sends the document when nobody has written for a second. */
export function saveSoon(document: EditorDocument) {
  clearTimeout(waiting);
  waiting = setTimeout(() => {
    fetch('/api/article', { method: 'PUT', body: JSON.stringify(document) });
  }, 1000);
}

export async function open(): Promise<EditorDocument> {
  return (await fetch('/api/article')).json();
}
```

`onChange` is called after each letter, so do not send every one. On the server, [check what arrives](/docs/document#check-it-on-your-server).

## Show it to readers

Readers need no editor. Your server makes [HTML of the document](/docs/server), and the page needs no JavaScript.

## Next

- [The document](/docs/document): what is saved, and how to check it
- [Pictures, videos and files](/docs/files): send them to your server
- [Own blocks](/docs/own-blocks) and [commands](/docs/commands)
