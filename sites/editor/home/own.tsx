import { block, Editor, type EditorDocument } from '@brishstack/editor';
import '@brishstack/editor/editor.css';
import { Button } from '@brishstack/ui/button';

const tea = block('tea', {
  name: 'Tea',
  data: { name: 'string', cups: 'number' },
  start: { name: 'Assam', cups: 1 },
  view: (props) => (
    <div class="flex items-center justify-between gap-4 rounded-lg border border-line p-4">
      <span>{props.data.name}, {props.data.cups} cups</span>
      <Button size="sm" onClick={() => props.update({ cups: props.data.cups + 1 })}>One more</Button>
    </div>
  ),
});
const first: EditorDocument = {
  version: 1,
  blocks: [
    { id: 'a', type: 'paragraph', data: { text: 'For the guests at four:' } },
    { id: 'b', type: 'tea', data: { name: 'Darjeeling', cups: 2 } },
    { id: 'c', type: 'paragraph', data: { text: '' } },
  ],
};

export default () => (
  <div class="w-full p-2 text-start sm:p-4">
    <Editor document={first} blocks={[tea]} label="An editor with a tea block" />
  </div>
);
