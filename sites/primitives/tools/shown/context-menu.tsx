// From the guide, by `make.mjs`.
import { signal } from '@brishstack/js';
import { ContextMenu } from '@brishstack/primitives/context-menu';

const item = 'rounded-row px-3 py-1.5 focus:bg-soft';

export default () => {
  const [text, setText] = signal('Right-click here, or hold');

  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger
        tabindex={0}
        class="border border-dashed border-edge p-10"
      >
        {text()}
      </ContextMenu.Trigger>
      <ContextMenu.Content aria-label="File" class="card z-10 min-w-40 p-1.5">
        <ContextMenu.Item onSelect={() => setText('Renamed')} class={item}>
          Rename
        </ContextMenu.Item>
        <ContextMenu.Item onSelect={() => setText('Deleted')} class={item}>
          Delete
        </ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu.Root>
  );
};
