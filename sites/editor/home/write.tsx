import { Editor, type EditorDocument, type Upload } from '@brishstack/editor';
import '@brishstack/editor/editor.css';
import { signal } from '@brishstack/js';

const first: EditorDocument = {
  version: 1,
  blocks: [
    { id: 'a', type: 'heading', data: { level: 1, text: 'How we make masala tea' } },
    { id: 'b', type: 'paragraph', data: { text: 'Click here and write. Type / on an empty line to see every block.' } },
    {
      id: 'c',
      type: 'list',
      data: { kind: 'tasks', items: [{ text: 'Boil the water', checked: true }, { text: 'Add ginger and cardamom' }, { text: 'Pour in the milk' }] },
    },
    {
      id: 't',
      type: 'table',
      data: { head: true, rows: [[{ text: 'For one cup' }, { text: 'How much' }], [{ text: 'Milk' }, { text: '100 ml' }], [{ text: 'Black tea' }, { text: '1 spoon' }]] },
    },
    { id: 'd', type: 'quote', data: { text: 'There is no hurry.' } },
    { id: 'e', type: 'paragraph', data: { text: '' } },
  ],
};
// A real one sends the file to your server. Here it stays in this tab.
const upload: Upload = async (file) => ({ src: URL.createObjectURL(file) });

export default () => {
  const [document, setDocument] = signal(first);
  return (
    <div class="grid w-full overflow-hidden rounded-lg border border-line bg-surface text-start lg:grid-cols-5">
      <div class="min-w-0 p-2 sm:p-4 lg:col-span-3">
        <Editor document={first} onChange={setDocument} upload={upload} label="Try the editor" />
      </div>
      <div class="flex min-w-0 flex-col border-t border-line bg-soft lg:col-span-2 lg:border-s lg:border-t-0">
        <p class="border-b border-line px-5 py-3 font-mono text-sm">What you save: {document().blocks.length} blocks</p>
        <pre class="h-64 overflow-auto p-5 font-mono text-sm lg:h-120" tabindex="0" role="region" aria-label="The document as JSON">{JSON.stringify(document(), null, 2)}</pre>
      </div>
    </div>
  );
};
