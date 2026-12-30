// From the guide, by `make.mjs`.
import { signal } from '@brishstack/js';
import { Toolbar } from '@brishstack/primitives/toolbar';

export default () => {
  const [last, setLast] = signal('nothing');

  return (
    <div class="grid gap-3">
      <Toolbar.Root aria-label="History" class="flex items-center gap-2">
        <Toolbar.Button class="btn" onClick={() => setLast('undo')}>
          Undo
        </Toolbar.Button>
        <Toolbar.Button class="btn" onClick={() => setLast('redo')}>
          Redo
        </Toolbar.Button>
        <Toolbar.Separator class="h-6 w-px bg-line" />
        <Toolbar.Link href="#keys" class="link">
          Keys
        </Toolbar.Link>
      </Toolbar.Root>
      <p role="status">Pressed: {last()}</p>
    </div>
  );
};
