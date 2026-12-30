// From the guide, by `make.mjs`.
import { signal } from '@brishstack/js';
import { DropdownMenu } from '@brishstack/primitives/dropdown-menu';

const menu = 'card z-10 min-w-40 p-1.5';
const item = 'rounded-row px-3 py-1.5 focus:bg-soft';

export default () => {
  const [last, setLast] = signal('nothing');

  return (
    <DropdownMenu.Root offset={6}>
      <DropdownMenu.Trigger class="btn">Actions</DropdownMenu.Trigger>
      <DropdownMenu.Content class={menu}>
        <DropdownMenu.Item onSelect={() => setLast('copy')} class={item}>
          Copy
        </DropdownMenu.Item>
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger class={item}>
            Share ›
          </DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent class={menu}>
            <DropdownMenu.Item onSelect={() => setLast('email')} class={item}>
              Email
            </DropdownMenu.Item>
            <DropdownMenu.Item onSelect={() => setLast('link')} class={item}>
              Link
            </DropdownMenu.Item>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
        <DropdownMenu.Item onSelect={() => setLast('delete')} class={item}>
          Delete
        </DropdownMenu.Item>
      </DropdownMenu.Content>
      <p role="status">Chosen: {last()}</p>
    </DropdownMenu.Root>
  );
};
