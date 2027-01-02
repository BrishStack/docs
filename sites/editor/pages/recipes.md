# Recipes

Small editors, ready to copy. They are written for BrishStack. The options have the same names [in every framework](any-framework.md).

## A comment box

`allow` leaves only what a comment needs, and `count` takes the line below away. A new document empties the box:

```tsx live height=330
import { Editor, type EditorDocument } from '@brishstack/editor';
import '@brishstack/editor/editor.css';
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';

const empty = (): EditorDocument => ({ version: 1, blocks: [] });

export default () => {
  const [comment, setComment] = signal(empty());
  const [sent, setSent] = signal(0);
  const send = () => {
    // Here you send comment() to your server.
    setSent(sent() + 1);
    setComment(empty());
  };
  return (
    <div class="grid w-full gap-3">
      <div class="rounded-lg border border-line">
        <Editor document={comment()} onChange={setComment} allow={['bold', 'italic', 'link', 'list']} count={false} label="Your comment" />
      </div>
      <div class="flex items-center gap-3">
        <Button onClick={send}>Send</Button>
        <span role="status">{sent()} sent</span>
      </div>
    </div>
  );
};
```

On your server, give `checkDocument` [the same `allow`](/docs/document#check-it-on-your-server).

## Tools that stay on top

Who writes long texts may want to see the tools all the time. `bar` keeps them there:

```tsx live height=330
import { Editor } from '@brishstack/editor';
import '@brishstack/editor/editor.css';

export default () => <Editor bar label="An editor with a bar" />;
```

## A text with a limit

Count the letters as a person does, and say how many are left. Do not stop people while they write: a word may still be forming.

```tsx live height=330
import { type Block, Editor, type EditorDocument } from '@brishstack/editor';
import '@brishstack/editor/editor.css';
import { letters } from '@brishstack/editor/ime';
import { signal } from '@brishstack/js';

const most = 80;
const count = (blocks: readonly Block[]) => blocks.reduce((sum, { data }) => sum + letters(String(data.text ?? '')).length, 0);

export default () => {
  const [text, setText] = signal<EditorDocument>({ version: 1, blocks: [] });
  const left = () => most - count(text().blocks);
  return (
    <div class="grid w-full gap-3">
      <Editor document={text()} onChange={setText} allow={['bold', 'italic']} count={false} label="A short text" />
      <p role="status">{left() < 0 ? `${-left()} too many` : `${left()} left`}</p>
    </div>
  );
};
```

It counts the text of each block. Items of lists are in `data.items`, so add them if you allow lists.

## Begin with a template

A document is plain JSON, so a template is one too. Make a new one each time:

```tsx live height=420
import { Editor, type EditorDocument } from '@brishstack/editor';
import '@brishstack/editor/editor.css';
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';

const recipe = (): EditorDocument => ({
  version: 1,
  blocks: [
    { id: 'name', type: 'heading', data: { level: 1, text: 'Name of the tea' } },
    { id: 'needs', type: 'list', data: { kind: 'bullets', items: [{ text: 'Water' }, { text: 'Leaves' }] } },
    { id: 'steps', type: 'list', data: { kind: 'numbers', items: [{ text: 'Boil the water' }] } },
  ],
});

export default () => {
  const [text, setText] = signal(recipe());
  return (
    <div class="grid w-full gap-3">
      <div>
        <Button size="sm" onClick={() => setText(recipe())}>Start again</Button>
      </div>
      <Editor document={text()} onChange={setText} label="A recipe" />
    </div>
  );
};
```

## Save while people write

[Save and open](index.md) has a function that waits until nobody has written for a second.
