// From the guide, by `make.mjs`.
import { ColorPicker } from '@brishstack/primitives/color-picker';

const thumb =
  'relative after:absolute after:start-(--bs-color-x) after:size-4 after:-translate-x-1/2 after:rounded-full after:border-2 after:border-white after:bg-black';

export default () => (
  <ColorPicker.Root
    defaultValue="#336699"
    role="group"
    aria-label="Label colour"
    class="grid w-64 gap-3"
  >
    <ColorPicker.Area
      aria-label="Saturation and brightness"
      class={`${thumb} h-28 bg-[linear-gradient(to_top,#000,transparent),linear-gradient(to_right,#fff,hsl(var(--bs-color-hue)_100%_50%))] after:top-(--bs-color-y) after:-translate-y-1/2`}
    />
    <ColorPicker.Hue
      aria-label="Hue"
      class={`${thumb} h-4 bg-[linear-gradient(to_right,red,#ff0,#0f0,#0ff,#00f,#f0f,red)]`}
    />
    <div class="flex gap-3">
      <ColorPicker.Swatch class="w-10 border border-edge" />
      <ColorPicker.Input aria-label="Hex" class="input" />
    </div>
  </ColorPicker.Root>
);
