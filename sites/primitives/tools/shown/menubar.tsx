// From the guide, by `make.mjs`.
import { signal } from '@brishstack/js';
import { Menubar } from '@brishstack/primitives/menubar';

const menu = 'card z-10 min-w-40 p-1.5';
const item = 'rounded-row px-3 py-1.5 focus:bg-soft';

export default () => {
  const [last, setLast] = signal('nothing');

  return (
    <div class="grid gap-3">
      <Menubar.Root aria-label="Editor" class="flex gap-1">
        <Menubar.Menu value="file" offset={6}>
          <Menubar.Trigger class="btn">File</Menubar.Trigger>
          <Menubar.Content class={menu}>
            <Menubar.Item onSelect={() => setLast('new')} class={item}>
              New
            </Menubar.Item>
            <Menubar.Item onSelect={() => setLast('open')} class={item}>
              Open
            </Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu value="edit" offset={6}>
          <Menubar.Trigger class="btn">Edit</Menubar.Trigger>
          <Menubar.Content class={menu}>
            <Menubar.Item onSelect={() => setLast('undo')} class={item}>
              Undo
            </Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
      </Menubar.Root>
      <p role="status">Chosen: {last()}</p>
    </div>
  );
};
