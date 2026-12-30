import { Link } from '@brishstack/router';
import { Badge } from '@brishstack/ui/badge';
import { money } from '../order.ts';
import type { Tea } from '../teas.ts';
import { Cup } from './cup.tsx';

/** One tea in a list. The whole card leads to its page, and the link has only the name in it. */
export const TeaCard = (props: { tea: Tea }) => (
  <li class="group relative grid grid-cols-[5rem_1fr] items-center gap-4 rounded-panel border border-line bg-surface p-4 transition-colors hover:border-edge sm:grid-cols-1 sm:gap-3">
    <Cup colour={props.tea.cup} class="w-full max-w-32 sm:mx-auto" />
    <div class="grid gap-1">
      <h2 class="font-heading text-lg font-semibold">
        <Link to="/teas/:id" params={{ id: props.tea.id }} class="outline-none after:absolute after:inset-0 after:rounded-panel focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring">
          {props.tea.name}
        </Link>
      </h2>
      <p class="flex items-center gap-2 text-sm text-quiet">
        {props.tea.sold ? <Badge>Sold out</Badge> : `${money(props.tea.price)} for 100 g`}
      </p>
    </div>
  </li>
);
export const cards = 'grid gap-4 sm:grid-cols-2 lg:grid-cols-4';
