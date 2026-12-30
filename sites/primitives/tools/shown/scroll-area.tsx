// From the guide, by `make.mjs`.
import { ScrollArea } from '@brishstack/primitives/scroll-area';

export default () => (
  <ScrollArea
    aria-label="Terms"
    class="h-36 w-full max-w-xs border border-line p-3"
  >
    <p>We send your order within two days, by post.</p>
    <p class="mt-3">You can send it back within 30 days, in its own box.</p>
    <p class="mt-3">
      The money is back in your account a week after we have it.
    </p>
    <p class="mt-3">For anything else, write to us. We answer every letter.</p>
  </ScrollArea>
);
