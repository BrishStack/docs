import { Show } from '@brishstack/js';
import { DescriptionList } from '@brishstack/ui/description-list';
import { costOf, FREE_FROM, type Line, money } from '../order.ts';

export const Sum = (props: { lines: readonly Line[]; way?: string }) => {
  const cost = () => costOf(props.lines, props.way);
  return (
    <DescriptionList.Root>
      <DescriptionList.Term>Teas</DescriptionList.Term>
      <DescriptionList.Details>{money(cost().teas)}</DescriptionList.Details>
      <DescriptionList.Term>{props.way === 'shop' ? 'Pick up' : 'Delivery'}</DescriptionList.Term>
      <DescriptionList.Details>
        {cost().delivery ? money(cost().delivery) : 'Free'}
        <Show when={cost().delivery}>
          <span class="block text-sm text-quiet">Free from {money(FREE_FROM)}</span>
        </Show>
      </DescriptionList.Details>
      <DescriptionList.Term>Total</DescriptionList.Term>
      <DescriptionList.Details class="text-lg font-semibold">{money(cost().total)}</DescriptionList.Details>
    </DescriptionList.Root>
  );
};
