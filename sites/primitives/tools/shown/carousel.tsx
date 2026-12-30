// From the guide, by `make.mjs`.
import { Carousel } from '@brishstack/primitives/carousel';

const slide = 'bg-soft p-12 text-center';

export default () => (
  <Carousel.Root aria-label="Teas" class="grid w-full max-w-sm gap-3">
    <Carousel.Viewport aria-label="Slides">
      <Carousel.Slide class={slide}>Assam</Carousel.Slide>
      <Carousel.Slide class={slide}>Darjeeling</Carousel.Slide>
      <Carousel.Slide class={slide}>Uji</Carousel.Slide>
    </Carousel.Viewport>
    <div class="flex items-center justify-between">
      <Carousel.Previous
        aria-label="Previous"
        class="btn data-disabled:opacity-50"
      >
        ‹
      </Carousel.Previous>
      <Carousel.Dots class="flex gap-2 [&>span]:size-2 [&>span]:rounded-full [&>span]:bg-line [&>[data-state=active]]:bg-primary" />
      <Carousel.Next aria-label="Next" class="btn data-disabled:opacity-50">
        ›
      </Carousel.Next>
    </div>
  </Carousel.Root>
);
