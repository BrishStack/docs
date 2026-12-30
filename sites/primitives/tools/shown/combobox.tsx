// From the guide, by `make.mjs`.
import { For, signal } from '@brishstack/js';
import { Combobox } from '@brishstack/primitives/combobox';

const countries = [
  'Bangladesh',
  'Bhutan',
  'India',
  'Japan',
  'Nepal',
  'Sri Lanka',
];

export default () => {
  const [text, setText] = signal('');
  const matches = () =>
    countries.filter((country) =>
      country.toLowerCase().includes(text().trim().toLowerCase()),
    );

  return (
    <Combobox.Root onInputValueChange={setText}>
      <Combobox.Input
        aria-label="Country"
        placeholder="Type to find one"
        class="input max-w-60"
      />
      <Combobox.Content class="card z-10 min-w-(--anchor-width) p-1.5 empty:hidden">
        <For each={matches()}>
          {(country) => (
            <Combobox.Item
              value={country}
              class="rounded-row px-3 py-1.5 data-highlighted:bg-soft"
            >
              {country}
            </Combobox.Item>
          )}
        </For>
      </Combobox.Content>
    </Combobox.Root>
  );
};
