// From the guide, by `make.mjs`.
import { signal } from '@brishstack/js';
import { Command } from '@brishstack/primitives/command';

const item = 'rounded-row px-3 py-1.5 data-highlighted:bg-soft';

export default () => {
  const [last, setLast] = signal('nothing');

  return (
    <div class="grid w-full max-w-xs gap-3">
      <Command.Root label="Commands" class="card p-1.5">
        <Command.Input placeholder="Type a command" class="input" />
        <Command.List class="pt-1.5">
          <Command.Group
            heading="File"
            class="[&>[data-command-heading]]:px-3 [&>[data-command-heading]]:text-quiet"
          >
            <Command.Item
              value="new"
              keywords={['create']}
              onSelect={setLast}
              class={item}
            >
              New file
            </Command.Item>
            <Command.Item value="open" onSelect={setLast} class={item}>
              Open file
            </Command.Item>
            <Command.Item value="print" onSelect={setLast} class={item}>
              Print
            </Command.Item>
          </Command.Group>
        </Command.List>
        <Command.Empty class="px-3">No results</Command.Empty>
      </Command.Root>
      <p role="status">Chosen: {last()}</p>
    </div>
  );
};
