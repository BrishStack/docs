// From the guide, by `make.mjs`.
import { signal } from '@brishstack/js';
import { Slider } from '@brishstack/primitives/slider';

const thumb =
  'top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary';

export default () => {
  const [price, setPrice] = signal([20, 80]);

  return (
    <div class="grid w-full max-w-xs gap-3">
      <Slider.Root
        value={price()}
        onValueChange={setPrice}
        min={0}
        max={100}
        step={5}
        name="price"
        class="relative touch-none py-2"
      >
        <Slider.Track class="relative h-1.5 bg-line">
          <Slider.Range class="h-full bg-primary" />
        </Slider.Track>
        <Slider.Thumb index={0} aria-label="Lowest price" class={thumb} />
        <Slider.Thumb index={1} aria-label="Highest price" class={thumb} />
      </Slider.Root>
      <p role="status">
        {price()[0]} to {price()[1]} euros
      </p>
    </div>
  );
};
